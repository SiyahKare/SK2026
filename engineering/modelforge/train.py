"""Generic ModelForge QLoRA runner. Requires explicitly prepared train/validation JSONL.
No cloud provisioning, uploads, or remote-code execution."""
import argparse
import json
import re
from pathlib import Path

def load(path):
    rows = []
    for line in path.read_text(encoding="utf-8").splitlines():
        if not line.strip():
            continue
        m = json.loads(line)["messages"]
        if len(m) < 2 or m[-1]["role"] != "assistant":
            raise ValueError("Expected final assistant message")
        rows.append({"prompt": m[:-1], "completion": m[-1:]})
    if not rows:
        raise ValueError("Empty split")
    return rows

def main():
    p = argparse.ArgumentParser()
    p.add_argument("--data", type=Path, required=True)
    p.add_argument("--out", type=Path, required=True)
    p.add_argument("--model", default="Qwen/Qwen2.5-7B-Instruct")
    p.add_argument("--revision", required=True)
    p.add_argument("--max-length", type=int, default=2048)
    p.add_argument("--max-steps", type=int, default=20)
    p.add_argument("--dry-run", action="store_true")
    a = p.parse_args()
    if not 128 <= a.max_length <= 4096 or a.max_steps < 1:
        p.error("Invalid training limits")
    train, val = [load(a.data / (n+".jsonl")) for n in ("train","validation")]
    key = lambda r: json.dumps(r["prompt"], sort_keys=True, ensure_ascii=False)
    if {key(r) for r in train} & {key(r) for r in val}:
        raise ValueError("Overlapping prompts")
    manifest = {"model":a.model,"revision":a.revision,"train":len(train),"validation":len(val),"max_steps":a.max_steps,"max_length":a.max_length}
    print(json.dumps(manifest))
    if a.dry_run:
        return
    if not re.fullmatch(r"[0-9a-f]{40}",a.revision):
        p.error("Pin model revision to a commit SHA")
    import torch
    from datasets import Dataset
    from transformers import BitsAndBytesConfig
    from peft import LoraConfig
    from trl import SFTConfig, SFTTrainer
    if not torch.cuda.is_available() or not torch.cuda.is_bf16_supported():
        raise RuntimeError("CUDA BF16 GPU required")
    a.out.mkdir(parents=True, exist_ok=False)
    config = SFTConfig(output_dir=str(a.out), model_init_kwargs={
        "revision":a.revision,"trust_remote_code":False,"dtype":torch.bfloat16,
        "quantization_config":BitsAndBytesConfig(load_in_4bit=True,bnb_4bit_quant_type="nf4",bnb_4bit_compute_dtype=torch.bfloat16,bnb_4bit_use_double_quant=True)},
        max_steps=a.max_steps,max_length=a.max_length,per_device_train_batch_size=1,
        per_device_eval_batch_size=1,gradient_accumulation_steps=8,gradient_checkpointing=True,
        bf16=True,completion_only_loss=True,learning_rate=2e-4,report_to="none",
        save_strategy="no",seed=42)
    trainer=SFTTrainer(model=a.model,args=config,train_dataset=Dataset.from_list(train),
        eval_dataset=Dataset.from_list(val),peft_config=LoraConfig(r=16,lora_alpha=32,
        target_modules="all-linear",task_type="CAUSAL_LM",lora_dropout=0.05))
    result=trainer.train()
    metrics=trainer.evaluate()
    trainer.save_model(str(a.out / "adapter"))
    trainer.processing_class.save_pretrained(str(a.out / "adapter"))
    manifest.update({"training":result.metrics,"evaluation":metrics})
    (a.out / "manifest.json").write_text(json.dumps(manifest,indent=2),encoding="utf-8")

if __name__ == "__main__":
    main()

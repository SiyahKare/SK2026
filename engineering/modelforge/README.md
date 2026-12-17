# ModelForge GPU pilot

No automatic rental is implemented. Use only authorized datasets.
Prepare locally:
```sh
python engineering/modelforge/prepare.py approved.jsonl prepared
python engineering/modelforge/train.py --data prepared --out output --revision MODEL_COMMIT_SHA --dry-run
python engineering/modelforge/budget.py --hourly 0.80 --budget 3 --reserve 1 --minutes 60
```
The price is illustrative, not a live quote. Reserve must cover storage, bandwidth and overhead. The planner is not a billing cap.

After explicit spending approval, choose a Vast.ai RTX 5090 instance with verified CUDA/Blackwell-compatible PyTorch, sufficient disk and private SSH access. Record the actual all-in quote and set an external termination reminder. Do not expose a public inference port. Install compatible transformers, trl, peft, datasets, accelerate and bitsandbytes in an isolated environment; dependency versions still require integration testing.

Transfer only approved prepared data. Run the dry-run again, then remove --dry-run for a bounded 20-step smoke test. Record peak VRAM, elapsed time, training/evaluation metrics and dependency versions. Download adapter and manifest via SSH, verify files, then destroy the instance and verify billing stopped. Do not rely on process exit to stop rental charges.

Never deploy a trained adapter to SmolBiz automatically. Alice Flash remains independent. No production quality claim until held-out evaluation passes.

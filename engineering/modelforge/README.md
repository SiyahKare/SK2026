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

## Customer pilot — local, offline, no GPU

The operator API remains separate (8101 in the existing local setup).
The customer pilot uses 8102 and a separate **test-only** SQLite ledger.
No remote database, real money, LLM or provider call is involved. The offline
adapter returns a fixed response and counts whitespace units for simulation;
these are not real model tokens or commercial tariff quotes.

Run from `engineering/modelforge` after installing requirements:

```sh
python -m pip install -r requirements-api.txt
python customer_runtime.py --db ./demo.db init
python customer_runtime.py --db ./demo.db serve
```

Open http://127.0.0.1:8102 and connect using the key printed by init.
Keep the key private. The test credit is generated once for the local tenant;
a second init fails rather than resetting credit. To issue another key, use
`python customer_runtime.py --db ./demo.db issue-key`. Do not commit demo.db.

Container alternative (does not create a cloud database):

```sh
docker build -f Dockerfile.customer -t modelforge-customer-demo .
docker volume create modelforge-demo-ledger
docker run --rm -v modelforge-demo-ledger:/data modelforge-customer-demo init
docker run --rm -p 127.0.0.1:8102:8102 -v modelforge-demo-ledger:/data modelforge-customer-demo
```

Use only the localhost binding shown above. Do not publish this test app or
reuse its ledger for paid customers. Production requires a real adapter with
verified chat-template token accounting, idempotency, rate limits, secret
management, billing reconciliation, TLS and operational monitoring.

Run all tests: `python -m unittest discover -p 'test_*.py' -v`.

## Local inference pilot (real model HTTP integration)

The same customer panel can now use an independently running OpenAI-compatible
text inference service. This mode runs only on the host loopback interface.
It neither starts nor downloads a model, rents a GPU, nor calls a cloud API.

1. Start the inference engine separately, binding it to 127.0.0.1:8000.
   Use an authenticated server and explicitly set its supported context limit.
   See [vLLM's serving documentation](https://docs.vllm.ai/en/stable/serving/openai_compatible_server/).
2. Set the upstream credential as the environment variable
   `MODELFORGE_UPSTREAM_KEY`, using a secure local secret prompt rather than
   writing it into command history. It is never sent to the browser.
3. Create an independent local test ledger (or reuse an existing pilot ledger):

```sh
python customer_runtime.py --db local-pilot.db init
python customer_runtime.py --db local-pilot.db serve --mode local \
  --model YOUR_EXACT_SERVED_MODEL_ID --upstream-port 8000 \
  --context-tokens 4096 --max-output 512
```

The context and model ID above are examples, not measured hardware limits.
The configured context must be at least the real server context cap, and
must match the operator's intended limits. Model ID must match the server's
response. The customer token is independent from the upstream credential.
Use the test key printed by init at http://127.0.0.1:8102.

The pilot reserves the entire configured context plus the requested output
length before invoking the model. Actual usage is settled from a validated
upstream response; invalid, excessive or missing usage keeps the reservation
for manual reconciliation. This is intentionally conservative, not accurate
prompt pre-tokenization, a provider billing meter, or a hard GPU budget.
There is one simultaneous inference per model per process. Use one process.
HTTP proxies, redirects and non-loopback upstream addresses are disallowed.
Do not expose either the inference engine or this pilot publicly.

The customer Docker image remains an offline-demo package by default;
real local inference mode is intended for host-native operation.
The integration tests use a loopback HTTP fixture, not trained weights.

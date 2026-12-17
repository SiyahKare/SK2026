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

## Training Studio — single operator, local only

The operator API now provides `/studio` for explicitly authorized JSONL
imports, deterministic train/validation splits, SHA-256 dataset manifests,
preflight planning, queued jobs and local model-registry inspection.
Duplicate full conversations are deduplicated; conflicting final answers
for an identical prompt are rejected. This prevents exact-prompt leakage,
not semantic or paraphrase leakage. Dataset text stays on the local host.

Use the existing internal operator server and token. To run natively from
this directory:

```sh
# Set MODELFORGE_ADMIN_TOKEN securely in the environment (at least 32 chars).
export MODELFORGE_DB=./jobs.db
export MODELFORGE_STUDIO_ROOT=./studio-data
uvicorn api:app --host 127.0.0.1 --port 8101
```

Open http://127.0.0.1:8101/studio and provide the operator token.
Upload only licensed/authorized data. The initial dataset input limit is
2 MB and 10,000 lines; no PII detection or redaction is implied.
Use a full immutable model commit SHA, not a branch name. The price field
is a manually supplied estimate, not a live provider quote.

Clicking the plan button verifies hashes and split structure before queueing.
It never provisions a GPU, downloads weights or launches training.
In a separately prepared CUDA environment, with the same local job registry
and Studio data directory, the operator may explicitly run a queued plan:

```sh
python studio.py --root ./studio-data --jobs-db ./jobs.db \
  --job YOUR_QUEUED_JOB_ID --approve-local-execution
```

This executes the existing bounded local QLoRA runner. Its timeout is based on
the estimated allowed compute duration, **not** a hard provider billing cap.
Termination of an externally rented GPU remains a separate operator action.
Training dependencies and actual model compatibility still require real GPU
integration testing. The API Docker image remains CPU-only and planning-only.
Completed adapters are hashed and registered as unreviewed; the registry does
not imply quality, authenticity or authorization to deploy. A killed worker
may leave a job marked running and requires operator recovery; automatic
retry and remote scheduling are not implemented. Do not expose this operator
server publicly, commit local data, or transfer it without authorization.

## Evaluation Lab and release handoff

The Training Studio includes a closed-answer evaluation panel. It accepts
a JSON array of benchmark cases with `id`, `messages`, `reference`,
`baseline`, `candidate`, and optional boolean `critical`. Evidence supplied
through the panel is labeled **operator_supplied**, not independently run.
Only successful registered Studio jobs are eligible. Exact prompt overlap
with either train or validation and duplicate benchmark prompts are rejected.
The gate requires >=30 cases, >=80% normalized exact match, no regression
relative to baseline, and every critical answer correct. This is not an
adequate evaluation for general open-ended conversation or model safety.

Alternatively, provide a JSON file of independent benchmark cases (omit
baseline/candidate answers), and run two independently configured local
OpenAI-compatible model servers. Confirm that the candidate server actually
loads the registered adapter and the baseline serves the intended base
model. The reported model IDs are checked by the local client; there is no
cryptographic attestation of the weights loaded by either server.

Set MODELFORGE_BASELINE_KEY and MODELFORGE_CANDIDATE_KEY in the environment.
Then explicitly run:

```sh
python review_lab.py benchmark --job YOUR_SUCCESSFUL_JOB_ID \
  --cases ./holdout.json --baseline-model EXACT_BASE_ID --baseline-port 8000 \
  --candidate-model EXACT_CANDIDATE_ID --candidate-port 8001 \
  --max-tokens 128 --approve-local-inference
```

This can execute up to 200 sequential local inference requests (100 cases),
never rents a GPU, and has no cloud cost cap. No results are registered if
the inference loop fails before completion. The benchmark and release
evidence is stored locally, not uploaded; treat it as private training data.
Credentials are excluded from persisted evidence.

After personally inspecting a passing release, explicitly record manual
handoff approval:

```sh
python review_lab.py approve --release EXACT_RELEASE_ID --confirm-review
```

The command rechecks adapter, dataset and evidence hashes, refuses blocked
releases, and writes an exclusive approval record. **No deployment is
authorized or performed**; actual secure serving configuration remains a
separate task. Local hashes detect accidental or unauthorized file changes
relative to a registered release; the local ledger is not a signed,
tamper-proof audit system. CI uses fixtures, not real trained weights.

## Managed SaaS pilot

The separate managed customer runtime is local-only and uses a *new* test
ledger, not the operator job registry or the earlier demo ledger. All prices
and credits remain simulated. It does not integrate payment or subscription
providers. Set an independent MODELFORGE_SAAS_ADMIN_TOKEN (at least 32
characters, not a customer/API-provider key), then explicitly initialize:

```sh
python saas_runtime.py --db ./saas-pilot.db --initialize-local-test-ledger
```

On later runs omit the initialization flag. Open the admin panel at
http://127.0.0.1:8103/admin and the customer playground at http://127.0.0.1:8103/.
Create a tenant, grant the configured model, and issue a key. Keys are shown
only at creation; stored identifiers are SHA-256 digests. Inspect daily
quota, test balance, model-level usage and held credit. Disable an account
or revoke a key to block subsequent admissions (already admitted inference
can finish). UTC-day quotas count admitted invocations, including uncertain
results, not merely successful responses. Optional Idempotency-Key headers
reject a duplicate admission with HTTP 409; they do not replay responses.
Credit, entitlement, key validity and quota are checked atomically before
reserving the maximum estimated charge. Credits are for simulated USD
micros (1,000,000 micros = 1 simulated USD). Unknown/malformed upstream
results keep reservations held for manual reconciliation.

The native managed local-inference mode requires a passing release with a
manual handoff approval, plus operator confirmation that the independently
started upstream is serving the intended reviewed adapter:

```sh
python saas_runtime.py --db ./saas-pilot.db --mode local \
  --model EXACT_SERVED_MODEL_ID --upstream-port 8000 --context-tokens 4096 \
  --release-id APPROVED_RELEASE_ID --studio-root ./studio-data \
  --studio-jobs-db ./jobs.db --confirm-upstream-adapter
```

Set MODELFORGE_UPSTREAM_KEY independently. The release is verified at startup,
not continuously, and upstream model weights are not remotely attested.
The example context length is not a measured capability; configure the
actual engine accordingly. No endpoint provisions, publishes or deploys a
model. Use a single process on localhost; do not expose the admin or
inference API to the internet. Tenant isolation is application-level on a
single local SQLite database. Production still needs signed/secured audit
records, reconciliation tooling, resilient billing/idempotency policies,
network security, service monitoring, backups and payment integration.

## GPU Operations (RunPod / Vast) — manual, no paid action

Open the authenticated operator's `/gpu-ops` panel. First create a verified
Studio training plan. Enter an independently checked single RTX 5090 quote
with >=32 GB VRAM, >=60 GB disk, and the total hourly price. A catalog
advertisement is not an all-in rental quote. The price, intended duration,
and reserve must fit the Studio plan. Explicit local approval only records
the plan: it invites no provider action and is **not spending authorization**.

After independently renting an authorized instance outside this application,
enter its real ID, actual start time, and all-in hourly price. A price
increase, outdated quote or passed deadline triggers cleanup attention.
Only one open GPU operation per training job is allowed. The estimated
elapsed compute/storage cost is not a provider bill or a hard billing cap.

Refresh the panel or run the local cleanup monitor from this directory:

```sh
python gpu_operations.py --root ./studio-data --jobs-db ./jobs.db
# Optional explicit foreground monitoring; Ctrl-C to stop.
python gpu_operations.py --root ./studio-data --jobs-db ./jobs.db --watch --interval 30
```

The monitor reports outstanding cleanup or billing confirmation, and the
one-shot command returns exit code 2 when manual attention remains.
No background process is installed automatically. Terminal interruption or
job completion does not stop a rented GPU. Terminate it in the provider
console, verify the actual destruction and remaining storage/other charges,
then record the destruction and final invoice in the local ledger. The
record is operator reported, not independently verified by the application.

Optional read-only observations use an independently configured
RUNPOD_API_KEY or VAST_API_KEY and only query the attached instance's
status. No state observation (including an absent, stopped or terminated
record) is evidence that billing stopped. API keys, other provider
resources, URLs, and raw errors are excluded from returned observations.
Provider response schemas are covered with fixtures; real account API
testing remains outstanding. Provider write actions are intentionally absent.

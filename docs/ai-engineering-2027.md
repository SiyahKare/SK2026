# AI Engineering 2027

Pilot-first model adaptation and data tooling, not an active GPU hosting service.

## Delivery workflow

1. Scope use case, authorized training data, base-model license, retention and evaluation criteria.
2. Validate JSONL; remove duplicates and sensitive information by agreement; separate train/validation/test.
3. Quote GPU hours and cap spend. Rent an RTX 5090 worker from the selected provider only after approval. Verify actual GPU, VRAM, CUDA/PyTorch compatibility and disk space; no standing reservation.
4. Run a bounded PEFT QLoRA smoke test on a compatible small model; record config, logs, loss, peak memory and runtime. Scale only after approval.
5. Compare base vs adapter on held-out examples. Package adapter, config, license notes and limitations. Delete customer data according to agreed retention.
6. Offer maintenance and private deployment as separately scoped pilots.

## Architecture

VPS API and queue -> isolated ephemeral GPU worker -> customer-specific artifact storage -> eval report. No provider credentials or customer data in this public repo. The browser validator is format-only and does not upload data or train a model. A production trainer, billing, authentication and multi-tenant data isolation are not implemented by the showcase site.

## Indicative commercial terms

ModelForge from $249/project; Private AI from $499/setup. SaaS price targets: Dataset Studio $19–79/mo, EvalLab $29–99/mo, AI Gateway $49–299/mo. Prices and GPU caps are confirmed by individual proposal. No automatic payments or GPU spend are enabled.

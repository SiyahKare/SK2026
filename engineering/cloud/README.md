# SiyahKare Cloud — staging blueprint

No infrastructure is provisioned by this repository.

## Target
Oracle ARM64 Ubuntu host, subject to confirmed capacity and free-tier eligibility.
Coolify manages application deployment and its reverse proxy; do not install a second competing proxy.
Keep public frontends on existing Vercel/Cloudflare deployments where appropriate.
PostgreSQL and Redis stay on private container networks. Separate database roles per product.
Never expose database ports publicly. Use SSH keys, restrict SSH ingress, and verify host firewall.
No paid resources, GPU rentals, DNS changes or database creation without operator approval.

## Admission gates
- Confirm repository, runtime and production branch.
- Build linux/arm64 image and test it on ARM64.
- Document required secrets without values.
- Set CPU, RAM and disk limits based on observed usage.
- Verify health endpoint, migrations and rollback.
- Verify backup restoration before admitting customer data.
- Verify DNS and HTTPS before public traffic.
- Establish monitoring and alerts; avoid automatic paid scaling.

## Deployment order
1. Verify Oracle account, region, quotas and available capacity.
2. Provision host manually after approval; patch OS and configure firewall.
3. Install Coolify using its current official instructions.
4. Deploy a disposable health-check application.
5. Deploy ModelForge offline pilot privately.
6. Admit remaining products individually after their readiness checks.

## Resource planning
24 GiB RAM is a planning assumption, not confirmed entitlement.
Reserve host headroom; actual workload measurements determine admission.
GPU training and large-model inference remain external.

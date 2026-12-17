# ModelForge Cloud activation

The Vercel console is deployed separately. The Cloudflare API is intentionally not deployed until the account-side resources and secrets are configured.

## 1. Create D1
In Cloudflare Dashboard -> Workers & Pages -> D1 SQL Database -> Create database:
- Name: modelforge
- Copy the database UUID.
- Edit wrangler.toml and replace REPLACE_WITH_D1_DATABASE_ID.
- Keep database_name exactly modelforge.

## 2. Create deployment credentials
Create a Cloudflare API token with least privilege for the target account:
- Workers Scripts: Edit
- D1: Edit
- Account: Read
Add these GitHub Actions repository secrets to SiyahKare/SK2026:
- CLOUDFLARE_API_TOKEN
- CLOUDFLARE_ACCOUNT_ID
- MODELFORGE_ADMIN_TOKEN (generate a random value with at least 32 bytes; never commit it)

## 3. Deploy manually
After the database UUID is committed to wrangler.toml and all three GitHub secrets exist:
GitHub -> Actions -> Deploy ModelForge Cloudflare API -> Run workflow.
This applies schema.sql, stores ADMIN_TOKEN as a Worker secret, then deploys the Worker and its custom domain api.modelforge.siyahkare.com.

## 4. Configure Vercel console
Set VITE_MODELFORGE_API=https://api.modelforge.siyahkare.com in the modelforge-console Vercel project's Production and Preview environments, then redeploy the console.

## Security and current limitations
- The console is a single-operator MVP, not a customer multi-tenant product.
- The API uses one operator bearer token. Add Cloudflare Access or proper customer identity before commercial onboarding.
- Do not expose the operator token in client-side build variables. The operator enters it into the console; it is stored in sessionStorage for the current tab only.
- GPU provisioning is disabled. Creating a job only stores a queued record; it does not rent a GPU or start training.
- No R2 dataset upload, worker dispatch, Vast.ai provider integration, payment, or automatic cleanup is active yet.
- Verify D1 schema, Worker health, authenticated API calls, and CORS before enabling the Vercel API URL.

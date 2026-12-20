# Website enquiry handoff v1

The catalog prepares a local JSON file on explicit visitor action. It is not a submitted lead or payment. The visitor can send the file separately via their chosen contact channel. An authorized operator reviews the file and imports it via Growth Engine, which calls the private CRM Core API. No automatic outreach, paid provider call, wallet action or billing.

## Deployment order
1. CRM Core: apply updated schema.sql to the existing authorized PostgreSQL database (backup first; it adds nullable columns and a unique index). Ensure Docker includes website_enquiry.py. Verify private service auth.
2. Growth Engine: deploy with existing GROWTH_TOKEN, CRM_BASE_URL and CRM_SERVICE_TOKEN in server-side secret storage. Do not expose either token to the catalog. Confirm private or TLS-protected service connectivity. Operator dashboard selects file, previews and explicitly imports it.
3. Verify with synthetic data: import twice, check same CRM lead ID and duplicate=true on retry; altered payload with same request_id returns 409. Confirm the website details in CRM. Do not use real customer information for tests.
4. Confirm retention/access rules and production readiness before processing real customer requests.

No production service is created by this source change. The public site does not send contact details to Growth or CRM directly. File download and form clicks are not leads. Only a confirmed persisted CRM response counts.

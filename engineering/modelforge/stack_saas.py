import os
from pathlib import Path
from saas_runtime import managed_app
from saas_ledger import ManagedLedger
from customer_runtime import MODEL, units, demo_invoke
from metering import Tariff
import uvicorn

if __name__ == '__main__':
    os.umask(0o077)
    token = os.environ['MODELFORGE_SAAS_ADMIN_TOKEN']
    if len(token) < 32 or token.startswith('mf_'):
        raise SystemExit('Invalid admin token')
    ledger = ManagedLedger(Path('/data/saas.db'))
    models = {MODEL: {'input_bound': units, 'max_input': 8192, 'tariff': Tariff(1000000, 2000000), 'invoke': demo_invoke}}
    uvicorn.run(managed_app(ledger, models, token), host='0.0.0.0', port=8103)

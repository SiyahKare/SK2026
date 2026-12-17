import tempfile
import unittest
from pathlib import Path
from metering import Tariff, metered_call
from tenant_ledger import Ledger

class MeteringTests(unittest.TestCase):
    def test_rounding(self):
        self.assertEqual(Tariff(1,1).cost(1,1),1)
    def test_settlement(self):
        with tempfile.TemporaryDirectory() as tmp:
            l=Ledger(Path(tmp)/"ledger.db")
            l.create_tenant("a",1000)
            t=Tariff(1000000,2000000)
            r=metered_call(l,"a",t,100,100,lambda limit: {"usage":{"prompt_tokens":50,"completion_tokens":20}})
            self.assertEqual(r["cost_usd_micros"],90)
            self.assertEqual(l.balance("a"),910)
            r=metered_call(l,"a",t,100,100,lambda limit: {})
            self.assertEqual(r["state"],"reconciliation_required")
            self.assertEqual(l.balance("a"),610)

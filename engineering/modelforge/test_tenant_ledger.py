import tempfile
import unittest
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
from tenant_ledger import Ledger

class LedgerTests(unittest.TestCase):
    def test_credentials_and_settlement(self):
        with tempfile.TemporaryDirectory() as tmp:
            l=Ledger(Path(tmp)/"ledger.db")
            l.create_tenant("a",1000)
            l.create_tenant("b",1000)
            key=l.issue_key("a")
            self.assertEqual(l.authenticate(key),"a")
            r=l.reserve("a",700)
            with self.assertRaises(ValueError):
                l.settle("b",r,100)
            l.settle("a",r,500)
            self.assertEqual(l.balance("a"),500)
            self.assertEqual(l.balance("b"),1000)
            with self.assertRaises(ValueError):
                l.settle("a",r,0)
            self.assertTrue(l.revoke("a",key))
            self.assertIsNone(l.authenticate(key))
    def test_concurrent_budget(self):
        with tempfile.TemporaryDirectory() as tmp:
            l=Ledger(Path(tmp)/"ledger.db")
            l.create_tenant("a",1000)
            def attempt(_):
                try:
                    l.reserve("a",700)
                    return True
                except ValueError:
                    return False
            with ThreadPoolExecutor(max_workers=2) as pool:
                self.assertEqual(sum(pool.map(attempt,range(2))),1)
            self.assertEqual(l.balance("a"),300)

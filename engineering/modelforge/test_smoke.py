import unittest
import tempfile
import subprocess
import sys
import json
from pathlib import Path
from decimal import Decimal
from prepare import prepare
from budget import plan
from jobs import Registry

def sample(i):
    return json.dumps({"messages":[{"role":"user","content":f"Question {i}"},{"role":"assistant","content":f"Answer {i}"}]})

class Smoke(unittest.TestCase):
    def test_split(self):
        rows=[sample(i) for i in range(20)]
        a,b=prepare(rows+rows)
        self.assertEqual(len(a)+len(b),20)
        self.assertFalse(set(a)&set(b))
        self.assertEqual((a,b),prepare(list(reversed(rows))))
    def test_bad_row(self):
        with self.assertRaises(ValueError): prepare(["{bad"])
    def test_budget(self):
        self.assertEqual(plan(Decimal("0.8"),Decimal("3"),Decimal("1"),180)["max_minutes"],150)
    def test_budget_invalid(self):
        with self.assertRaises(ValueError): plan(Decimal("0"),Decimal("3"),Decimal("1"),60)
    def test_registry(self):
        with tempfile.TemporaryDirectory() as d:
            p=Path(d)/"jobs.db"
            r=Registry(p)
            j=r.create("a",{"model":"test"})
            with self.assertRaises(KeyError): r.get("b",j)
            r.transition("a",j,"queued","running")
            with self.assertRaises(RuntimeError): r.transition("a",j,"queued","running")
            r.transition("a",j,"running","succeeded")
            self.assertEqual(Registry(p).get("a",j)["status"],"succeeded")
    def test_pipeline(self):
        with tempfile.TemporaryDirectory() as d:
            p=Path(d)
            (p/"input.jsonl").write_text("\n".join(sample(i) for i in range(20)))
            here=Path(__file__).resolve().parent
            subprocess.run([sys.executable,str(here/"prepare.py"),str(p/"input.jsonl"),str(p/"prepared")],check=True,capture_output=True)
            r=subprocess.run([sys.executable,str(here/"train.py"),"--data",str(p/"prepared"),"--out",str(p/"out"),"--revision","test-only","--dry-run"],check=True,capture_output=True,text=True)
            self.assertEqual(json.loads(r.stdout)["train"],18)
            self.assertFalse((p/"out").exists())

if __name__=="__main__": unittest.main()

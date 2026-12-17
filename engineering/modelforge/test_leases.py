import tempfile
import time
import unittest
from pathlib import Path
from leases import Leases

class LeaseTests(unittest.TestCase):
    def test_restart_and_cleanup(self):
        with tempfile.TemporaryDirectory() as d:
            p=Path(d)/"leases.db"
            deadline=int(time.time())+60
            Leases(p).register("gpu1","job1",deadline)
            r=Leases(p)
            self.assertEqual(r.due(deadline-1),[])
            self.assertEqual(r.due(deadline),[("gpu1","job1")])
            self.assertEqual(Leases(p).due(deadline+1),[("gpu1","job1")])
            r.confirm_destroyed("gpu1")
            self.assertEqual(r.due(deadline+2),[])
    def test_early_cleanup(self):
        with tempfile.TemporaryDirectory() as d:
            r=Leases(Path(d)/"leases.db")
            r.register("gpu2","job2",int(time.time())+60)
            r.request_cleanup("gpu2")
            self.assertEqual(r.due(),[("gpu2","job2")])

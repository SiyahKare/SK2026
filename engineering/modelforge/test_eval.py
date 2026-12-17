import unittest
from eval import compare

class EvaluationTests(unittest.TestCase):
    def test_improvement(self):
        r=compare({"a":"YES","b":"no"},{"a":"wrong","b":"no"},{"a":" yes ","b":"no"})
        self.assertEqual(r["delta_percentage_points"],50)
        self.assertEqual(r["improved"],1)
        self.assertEqual(r["regressed"],0)
    def test_regression(self):
        r=compare({"a":"yes"},{"a":"yes"},{"a":"no"})
        self.assertEqual(r["regressed"],1)
    def test_mismatch(self):
        with self.assertRaises(ValueError):
            compare({"a":"yes"},{"b":"yes"},{"a":"yes"})

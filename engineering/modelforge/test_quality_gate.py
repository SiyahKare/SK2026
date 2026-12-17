import unittest
from quality_gate import assess

class QualityGateTests(unittest.TestCase):
    def test_pass_requires_manual_review(self):
        ref = {str(i): "yes" for i in range(30)}
        result = assess(ref, ref, ref, critical_ids=["0"])
        self.assertTrue(result["eligible_for_review"])
        self.assertFalse(result["deployment_authorized"])

    def test_critical_failure(self):
        ref = {str(i): "yes" for i in range(30)}
        result = assess(ref, ref, dict(ref, **{"0":"no"}), critical_ids=["0"])
        self.assertFalse(result["eligible_for_review"])
        self.assertIn("critical_answers_failed", result["reasons"])

    def test_small_sample(self):
        self.assertFalse(assess({"a":"x"},{"a":"x"},{"a":"x"})["eligible_for_review"])

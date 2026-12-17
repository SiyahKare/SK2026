import unittest
from providers import compare_providers

def quote(provider, rate, **overrides):
    return dict({"provider": provider, "id": provider, "gpu": "RTX 5090",
                 "vram_gb": 32, "disk_gb": 60, "verified": True,
                 "rentable": True, "hourly_total_usd": rate}, **overrides)

class ProviderTests(unittest.TestCase):
    def test_rank_and_manual_approval(self):
        result = compare_providers([quote("runpod", "0.89"), quote("vast", "0.40")], 3, 1, 120)
        self.assertEqual([r["provider"] for r in result], ["vast", "runpod"])
        self.assertTrue(all(r["approval_required"] and not r["provisioned"] for r in result))

    def test_reject_unaffordable_and_unknown(self):
        self.assertEqual(compare_providers([quote("runpod", "2"), quote("unknown", "0.1"),
            quote("vast", "0.2", verified=False)], 3, 1, 120), [])

    def test_reject_insufficient_memory(self):
        self.assertEqual(compare_providers([quote("vast", "0.1", vram_gb=16)], 3, 1, 120), [])

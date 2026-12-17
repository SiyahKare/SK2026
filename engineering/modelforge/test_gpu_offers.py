import unittest
from decimal import Decimal
from gpu_offers import shortlist

class OfferTests(unittest.TestCase):
    def test_filter(self):
        base={"id":1,"gpu":"RTX 5090","vram_gb":32,"disk_gb":80,"verified":True,"rentable":True,"hourly_total_usd":"0.8"}
        offers=[base,{**base,"id":2,"hourly_total_usd":"3"},{**base,"id":3,"verified":False},{**base,"id":4,"hourly_total_usd":"0.5"},{**base,"id":5,"vram_gb":24}]
        result=shortlist(offers,Decimal("3"),Decimal("1"),60)
        self.assertEqual([r["offer_id"] for r in result],["4","1"])
        self.assertTrue(all(r["approval_required"] for r in result))
    def test_invalid(self):
        self.assertEqual(shortlist([{},{"gpu":"RTX 4090"}],Decimal("3"),Decimal("1"),60),[])

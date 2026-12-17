"""Filter normalized GPU offers. No provider calls or rental authority.
Prices must include compute and hourly storage; other costs need a reserve."""
from decimal import Decimal
from budget import plan

def shortlist(offers, budget, reserve, minutes):
    results=[]
    for offer in offers:
        try:
            if offer["gpu"] != "RTX 5090" or offer["vram_gb"] < 32 or offer["disk_gb"] < 60:
                continue
            if offer.get("verified") is not True or offer.get("rentable") is not True:
                continue
            rate=Decimal(str(offer["hourly_total_usd"]))
            estimate=plan(rate,budget,reserve,minutes)
            if estimate["max_minutes"] != minutes:
                continue
            results.append({"offer_id":str(offer["id"]),"hourly_total_usd":str(rate),
                            "estimate":estimate,"approval_required":True})
        except (KeyError,TypeError,ValueError,ArithmeticError):
            continue
    return sorted(results,key=lambda x:Decimal(x["hourly_total_usd"]))

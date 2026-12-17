"""Offline provider comparison; quotes are supplied by caller, never fetched or booked."""
from decimal import Decimal
from gpu_offers import shortlist

def compare_providers(quotes, budget, reserve, minutes):
    results = []
    for quote in quotes:
        provider = quote.get("provider")
        if provider not in ("runpod", "vast"):
            continue
        for offer in shortlist([quote], budget, reserve, minutes):
            results.append(dict(offer, provider=provider, provisioned=False))
    return sorted(results, key=lambda x: (Decimal(x["hourly_total_usd"]), x["provider"], x["offer_id"]))

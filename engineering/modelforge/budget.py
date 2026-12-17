"""Offline GPU rental budget planner. Does not rent or terminate instances."""
import argparse
import json
from decimal import Decimal, InvalidOperation, ROUND_FLOOR

def plan(hourly, budget, reserve, minutes):
    try:
        hourly,budget,reserve = (Decimal(str(x)) for x in (hourly,budget,reserve))
    except (InvalidOperation, ValueError, TypeError) as exc:
        raise ValueError("Invalid prices") from exc
    if type(minutes) is not int:
        raise ValueError("Duration must be an integer")
    if not all(x.is_finite() for x in (hourly,budget,reserve)):
        raise ValueError("Finite prices required")
    if hourly <= 0 or budget <= reserve or reserve < 0 or minutes <= 0:
        raise ValueError("Invalid budget or duration")
    affordable = int(((budget-reserve)*60/hourly).to_integral_value(rounding=ROUND_FLOOR))
    allowed = min(minutes, affordable)
    if allowed < 1:
        raise ValueError("Budget insufficient")
    return {"gpu":"RTX 5090","max_minutes":allowed,"compute_estimate_usd":str(hourly*allowed/60),"reserve_usd":str(reserve),"budget_usd":str(budget),"provisioned":False}

if __name__ == "__main__":
    p=argparse.ArgumentParser()
    p.add_argument("--hourly",type=Decimal,required=True)
    p.add_argument("--budget",type=Decimal,required=True)
    p.add_argument("--reserve",type=Decimal,required=True)
    p.add_argument("--minutes",type=int,default=60)
    a=p.parse_args()
    print(json.dumps(plan(a.hourly,a.budget,a.reserve,a.minutes),indent=2))

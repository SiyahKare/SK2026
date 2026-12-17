"""Rates are USD micros per million tokens; no live provider billing."""
from dataclasses import dataclass

def integer(value, limit=10**12):
    if type(value) is not int or not 0<=value<=limit:
        raise ValueError("Invalid metering value")
    return value

@dataclass(frozen=True)
class Tariff:
    input_rate: int
    output_rate: int
    def __post_init__(self):
        integer(self.input_rate)
        integer(self.output_rate)
    def cost(self, input_tokens, output_tokens):
        n=integer(input_tokens,10**7)*self.input_rate+integer(output_tokens,10**7)*self.output_rate
        return (n+999999)//1000000

def metered_call(ledger, tenant, tariff, max_input, max_output, invoke, reserve=None):
    """Invoke a trusted adapter once. Uncertain charges remain reserved for reconciliation."""
    reserved=max(1,tariff.cost(max_input,max_output))
    rid=reserve(reserved) if reserve is not None else ledger.reserve(tenant,reserved)
    try:
        result=invoke(max_output)
        usage=result["usage"]
        inp=integer(usage["prompt_tokens"],10**7)
        out=integer(usage["completion_tokens"],10**7)
        if inp>max_input or out>max_output:
            raise ValueError("Usage exceeded declared limits")
        actual=tariff.cost(inp,out)
        ledger.settle(tenant,rid,actual)
    except Exception:
        return {"state":"reconciliation_required","reservation_id":rid}
    return {"state":"settled","reservation_id":rid,"cost_usd_micros":actual,"result":result}

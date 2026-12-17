"""Offline training telemetry; estimates are not provider invoices."""
from decimal import Decimal
import math

def summarize(events, hourly):
    rate = Decimal(str(hourly))
    if not rate.is_finite() or rate <= 0:
        raise ValueError("Invalid rate")
    previous_step = -1
    previous_time = -1
    losses = []
    peak = 0
    for event in events:
        step, elapsed = event["step"], event["elapsed_seconds"]
        loss, memory = event["loss"], event["vram_bytes"]
        if type(step) is not int or step < 0 or step <= previous_step:
            raise ValueError("Invalid step sequence")
        if not math.isfinite(elapsed) or elapsed < 0 or elapsed < previous_time:
            raise ValueError("Invalid elapsed time")
        if not math.isfinite(loss) or loss < 0 or type(memory) is not int or memory < 0:
            raise ValueError("Invalid metric")
        previous_step, previous_time = step, elapsed
        losses.append(loss)
        peak = max(peak, memory)
    if not losses:
        raise ValueError("No telemetry")
    return {"steps_observed": len(losses), "first_loss": losses[0],
            "last_loss": losses[-1], "peak_vram_bytes": peak,
            "elapsed_seconds": previous_time,
            "estimated_compute_usd": str(rate * Decimal(str(previous_time)) / 3600),
            "invoice_verified": False}

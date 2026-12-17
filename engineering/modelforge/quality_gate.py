"""Closed-answer evaluation gate; passing never authorizes deployment."""
from eval import compare

def assess(reference, baseline, candidate, critical_ids=(), min_samples=30,
           min_accuracy=0.8, min_delta_pp=0):
    if not 1 <= min_samples or not 0 <= min_accuracy <= 1 or not 0 <= min_delta_pp <= 100:
        raise ValueError("Invalid quality thresholds")
    critical = set(critical_ids)
    if not critical <= set(reference):
        raise ValueError("Unknown critical IDs")
    report = compare(reference, baseline, candidate)
    from eval import norm
    failed = sorted(k for k in critical if norm(candidate[k]) != norm(reference[k]))
    reasons = []
    if report["samples"] < min_samples:
        reasons.append("insufficient_samples")
    if report["candidate_accuracy"] < min_accuracy:
        reasons.append("accuracy_below_threshold")
    if report["delta_percentage_points"] < min_delta_pp:
        reasons.append("baseline_regression_or_insufficient_gain")
    if failed:
        reasons.append("critical_answers_failed")
    return {"report": report, "critical_failures": failed, "reasons": reasons,
            "eligible_for_review": not reasons, "deployment_authorized": False}

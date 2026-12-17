"""Internal routing core. Adapters are injected by trusted server configuration."""
class ProviderUnavailable(Exception):
    pass

def route(messages, providers, order, allowed, allow_fallback=False):
    if not isinstance(messages, list) or not 1 <= len(messages) <= 32:
        raise ValueError("Invalid messages")
    for m in messages:
        if not isinstance(m, dict) or m.get("role") not in ("system","user","assistant") or not isinstance(m.get("content"),str) or len(m["content"])>8192:
            raise ValueError("Invalid message")
    if not order or len(set(order)) != len(order):
        raise ValueError("Invalid provider order")
    attempted = []
    for name in order if allow_fallback else order[:1]:
        if name not in allowed or name not in providers:
            continue
        attempted.append(name)
        try:
            result = providers[name]([dict(m) for m in messages])
        except ProviderUnavailable:
            continue
        if not isinstance(result, dict) or not isinstance(result.get("answer"), str):
            raise ValueError("Invalid provider response")
        return {"provider":name,"answer":result["answer"],"usage":result.get("usage"),
                "attempted":attempted}
    raise ProviderUnavailable("No authorized provider available")

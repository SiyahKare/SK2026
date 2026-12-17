"""Local artifact verification; no uploads, execution or deserialization."""
import hashlib
import json
from pathlib import Path

ALLOWED = {".safetensors", ".json", ".txt", ".model", ".jinja"}

def manifest(directory):
    root = Path(directory)
    if root.is_symlink() or not root.is_dir():
        raise ValueError("Invalid artifact directory")
    files = []
    for path in sorted(root.rglob("*")):
        if path.is_symlink():
            raise ValueError("Symlinks forbidden")
        if path.is_dir():
            continue
        if not path.is_file() or path.suffix not in ALLOWED:
            raise ValueError("Unsupported artifact")
        digest = hashlib.sha256()
        size = 0
        with path.open("rb") as stream:
            for chunk in iter(lambda: stream.read(1024 * 1024), b""):
                size += len(chunk)
                digest.update(chunk)
        files.append({"path": path.relative_to(root).as_posix(),
                      "bytes": size, "sha256": digest.hexdigest()})
    if not files or not any(f["path"].endswith(".safetensors") for f in files):
        raise ValueError("Missing adapter weights")
    canonical = json.dumps(files, sort_keys=True, separators=(",", ":")).encode()
    return {"artifact_id": hashlib.sha256(canonical).hexdigest(), "files": files}

def verify(directory, expected):
    return manifest(directory) == expected

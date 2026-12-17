import tempfile
import unittest
import sqlite3
from pathlib import Path
from artifacts import manifest, verify
from model_registry import ModelRegistry
from metrics import summarize

class ArtifactRegistryTests(unittest.TestCase):
    def test_integrity_and_versions(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp) / "adapter"
            root.mkdir()
            weights = root / "adapter.safetensors"
            weights.write_bytes(b"synthetic test fixture")
            record = manifest(root)
            self.assertTrue(verify(root, record))
            registry = ModelRegistry(Path(tmp) / "models.db")
            args = ("smolbiz", "v1", record["artifact_id"], {"base_model":"Qwen", "revision":"test"})
            registry.register(*args)
            self.assertEqual(registry.list()[0]["artifact_id"], record["artifact_id"])
            with self.assertRaises(sqlite3.IntegrityError):
                registry.register(*args)
            weights.write_bytes(b"changed")
            self.assertFalse(verify(root, record))

    def test_reject_symlink(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / "adapter.safetensors").symlink_to("/etc/passwd")
            with self.assertRaises(ValueError):
                manifest(root)

    def test_metrics(self):
        events = [{"step":1,"elapsed_seconds":0,"loss":2.0,"vram_bytes":100},
                  {"step":2,"elapsed_seconds":3600,"loss":1.0,"vram_bytes":200}]
        result = summarize(events, "0.89")
        self.assertEqual(result["estimated_compute_usd"], "0.89")
        self.assertEqual(result["peak_vram_bytes"], 200)
        self.assertFalse(result["invoice_verified"])
        with self.assertRaises(ValueError):
            summarize(events[::-1], "0.89")

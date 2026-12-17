import tempfile
import unittest
from pathlib import Path
from release import build_release, save_release

class ReleaseTests(unittest.TestCase):
    def test_review_and_integrity(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp) / "adapter"
            root.mkdir()
            weights = root / "adapter.safetensors"
            weights.write_bytes(b"fixture")
            ref = {str(i): "yes" for i in range(30)}
            args = (root, "Qwen/test", "a"*40, ref, ref, ref)
            release = build_release(*args)
            self.assertEqual(release["state"], "review_pending")
            self.assertFalse(release["deployment_authorized"])
            self.assertEqual(release, build_release(*args))
            path = Path(tmp) / "release.json"
            save_release(release, path)
            with self.assertRaises(FileExistsError):
                save_release(release, path)
            weights.write_bytes(b"changed")
            self.assertNotEqual(release["release_id"], build_release(*args)["release_id"])

    def test_blocked(self):
        with tempfile.TemporaryDirectory() as tmp:
            (Path(tmp) / "adapter.safetensors").write_bytes(b"fixture")
            result = build_release(tmp, "Qwen/test", "a"*40, {"1":"yes"}, {"1":"yes"}, {"1":"no"})
            self.assertEqual(result["state"], "blocked")

import unittest
from unittest.mock import patch, MagicMock
from serving import complete

class ServingTests(unittest.TestCase):
    def test_validation(self):
        with self.assertRaises(ValueError):
            complete("model", [{"role":"tool","content":"x"}], "key")
        with self.assertRaises(ValueError):
            complete("model", [{"role":"user","content":"x"}], "key", max_tokens=9999)

    @patch("serving.build_opener")
    def test_local_request(self, opener):
        response = MagicMock()
        response.__enter__.return_value.read.return_value = b'{"choices":[{"message":{"content":"ok"}}]}'
        opener.return_value.open.return_value = response
        result = complete("model", [{"role":"user","content":"test"}], "key")
        self.assertEqual(result["answer"], "ok")
        request = opener.return_value.open.call_args.args[0]
        self.assertEqual(request.full_url, "http://127.0.0.1:8000/v1/chat/completions")

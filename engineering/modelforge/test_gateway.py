import unittest
from gateway import route, ProviderUnavailable

class GatewayTests(unittest.TestCase):
    def test_fallback_policy(self):
        calls=[]
        def unavailable(messages):
            raise ProviderUnavailable()
        def backup(messages):
            calls.append(True)
            return {"answer":"ok"}
        providers={"local":unavailable,"cloud":backup}
        messages=[{"role":"user","content":"test"}]
        with self.assertRaises(ProviderUnavailable):
            route(messages,providers,["local","cloud"],{"local","cloud"})
        with self.assertRaises(ProviderUnavailable):
            route(messages,providers,["local","cloud"],{"local"},True)
        self.assertEqual(calls,[])
        self.assertEqual(route(messages,providers,["local","cloud"],{"local","cloud"},True)["provider"],"cloud")

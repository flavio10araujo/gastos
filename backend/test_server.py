import json
import unittest
from http.server import ThreadingHTTPServer
from threading import Thread
from unittest.mock import patch
from urllib.request import urlopen

import server


class ApiTest(unittest.TestCase):
    def test_reads_current_value(self):
        with ThreadingHTTPServer(("127.0.0.1", 0), server.Handler) as api:
            thread = Thread(target=api.serve_forever)
            thread.start()
            try:
                with patch.object(server, "VALOR_TESTE", "Conexão ativa"):
                    with urlopen(f"http://127.0.0.1:{api.server_port}/api/valor", timeout=3) as response:
                        self.assertEqual(json.load(response), {"valor": "Conexão ativa"})
            finally:
                api.shutdown()
                thread.join()

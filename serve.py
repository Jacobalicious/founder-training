# Tiny private web server for the app. Tailscale (tailnet only) forwards https://hamster...:8444 to it.
import os, sys, functools
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
sys.stderr = sys.stdout = open(os.devnull, "w")   # pythonw has no console
here = os.path.dirname(os.path.abspath(__file__))
class H(SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
    def send_head(self):
        if self.path.split("?")[0].startswith(("/.git", "/serve.py", "/research")): self.send_error(404); return None
        return super().send_head()
ThreadingHTTPServer(("127.0.0.1", 8767), functools.partial(H, directory=here)).serve_forever()

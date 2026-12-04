# Local preview server — python3 tools/dev-server/serve.py [port]  (default 3001)
#
# Same as `python3 -m http.server`, plus HTTP Range requests (206 Partial
# Content). The stock server ignores Range, so browsers cannot seek a video:
# a drag on the player's progress bar snaps back to 0.
# Serves the folder it is started from.

import http.server
import io
import os
import re
import sys


class Handler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Accept-Ranges', 'bytes')
        super().end_headers()

    def send_head(self):
        match = re.fullmatch(r'bytes=(\d*)-(\d*)', self.headers.get('Range', ''))
        path = self.translate_path(self.path)
        if not match or not os.path.isfile(path):
            return super().send_head()

        with open(path, 'rb') as file:
            size = os.fstat(file.fileno()).st_size
            first, last = match.groups()
            if first:
                start, end = int(first), min(int(last) if last else size - 1, size - 1)
            else:  # suffix range: the last N bytes
                start, end = max(0, size - int(last or 0)), size - 1
            if start > end:
                self.send_response(416)
                self.send_header('Content-Range', f'bytes */{size}')
                self.end_headers()
                return None
            file.seek(start)
            body = file.read(end - start + 1)

        self.send_response(206)
        self.send_header('Content-Type', self.guess_type(path))
        self.send_header('Content-Range', f'bytes {start}-{end}/{size}')
        self.send_header('Content-Length', str(len(body)))
        self.end_headers()
        return io.BytesIO(body)


port = int(sys.argv[1]) if len(sys.argv) > 1 else 3001
print(f'Serving {os.getcwd()} at http://localhost:{port}/')
http.server.ThreadingHTTPServer(('', port), Handler).serve_forever()

"""Run the complete Safety Innovators site locally without an internet connection.

All pages, project assets, the DUSTSTORM game, and the SlipBot demo UI are served
from this repository. The optional online SlipBot API is intentionally not needed
for the local static site to load.
"""

from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import argparse


def main() -> None:
    parser = argparse.ArgumentParser(description="Serve Safety Innovators locally")
    parser.add_argument("--port", type=int, default=8000, help="local port (default: 8000)")
    args = parser.parse_args()

    root = Path(__file__).resolve().parent

    class SiteHandler(SimpleHTTPRequestHandler):
        def __init__(self, *handler_args, **handler_kwargs):
            super().__init__(*handler_args, directory=str(root), **handler_kwargs)

    server = ThreadingHTTPServer(("127.0.0.1", args.port), SiteHandler)
    print("Safety Innovators local site")
    print(f"Homepage:     http://127.0.0.1:{args.port}/")
    print(f"Slip Alert:   http://127.0.0.1:{args.port}/projects/smart-slip-alert/")
    print(f"River Buoy:   http://127.0.0.1:{args.port}/projects/smart-river-buoy/")
    print("Press Ctrl+C to stop.")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nLocal server stopped.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()


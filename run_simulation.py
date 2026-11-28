"""Serve the TOCFL Studio FastAPI backend locally and open it in the default browser."""

from __future__ import annotations

import argparse
import errno
import socket
import webbrowser
from pathlib import Path
from threading import Thread

import uvicorn

from backend.app import create_app

HOST = "127.0.0.1"
DEFAULT_PORT = 8088
PORT_ATTEMPTS = 15
WEB_DIRECTORY = Path(__file__).resolve().parent / "web"


def bind_loopback_socket(
    host: str = HOST,
    start_port: int = DEFAULT_PORT,
    attempts: int = PORT_ATTEMPTS,
) -> socket.socket:
    """Bind and listen on the first available loopback TCP port."""
    for port in range(start_port, start_port + attempts):
        sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        try:
            if hasattr(socket, "SO_EXCLUSIVEADDRUSE"):
                sock.setsockopt(socket.SOL_SOCKET, socket.SO_EXCLUSIVEADDRUSE, 1)
            else:
                sock.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
            sock.bind((host, port))
            sock.listen(128)
            sock.set_inheritable(True)
            return sock
        except OSError as error:
            sock.close()
            # Windows can report an exclusively bound or reserved port as WSAEACCES (10013).
            port_unavailable = (
                error.errno == errno.EADDRINUSE or getattr(error, "winerror", None) == 10013
            )
            if not port_unavailable:
                raise
    raise OSError(
        f"Semua port lokal {start_port}–{start_port + attempts - 1} sedang dipakai."
    )


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--no-browser",
        action="store_true",
        help="Jalankan server tanpa membuka peramban.",
    )
    parser.add_argument(
        "--port",
        type=int,
        default=DEFAULT_PORT,
        help=f"Port lokal awal (default: {DEFAULT_PORT}).",
    )
    args = parser.parse_args()

    try:
        app = create_app(WEB_DIRECTORY)
        sock = bind_loopback_socket(host=HOST, start_port=args.port, attempts=PORT_ATTEMPTS)
    except (FileNotFoundError, ValueError, OSError) as error:
        parser.exit(1, f"Server TOCFL gagal dimulai. {error}\n")

    port = sock.getsockname()[1]
    url = f"http://{HOST}:{port}/index.html"
    config = uvicorn.Config(
        app,
        host=HOST,
        port=port,
        log_level="warning",
        access_log=False,
    )
    server = uvicorn.Server(config)

    print(f"TOCFL tersedia di {url}", flush=True)
    print(f"API FastAPI aktif di http://{HOST}:{port}/api/health", flush=True)
    print("Tekan Ctrl+C untuk menghentikan server.", flush=True)

    if not args.no_browser:
        Thread(target=webbrowser.open, args=(url,), daemon=True).start()

    try:
        server.run(sockets=[sock])
    except KeyboardInterrupt:
        print("\nServer TOCFL berhenti.")
    finally:
        sock.close()


if __name__ == "__main__":
    main()

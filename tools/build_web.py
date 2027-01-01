"""Construit le site installable (PWA) dans app/build/web.

    python3 tools/build_web.py                        # site à la racine d'un domaine
    python3 tools/build_web.py --base-href /bs-road/  # GitHub Pages

Les cartes doivent être présentes (tools/extract_maps.py --app-assets).
"""

import argparse
import hashlib
import json
import shutil
import subprocess
import sys
from pathlib import Path

APP = Path(__file__).resolve().parent.parent / "app"
OUT = APP / "build/web"
MAPS = ["chine", "guangzhou"]


def clean() -> None:
    """Retire ce que le navigateur n'utilise pas."""
    for f in (OUT / "assets/assets/maps").glob("*.mbtiles"):
        f.unlink()
    kept = {"canvaskit.js", "canvaskit.wasm"}
    for f in (OUT / "canvaskit").iterdir():
        if f.is_dir():
            shutil.rmtree(f)
        elif f.name not in kept:
            f.unlink()
    for name in ("flutter_service_worker.js", ".last_build_id"):
        (OUT / name).unlink(missing_ok=True)


def write_service_worker() -> None:
    files = {}
    for f in sorted(p for p in OUT.rglob("*") if p.is_file()):
        path = f.relative_to(OUT).as_posix()
        if path == "sw.js" or path.endswith((".map", ".symbols", ".deps")):
            continue
        data = f.read_bytes()
        files[path] = {"hash": hashlib.sha256(data).hexdigest(), "size": len(data)}
    sw = (APP / "web/sw.js").read_text(encoding="utf-8")
    if "{/*FILES*/}" not in sw:
        sys.exit("sw.js : repère FILES introuvable")
    (OUT / "sw.js").write_text(sw.replace("{/*FILES*/}", json.dumps(files, ensure_ascii=False)), encoding="utf-8")
    print(f"Hors ligne : {len(files)} fichiers, {sum(f['size'] for f in files.values()) / 1e6:.1f} Mo")


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--base-href", default="/")
    args = parser.parse_args()
    missing = [m for m in MAPS if not (APP / f"assets/maps/{m}.pmtiles").exists()]
    if missing:
        sys.exit(f"Cartes absentes : {', '.join(missing)}. Lancer tools/extract_maps.py --app-assets.")
    subprocess.run(
        ["flutter", "build", "web", "--release", "--no-web-resources-cdn", "--no-wasm-dry-run",
         "--base-href", args.base_href],
        cwd=APP, check=True,
    )
    clean()
    write_service_worker()


if __name__ == "__main__":
    main()

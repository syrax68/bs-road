"""Réduit les polices chinoises embarquées aux caractères utiles à l'app.

Un navigateur ne donne pas accès aux polices du téléphone, et Flutter irait
sinon les chercher chez Google (bloqué en Chine).

Sources (licence OFL, dépôt google/fonts) : NotoSansSC[wght].ttf et
NotoSerifSC[wght].ttf. Outils : pip install fonttools brotli

    python3 tools/subset_fonts.py --sans NotoSansSC.ttf --serif NotoSerifSC.ttf
"""

import argparse
import gzip
import re
import sqlite3
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = Path(__file__).resolve().parent.parent
APP = ROOT / "app"


def gb2312() -> set[str]:
    """Les 6 763 caractères courants du chinois simplifié, et la ponctuation."""
    out = set()
    for hi in range(0xA1, 0xF8):
        for lo in range(0xA1, 0xFF):
            try:
                out.add(bytes([hi, lo]).decode("gb2312"))
            except UnicodeDecodeError:
                pass
    return out


def catalog_chars() -> set[str]:
    with gzip.open(APP / "assets/catalog/catalog.json.gz", "rt", encoding="utf-8") as f:
        return set(f.read())


def source_chars() -> set[str]:
    return set("".join(p.read_text(encoding="utf-8") for p in (APP / "lib").rglob("*.dart")))


def map_chars() -> set[str]:
    """Caractères des étiquettes : les tuiles stockent leurs textes en UTF-8."""
    out = set()
    for path in sorted((APP / "assets/maps").glob("*.mbtiles")):
        db = sqlite3.connect(f"file:{path}?mode=ro", uri=True)
        for (blob,) in db.execute("SELECT tile_data FROM tiles"):
            data = gzip.decompress(blob) if blob[:2] == b"\x1f\x8b" else blob
            for run in re.findall(rb"(?:[\xe2-\xe9][\x80-\xbf]{2})+", data):
                out |= {c for c in run.decode("utf-8", "ignore") if "\u2e80" <= c <= "\u9fff"}
        db.close()
    return out


def build(source: Path, weight: int, chars: set[str], target: Path) -> None:
    font = TTFont(source)
    available = set(font.getBestCmap())
    missing = sorted(c for c in chars if "\u4e00" <= c <= "\u9fff" and ord(c) not in available)
    options = subset.Options(layout_features=["locl", "ccmp"], hinting=False, notdef_outline=True)
    sub = subset.Subsetter(options)
    sub.populate(unicodes=[ord(c) for c in chars])
    sub.subset(font)
    instantiateVariableFont(font, {"wght": weight}, inplace=True)
    target.parent.mkdir(parents=True, exist_ok=True)
    font.save(target)
    print(f"{target.name} : {len(font.getGlyphOrder())} glyphes, {target.stat().st_size / 1e6:.1f} Mo")
    if missing:
        print(f"  absents de la police : {''.join(missing)}")


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--sans", type=Path, required=True)
    parser.add_argument("--serif", type=Path, required=True)
    args = parser.parse_args()
    out = APP / "assets/fonts"
    shown = catalog_chars() | source_chars()
    build(args.sans, 400, gb2312() | shown | map_chars(), out / "NotoSansSC-Regular.ttf")
    # L'empattement ne sert qu'aux plaques des lieux du catalogue.
    build(args.serif, 900, shown, out / "NotoSerifSC-Black.ttf")


if __name__ == "__main__":
    main()

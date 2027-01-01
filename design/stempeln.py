"""Hängt an CSS und JS in allen Seiten einen Stempel aus dem Dateiinhalt an (look.js?v=ab12cd34).

Browser behalten Dateien von GitHub Pages zehn Minuten. Ohne Stempel trifft eine neue Seite
auf ein altes Skript und bleibt leer. Vor jedem Commit mit Änderungen an CSS oder JS laufen lassen.
"""
import hashlib
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
for page in [ROOT / 'index.html', *sorted(ROOT.glob('*/index.html'))]:
    def stamp(match):
        file = (page.parent / match[2]).resolve()
        return f'{match[1]}{match[2]}?v={hashlib.sha256(file.read_bytes()).hexdigest()[:8]}"'
    old = page.read_bytes().decode()
    new = re.sub(r'((?:href|src)=")([^":?]+\.(?:css|js))(?:\?v=\w+)?"', stamp, old)
    if new != old:
        page.write_bytes(new.encode())
        print('gestempelt:', page.relative_to(ROOT))

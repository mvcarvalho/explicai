#!/usr/bin/env python3
"""Gera a pasta dist/ com somente os arquivos públicos do Explicaí."""

from pathlib import Path
import shutil

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"
PUBLIC_PATHS = [
    "index.html",
    "404.html",
    "robots.txt",
    "sitemap.xml",
    "feed.xml",
    "llms.txt",
    "artigos",
    "sobre",
    "assets",
]

if DIST.exists():
    shutil.rmtree(DIST)
DIST.mkdir()

for relative in PUBLIC_PATHS:
    source = ROOT / relative
    target = DIST / relative
    if source.is_dir():
        shutil.copytree(source, target)
    else:
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(source, target)

print(f"Release gerada em {DIST}")

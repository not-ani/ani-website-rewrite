# /// script
# dependencies = ["fonttools==4.69.1", "brotli"]
# ///
"""Regenerate the three Newsreader faces after a font update with uv run scripts/story-fonts.py."""

from pathlib import Path
from shutil import copyfile

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

root = Path(__file__).resolve().parents[1]
source = root / "node_modules/@fontsource-variable/newsreader"
output = root / "src/assets/stories/fonts"
output.mkdir(exist_ok=True)
copyfile(source / "LICENSE", root / "public/newsreader-license.txt")

for name, style, weight, size in [
    ("body", "normal", 400, 21),
    ("display", "normal", 440, 54),
    ("italic", "italic", 430, 48),
]:
    font = TTFont(source / f"files/newsreader-latin-standard-{style}.woff2")
    options = subset.Options()
    options.layout_features = ["kern", "liga", "clig", "calt", "locl"]
    options.hinting = False
    glyphs = subset.Subsetter(options=options)
    glyphs.populate(unicodes=[*range(32, 256), *range(0x2000, 0x2070), 0x2191, 0x2193, 0x2212])
    glyphs.subset(font)
    instantiateVariableFont(font, {"wght": weight, "opsz": size}, inplace=True)
    font.save(output / f"{name}.woff2")

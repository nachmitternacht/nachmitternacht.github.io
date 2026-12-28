#!/usr/bin/env python3
# Makes a handwritten note as a transparent picture:
#   python3 tools/make-note.py "hier war mal was" images/notes/hier-war-mal-was.png
# Use \n in the text for a second line. The Bergamot font is licensed and must never be put into this folder;
# the script only reads it from the fonts installed on this Mac (Pillow is needed: pip3 install pillow).
import os, sys
from PIL import Image, ImageDraw, ImageFont

text, out = sys.argv[1].replace("\\n", "\n"), sys.argv[2]
font = ImageFont.truetype(os.path.expanduser("~/Library/Fonts/BergamotPeachCreme.otf"), 150)
probe = ImageDraw.Draw(Image.new("L", (1, 1)))
l, t, r, b = probe.multiline_textbbox((0, 0), text, font=font, spacing=0)
mask = Image.new("L", (int(r - l) + 120, int(b - t) + 120), 0)
ImageDraw.Draw(mask).multiline_text((60 - l, 60 - t), text, font=font, fill=255, spacing=0)
mask = mask.crop(mask.getbbox())
picture = Image.new("RGBA", mask.size, (21, 21, 21, 0))
picture.putalpha(mask)
picture.save(out, optimize=True)
print(out, picture.size)

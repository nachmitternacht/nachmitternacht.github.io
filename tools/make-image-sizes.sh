#!/bin/sh
# Makes smaller copies of every project image (…-800.jpg, …-1200.jpg, …-1800.jpg) so phones and small screens
# load only what they need (JPG on purpose: WebP and AVIF smooth away the fine grain of the images), and writes images/sizes.js with the widths that exist
# for each image and a tiny soft version of it, which is shown until the image is there (needs Pillow: pip3 install pillow).
# Run it from the website folder after adding or replacing images:  sh tools/make-image-sizes.sh
cd "$(dirname "$0")/.." || exit 1
out=images/sizes.js
echo "// Made by tools/make-image-sizes.sh: the widths each image exists in (smaller copies are named image-800.jpg …)" > $out
echo "window.IMAGE_WIDTHS = {" >> $out
for f in images/*/*.jpg; do
  case "$f" in *-800.jpg|*-1200.jpg|*-1800.jpg|*/share.jpg) continue ;; esac
  w=$(sips -g pixelWidth "$f" | awk '/pixelWidth/{print $2}')
  list=""
  for t in 800 1200 1800; do
    # only when the copy is clearly smaller than the original
    if [ "$w" -gt $((t * 115 / 100)) ]; then
      small="${f%.jpg}-$t.jpg"
      [ "$small" -nt "$f" ] || sips --resampleWidth $t -s format jpeg -s formatOptions 78 "$f" --out "$small" >/dev/null
      list="$list$t, "
    fi
  done
  echo "  \"$f\": [$list$w]," >> $out
done
echo "};" >> $out
python3 - >> $out <<'END'
import base64, glob, io, re
from PIL import Image, ImageFilter
print("// the images very small and blurred: shown as a soft preview until the image itself is there")
print("window.IMAGE_SOFT = {")
for f in sorted(glob.glob("images/*/scene-*.jpg")):
    if re.search(r"-(800|1200|1800)\.jpg$", f): continue
    im = Image.open(f).convert("RGB"); w, h = im.size
    im = im.resize((96, round(96 * h / w)), Image.BOX).filter(ImageFilter.GaussianBlur(6))
    b = io.BytesIO(); im.save(b, "JPEG", quality=70, optimize=True)
    print(f'  "{f}": "{base64.b64encode(b.getvalue()).decode()}",')
print("};")
END

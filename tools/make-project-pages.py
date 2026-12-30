#!/usr/bin/env python3
# Makes one page per project in both languages (longhouse.html, en/longhouse.html …) from project.html, so that a shared link
# shows the project's own title, text and image (WhatsApp, iMessage, LinkedIn … read no JavaScript). Also makes the images for
# these previews (images/…/share.jpg) and sitemap.xml. Runs by itself at the end of tools/make-english.py; never edit the
# pages it makes. Runs on a Mac (osascript reads projects.js) and needs Pillow: pip3 install pillow
import glob, html, json, os, re, subprocess, sys
from PIL import Image, ImageDraw

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + "/"
SITE = "https://nachmitternacht.de/"
MARK = "<!-- made by tools/make-project-pages.py from project.html: do not edit here -->"
FIXED = ["", "material.html", "info.html", "contact.html"], ["imprint.html", "privacy.html"]

read = lambda f: open(ROOT + f, encoding="utf-8").read()
js = "var window = {}, document = {documentElement: {lang: 'de'}};\n" + read("projects.js").replace("window.PROJECTS.forEach", "[].forEach") + "\nJSON.stringify(window.PROJECTS)"
projects = json.loads(subprocess.run(["osascript", "-l", "JavaScript", "-"], input=js, capture_output=True, text=True, check=True).stdout)

widths = {f: json.loads(w) for f, w in re.findall(r'"(images/[^"]+)": (\[.*?\])', read("images/sizes.js"))}

def share(p):
    """1200 x 630 from the first photo with the sign at the bottom right; "share" in projects.js moves the detail (0 top, 1 bottom)"""
    src = p["photos"][0]
    im = Image.open(ROOT + src).convert("RGB")
    w, h = im.size
    cut = min(h, round(w * 630 / 1200)); wide = min(w, round(cut * 1200 / 630))
    x, y = (w - wide) // 2, round((h - cut) * p.get("share", .5))
    im = im.crop((x, y, x + wide, y + cut)).resize((1200, 630), Image.LANCZOS)
    # the small bold sign, same geometry as images/icon.svg
    big = 4; k = 65 / 868 * big
    sign = Image.new("L", (round(592 * k), round(868 * k)), 0); d = ImageDraw.Draw(sign)
    for r, fill in (208, 255), (103, 0): d.ellipse([(296 - r) * k, (208 - r) * k, (296 + r) * k, (208 + r) * k], fill=fill)
    d.polygon([(a * k, b * k) for a, b in [(0.00, 468.00), (109.00, 468.00), (181.00, 670.82), (253.00, 468.00), (339.00, 468.00), (411.00, 670.82), (483.00, 468.00), (592.00, 468.00), (450.00, 868.00), (372.00, 868.00), (296.00, 653.92), (220.00, 868.00), (142.00, 868.00)]], fill=255)
    sign = sign.resize((sign.width // big, sign.height // big), Image.LANCZOS)
    at = (1160 - sign.width, 590 - sign.height)
    light = im.crop((at[0], at[1], 1160, 590)).convert("L").resize((1, 1), Image.BOX).getpixel((0, 0))
    im.paste((21, 21, 21) if light > 130 else (255, 255, 255), at, sign)
    out = os.path.dirname(src) + "/share.jpg"
    im.save(ROOT + out, quality=88, optimize=True)
    return out

# pages of projects that no longer exist
for f in glob.glob(ROOT + "*.html") + glob.glob(ROOT + "en/*.html"):
    if MARK in open(f, encoding="utf-8").read(): os.remove(f)

for p in projects:
    slug, picture = p["slug"], share(p)
    for lang, folder in ("de", ""), ("en", "en/"):
        s, t, url = read(folder + "project.html"), p[lang], f"{SITE}{folder}{slug}.html"
        def put(pattern, new):
            global s
            s, n = re.subn(pattern, lambda m: new, s)
            if n != 1: sys.exit(f"{folder}project.html: found {n} times instead of once: {pattern}")
        # the browser fetches the first image right away, not only once the page is built (sizes: the same as leadSizes in projects.js)
        src, r, up = p["photos"][0], p["ratios"][0], "" if lang == "de" else "../"
        small = lambda w: src if w == widths[src][-1] else src.replace(".jpg", f"-{w}.jpg")
        wide = "95vw" if r > 1.2 else f"min(57vw, calc((100vh - 118px) * {r}))"
        put(r"(?<=</title>)", f'''
<link rel="preload" as="image" href="{up}{src}" imagesrcset="{", ".join(f"{up}{small(w)} {w}w" for w in widths[src])}" imagesizes="(max-width: 1000px) 100vw, {wide}" fetchpriority="high">''')
        title, text = html.escape(t["title"] + " — ow"), html.escape(t["text"])
        put(r"<!doctype html>\n(<!--.*?-->\n)?", f"<!doctype html>\n{MARK}\n")
        put(r'<html lang="\w+"', f'<html lang="{lang}" data-project="{slug}"')
        put(r"<title>.*?</title>", f"<title>{html.escape(t['title'].lower())}</title>")
        put(r'<meta name="description" content=".*?">', f'''<meta name="description" content="{text}">
<link rel="canonical" href="{url}">
<link rel="alternate" hreflang="de" href="{SITE}{slug}.html">
<link rel="alternate" hreflang="en" href="{SITE}en/{slug}.html">
<link rel="alternate" hreflang="x-default" href="{SITE}{slug}.html">''')
        put(r'og:title" content=".*?"', f'og:title" content="{title}"')
        put(r'og:description" content=".*?"', f'og:description" content="{text}"')
        put(r'og:url" content=".*?"', f'og:url" content="{url}"')
        put(r'og:image" content=".*?"', f'og:image" content="{SITE}{picture}"')
        put(r'href="(en/|\.\./)project\.html"', f'href="{"en/" if lang == "de" else "../"}{slug}.html"')
        if os.path.exists(ROOT + folder + slug + ".html"): sys.exit(f"{folder}{slug}.html is already another page: choose a different slug")
        open(ROOT + folder + slug + ".html", "w", encoding="utf-8").write(s)
        print(folder + slug + ".html")

pages = FIXED[0] + [p["slug"] + ".html" for p in projects] + FIXED[1]
open(ROOT + "sitemap.xml", "w").write('<?xml version="1.0" encoding="UTF-8"?>\n<!-- list of all pages for search engines, made by tools/make-project-pages.py -->\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + "".join(f"  <url><loc>{SITE}{folder}{page}</loc></url>\n" for folder in ("", "en/") for page in pages) + "</urlset>\n")

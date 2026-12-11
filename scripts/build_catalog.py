#!/usr/bin/env python3
"""
Build the template catalog.

  python3 scripts/build_catalog.py            # catalog.js + thumbnails
  python3 scripts/build_catalog.py --no-shots # catalog.js only
  python3 scripts/build_catalog.py sky lens   # re-shoot only these templates (catalog.js still lists all)

Reads templates/*/template.json, renders thumbnails with headless Chrome
(templates/<name>/thumb-desktop.png at 1440x900 and thumb-mobile.png at 390x844),
and writes catalog.js (window.CATALOG = [...]) for index.html.
Works offline from file:// because the catalog is a .js file, not fetched JSON.
"""
import json, shutil, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TPL = ROOT / "templates"
ORDER = ["sky", "clinic", "classroom", "ledger", "counsel", "kitchen", "lens", "runway", "pulse", "pharmacy", "vows", "shield", "cabin", "scholar", "smile", "polish", "boho", "nurse", "kinder", "anatomy", "concierge",
         "deck-pop", "deck-ink", "deck-burst", "deck-doodle", "deck-taupe", "deck-noir", "deck-retro", "deck-zine", "deck-blob", "deck-sale", "deck-gala", "deck-tour",
         # web (light, Figma-community inspired)
         "sunny", "bento", "atelier", "casebook", "workspace", "mediakit", "metrics", "lineart",
         "marble", "cover", "clay", "wander", "broadsheet", "tally", "cargo", "ielts", "bloom", "logofolio", "brandbook", "namecard", "resume", "plain", "verde", "buildteam", "commit", "quanan",
         # night (dark)
         "aurora", "neon", "rays", "orbit", "pantheon", "reel", "vinyl", "scope", "founder",
         "adsglass", "skyline", "deco", "blueprint", "barber", "forge", "couture", "motor", "speakeasy",
         "code", "notebook", "exhibit", "journey", "swiss", "desktop", "passbook", "specimen", "y2k", "kinetic"]  # catalog order; unknown names go last
# collections: "soft" (docs/STYLE-SKY.md), "deck" (docs/STYLE-DECK.md), "web" / "night" (docs/STYLE-WEB.md), "bold" (experimental).
# A template.json "collection" wins; otherwise BOLD names are "bold" and the rest "soft".
BOLD = {"code", "notebook", "exhibit", "journey", "swiss", "desktop"}
# filter tags used by index.html when a template.json has no "tags" (dev, design, marketing, business, creative, student)
DEFAULT_TAGS = {
    "sky": ["marketing", "student"], "code": ["dev"], "notebook": ["marketing", "creative"],
    "exhibit": ["design", "creative"], "journey": ["business"], "swiss": ["design"], "desktop": ["dev", "creative"],
}


def chrome():
    for c in ("google-chrome", "google-chrome-stable", "chromium", "chromium-browser"):
        if shutil.which(c):
            return c
    return None


def shoot(browser, url, out, w, h, extra=()):
    """Screenshot url at w×h. Headless Chrome won't lay out windows narrower than ~500px,
    so narrow viewports are rendered inside an exact-size iframe and then cropped."""
    import tempfile
    win_w = max(w, 520)
    target = url
    tmp = None
    if w < 520:
        tmp = Path(tempfile.mkdtemp(prefix="thumb-")) / "frame.html"
        tmp.write_text(f'<!doctype html><html><body style="margin:0;background:#fff">'
                       f'<iframe src="{url}" style="width:{w}px;height:{h}px;border:0;display:block"></iframe>'
                       f'</body></html>', encoding="utf-8")
        target = tmp.as_uri()
    cmd = [browser, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--mute-audio",
           "--allow-file-access-from-files", *extra, f"--window-size={win_w},{h}", "--virtual-time-budget=7000",
           f"--screenshot={out}", target]
    r = subprocess.run(cmd, capture_output=True, text=True, timeout=90)
    ok = r.returncode == 0 and out.exists()
    if ok and win_w != w:
        try:
            from PIL import Image
            Image.open(out).crop((0, 0, w, h)).save(out)
        except ImportError:
            print("  (pip install pillow to crop narrow thumbnails)")
    if tmp:
        shutil.rmtree(tmp.parent, ignore_errors=True)
    return ok


def main():
    shots = "--no-shots" not in sys.argv
    only = {a for a in sys.argv[1:] if not a.startswith("-")}
    browser = chrome() if shots else None
    if shots and not browser:
        print("! no Chrome/Chromium found: skipping thumbnails")
    items = []
    for d in sorted(p for p in TPL.iterdir() if (p / "template.json").exists()):
        meta = json.loads((d / "template.json").read_text(encoding="utf-8"))
        meta["name"] = meta.get("name") or d.name
        meta["path"] = f"templates/{d.name}/index.html"
        meta.setdefault("tags", DEFAULT_TAGS.get(d.name, []))
        meta.setdefault("collection", "bold" if d.name in BOLD else "soft")
        reduced = meta.pop("thumb_reduced_motion", False)
        if browser and (not only or d.name in only):
            url = (d / "index.html").resolve().as_uri()
            # templates whose opening animation never finishes in headless Chrome can opt into
            # a reduced-motion screenshot with "thumb_reduced_motion": true in template.json
            extra = ("--force-prefers-reduced-motion",) if reduced else ()
            ok1 = shoot(browser, url, d / "thumb-desktop.png", 1440, 900, extra)
            ok2 = shoot(browser, url, d / "thumb-mobile.png", 390, 844, extra)
            print(f"  {d.name:10s} desktop {'ok' if ok1 else 'FAIL'} · mobile {'ok' if ok2 else 'FAIL'}")
        for k in ("desktop", "mobile"):
            if (d / f"thumb-{k}.png").exists():
                meta[f"thumb_{k}"] = f"templates/{d.name}/thumb-{k}.png"
        # lighter WebP copies for the catalog grid (the PNGs stay for the preview panel)
        for k, key, width in (("desktop", "thumb_small", 720), ("mobile", "thumb_mobile_small", 300)):
            src, dst = d / f"thumb-{k}.png", d / f"thumb-{k}-sm.webp"
            if src.exists() and make_small(src, dst, width):
                meta[key] = f"templates/{d.name}/thumb-{k}-sm.webp"
        items.append(meta)
    items.sort(key=lambda m: (ORDER.index(m["name"]) if m["name"] in ORDER else 99, m["name"]))
    (ROOT / "catalog.js").write_text("window.CATALOG = " + json.dumps(items, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")
    print(f"catalog.js: {len(items)} templates")


def make_small(src, dst, width):
    """Write a resized WebP copy of src when it's missing or older than src. Returns True if dst exists."""
    if dst.exists() and dst.stat().st_mtime >= src.stat().st_mtime:
        return True
    try:
        from PIL import Image
    except ImportError:
        return False
    im = Image.open(src).convert("RGB")
    if im.width > width:
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    im.save(dst, "WEBP", quality=78, method=6)
    return True


if __name__ == "__main__":
    main()

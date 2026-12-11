#!/usr/bin/env python3
"""Cut a person out of a real photo, giving a transparent PNG for the deck templates.

Usage (run with the rembg environment):
  /home/hieu/.cache/portfolio-rembg/bin/python scripts/cutout.py IN.jpg OUT.png [--max 1400] [--model isnet-general-use]

- Removes the background with rembg (the model downloads to ~/.u2net on first use).
- Trims to the subject's bounding box, adds a small margin, and caps the longest side at --max px.
- Saves an optimised PNG. Keep each cut-out ≤ ~450 KB; lower --max if it is larger.
"""
import argparse
import os
import sys

from PIL import Image
from rembg import new_session, remove


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("src")
    ap.add_argument("dst")
    ap.add_argument("--max", type=int, default=1400)
    ap.add_argument("--model", default="isnet-general-use")
    a = ap.parse_args()

    im = Image.open(a.src).convert("RGB")
    out = remove(im, session=new_session(a.model), post_process_mask=True)
    bbox = out.getchannel("A").point(lambda v: 255 if v > 12 else 0).getbbox()
    if not bbox:
        sys.exit("no subject found")
    pad = int(max(out.size) * 0.01)
    x0, y0, x1, y1 = bbox
    out = out.crop((max(0, x0 - pad), max(0, y0 - pad), min(out.width, x1 + pad), min(out.height, y1 + pad)))
    out.thumbnail((a.max, a.max), Image.LANCZOS)
    out.save(a.dst, optimize=True)
    print(f"{a.dst}: {out.size[0]}x{out.size[1]}, {os.path.getsize(a.dst) // 1024} KB")


if __name__ == "__main__":
    main()

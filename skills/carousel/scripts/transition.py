#!/usr/bin/env python3
"""
Generates a dual-mode circular arc split transition image
blending a Light Mode screenshot (left) and Dark Mode screenshot (right).
"""

import argparse
import math
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

def create_transition(light_path, dark_path, out_path, top_split=0.44, bottom_split=0.68):
    light = Image.open(light_path).convert('RGBA')
    dark = Image.open(dark_path).convert('RGBA')
    
    if light.size != dark.size:
        dark = dark.resize(light.size, Image.Resampling.LANCZOS)
        
    w, h = light.size

    # Circular arc curving from top_split to bottom_split
    cx = -w * 0.45
    cy = -h * 0.25
    r = math.sqrt((w * top_split - cx)**2 + (0 - cy)**2)

    points = []
    for y in range(0, h + 1):
        val = r**2 - (y - cy)**2
        if val >= 0:
            x = cx + math.sqrt(val)
        else:
            x = w
        points.append((x, y))

    mask = Image.new('L', (w, h), 0)
    draw = ImageDraw.Draw(mask)
    poly = points + [(w, h), (w, 0)]
    draw.polygon(poly, fill=255)

    # Slight Gaussian blur for antialiasing
    mask = mask.filter(ImageFilter.GaussianBlur(1.5))

    composite = Image.composite(dark, light, mask)

    # Subtle glowing hairline divider along the boundary
    line_layer = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    line_draw = ImageDraw.Draw(line_layer)
    curve_pts = [(p[0], p[1]) for p in points]
    line_draw.line(curve_pts, fill=(255, 255, 255, 120), width=4)
    line_draw.line(curve_pts, fill=(100, 160, 220, 220), width=2)

    final = Image.alpha_composite(composite, line_layer)
    Path(out_path).parent.mkdir(parents=True, exist_ok=True)
    final.save(out_path)
    print(f"Transition hero created: {out_path} ({w}x{h})")

if __name__ == '__main__':
    parser = argparse.ArgumentParser(description="Create circular arc light/dark split transition image.")
    parser.add_argument("--light", required=True, help="Path to light mode image")
    parser.add_argument("--dark", required=True, help="Path to dark mode image")
    parser.add_argument("--out", required=True, help="Path to output transition image")
    parser.add_argument("--top-split", type=float, default=0.44, help="Fraction of width at top for split")
    parser.add_argument("--bottom-split", type=float, default=0.68, help="Fraction of width at bottom for split")
    args = parser.parse_args()

    create_transition(args.light, args.dark, args.out, args.top_split, args.bottom_split)

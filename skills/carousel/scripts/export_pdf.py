#!/usr/bin/env python3
"""
Compiles slide PNG images into a standard 4:5 LinkedIn presentation PDF.
"""

import argparse
from pathlib import Path
from reportlab.pdfgen import canvas
from reportlab.lib.utils import ImageReader

def compile_pdf(slides_dir, out_pdf_path, title="Product Update", author="Product Team"):
    slides_path = Path(slides_dir)
    images = sorted(list(slides_path.glob("slide-*.png")))
    
    if not images:
        raise FileNotFoundError(f"No slide-*.png images found in {slides_dir}")

    out_path = Path(out_pdf_path)
    out_path.parent.mkdir(parents=True, exist_ok=True)

    print(f"Compiling {len(images)} slides into {out_path}...")
    
    # 810 x 1012.5 points preserves the exact 4:5 aspect ratio
    c = canvas.Canvas(str(out_path), pagesize=(810, 1012.5), pageCompression=1)
    c.setTitle(title)
    c.setAuthor(author)

    for i, img_file in enumerate(images, 1):
        print(f"Adding slide {i}: {img_file.name}")
        c.drawImage(ImageReader(str(img_file)), 0, 0, width=810, height=1012.5)
        c.showPage()

    c.save()
    print(f"PDF successfully generated: {out_path}")

if __name__ == '__main__':
    parser = argparse.ArgumentParser(description="Compile slide PNGs into a 4:5 LinkedIn presentation PDF.")
    parser.add_argument("--slides-dir", required=True, help="Directory containing slide-01.png, slide-02.png, etc.")
    parser.add_argument("--out", required=True, help="Path for output PDF")
    parser.add_argument("--title", default="Product Launch Carousel", help="Document title metadata")
    parser.add_argument("--author", default="Product Team", help="Author metadata")
    args = parser.parse_args()

    compile_pdf(args.slides_dir, args.out, args.title, args.author)

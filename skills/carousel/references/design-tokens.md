# Carousel Design Tokens & Layout Specifications

All carousel slides must respect strict geometric layout constraints to maintain legibility on both mobile screens and desktop monitors.

---

## 1. Dimensional Standards

| Parameter | Standard (1x) | Rendered (2x) | Notes |
|---|---|---|---|
| **Width** | $1080\text{px}$ | $2160\text{px}$ | Standard mobile canvas |
| **Height** | $1350\text{px}$ | $2700\text{px}$ | $4:5$ portrait aspect ratio |
| **Horizontal Padding** | $78\text{px}$ | $156\text{px}$ | Left & right content gutters |
| **Top Padding** | $94\text{px}$ | $188\text{px}$ | Top bar alignment |
| **Bottom Safe Zone** | $120\text{px}$ | $240\text{px}$ | Reserved for pagination dots |

---

## 2. Typography Scale (Montserrat)

- **Top Bar Counter** (`01 / 07`): `22px`, Bold (`700`), `#8997A7`.
- **Category Pill**: `22px`, ExtraBold (`800`), uppercase, `letter-spacing: 0.06em`.
  - Sage: `#86B07F` (General / Milestone updates)
  - Sky: `#68A6BF` (Metrics / Desktop features)
  - Lilac: `#A392B9` (Trends / Analytics)
  - Peach: `#DE9A7C` (Activity / Feeds)
- **Primary Headline**: `78px` – `86px`, ExtraBold (`800`), `#1F2933`, `line-height: 1.05 - 1.08`, `letter-spacing: -0.025em`.
- **Subtitle / Paragraph**: `30px` – `32px`, Light (`300`), `#8997A7`, `line-height: 1.42`.
- **Card Titles**: `20px` – `22px`, ExtraBold (`800`), `#1F2933`.
- **Card Subtext**: `16px` – `17px`, Regular (`400`), `#64748B`.

---

## 3. Surface & Elevation Tokens

- **Slide Background**: `#F4F6F8` (Soft warm slate canvas).
- **Surface Cards**: `#FFFFFF`, `border: 1px solid #E1E5EA`, `border-radius: 14px - 16px`, `box-shadow: 0 10px 30px rgba(15, 23, 42, 0.06)`.
- **Dark Surface Container**: `#0B0F14` or `#0F172A`, `border: 1px solid #334155`, `box-shadow: 0 16px 48px rgba(0, 0, 0, 0.35)`.
- **Mobile Phone Frame**: `width: 320px`, `height: 580px`, `border-radius: 28px`, `border: 4px solid #1E293B`.

---

## 4. Circular Arc Split Math

To generate the hero transition divider:
- Curve Equation: $(x - c_x)^2 + (y - c_y)^2 = r^2$
- Center offset: $c_x \approx -0.45 \cdot W$, $c_y \approx -0.25 \cdot H$
- Top intersection: $\approx 44\%$ of width
- Bottom intersection: $\approx 68\%$ of width
- Divider line: 2px core `#64A0DC` with 4px soft outer glow `rgba(255, 255, 255, 0.4)`.

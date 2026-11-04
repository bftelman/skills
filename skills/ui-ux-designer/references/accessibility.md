# Accessibility (a11y) & WCAG 2.2 AA Standards

Every screen design, variant, and proposal must be built accessible by design. Accessibility is not an afterthought or a follow-up patch; it is an intrinsic constraint of the mockup.

---

## 1. Color & Contrast Ratios (WCAG 1.4.3 & 1.4.11)

- **Normal Text (< 18pt or < 14pt bold)**: Minimum contrast ratio of **4.5:1** against its background.
- **Large Text ($\ge 18\text{pt}$ or $\ge 14\text{pt}$ bold)**: Minimum contrast ratio of **3:1** against its background.
- **UI Components & Graphical Objects**: Minimum contrast ratio of **3:1** for input borders, icons, buttons, and focus indicators against adjacent surfaces.
- **Color Independence (WCAG 1.4.1)**: Color must **never** be the only visual means of conveying information, indicating an action, or distinguishing an element.
  - *Bad*: An error shown only by turning the input text red.
  - *Good*: Red border + an error icon + an explicit error message with text.

---

## 2. Touch & Click Targets (WCAG 2.5.8)

- **Minimum Size**: All interactive elements (buttons, links, icons, toggles) must have a target size of at least **$24 \times 24\text{px}$** (WCAG AA), and ideally **$\ge 44 \times 44\text{px}$** for touch devices.
- **Target Spacing**: If an icon button is smaller than $44\text{px}$, provide sufficient margin/padding so adjacent interactive targets do not overlap.

---

## 3. Focus Indicators & Keyboard Operability (WCAG 2.4.7 & 2.1.1)

- **Focus Ring**: Every interactive element must have a clearly visible `:focus-visible` state.
  - Standard token: `outline: 2px solid var(--accent); outline-offset: 2px;`
  - Never set `outline: none` without providing an equivalent high-contrast visual replacement.
- **Keyboard Tab Order**: Tab order must follow the visual and logical reading order (top to bottom, left to right).
- **Skip Links**: Long navigation headers must include an accessible `<a class="skip-link" href="#main-content">Skip to main content</a>`.

---

## 4. Form Accessibility & Error Association (WCAG 3.3.2 & 1.3.1)

- **Explicit Labels**: Every `<input>`, `<select>`, and `<textarea>` must have an associated `<label for="id">` or `aria-label`.
- **Descriptive Error Linking**: When an input has an error, the input must carry `aria-invalid="true"` and `aria-describedby="error-id"`.
- **Placeholder Rule**: Placeholders are not labels! Placeholders disappear on typing and fail contrast rules. Use permanent visible labels.

---

## 5. Reduced Motion (WCAG 2.3.3)

- Always wrap animations, transitions, and auto-scrollers in `@media (prefers-reduced-motion: reduce)`.
- Mockup previews should disable non-essential animations so screenshots show settled, artifact-free states.

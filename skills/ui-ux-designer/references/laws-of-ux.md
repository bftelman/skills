# Laws of UX — Practical Implementation Guide

Every UI mockup and design proposal must be anchored in human cognitive psychology, not subjective aesthetic whim. When proposing UI changes or component additions, cite which law is being satisfied.

---

## 1. Jakob’s Law
> *Users spend most of their time on other sites. This means that users prefer your site to work the same way as all the other sites they already know.*

- **Rule**: Never invent proprietary interaction paradigms for standard controls.
- **Do**:
  - Keep search in the top navigation or header bar with standard Ctrl+K / Cmd+K behavior.
  - Use standard tab rows for switching views, standard pills for filter toggles, standard breadcrumbs for deep hierarchy.
  - Put primary actions (e.g. Save, Next, Submit) on the bottom-right or top-right, and Cancel/Back on the left.
- **Never**:
  - Place navigation drawers on the right when industry standard is the left sidebar.
  - Invent novel multi-select interactions when a standard checkbox list or tag dropdown solves it.

---

## 2. Hick’s Law
> *The time it takes to make a decision increases with the number and complexity of choices.*

- **Rule**: Minimize choice overload at any single step.
- **Do**:
  - Use **Progressive Disclosure**: hide secondary/advanced settings behind an accordion, modal, or "More filters" disclosure.
  - Break long multi-field forms into stepped wizards (e.g., 3–4 logical steps with clear progress).
  - Highlight the single primary action per viewport (e.g., one solid primary button; all other actions ghost, soft, or secondary).
- **Never**:
  - Present more than 7 top-level navigation choices without grouping.
  - Show competing primary buttons in the same card or modal header.

---

## 3. Fitts’s Law
> *The time to acquire a target is a function of the distance to and size of the target.*

- **Rule**: Interactive targets must be sufficiently large and placed close to the user's expected attention locus.
- **Do**:
  - Ensure all click/tap targets meet minimum dimensions: $\ge 44 \times 44\text{px}$ on touch devices, $\ge 32 \times 32\text{px}$ on desktop.
  - Expand clickable padding around compact icon buttons (`padding: 8px`, `min-width: 34px`).
  - Position frequently used context actions (edit, delete, duplicate) immediately adjacent to the hovered item, not across the viewport.
- **Never**:
  - Create tiny text links ($< 12\text{px}$) with zero padding that require pixel-perfect precision to tap.
  - Place destructive actions directly adjacent to primary actions without visual separation or confirmation.

---

## 4. Miller’s Law
> *The average person can only keep 7 (± 2) items in their working memory.*

- **Rule**: Chunk information into digestible groups.
- **Do**:
  - Chunk dashboard metrics into 3–4 distinct summary cards.
  - Format raw data into readable clusters (e.g., phone numbers `(555) 123-4567`, card numbers in groups of 4).
  - Use visual dividers, cards, or subtle surface color shifts (`var(--surface)`, `var(--surface-2)`) to delineate sections.
- **Never**:
  - Present a wall of unformatted text or an unbounded list of 20 un-categorized settings in a single column.

---

## 5. Aesthetic-Usability Effect
> *Users often perceive aesthetically pleasing design as design that’s more usable.*

- **Rule**: Visual refinement, balanced white space, and consistent typographic rhythm build user trust and patience.
- **Do**:
  - Stick strictly to the design system's token scale (4pt/8pt grid: 4, 8, 12, 16, 24, 32, 48px).
  - Maintain a strict typographic hierarchy (Display title > H1 > H2 > Body > Caption/Kbd).
  - Ensure harmonious color contrast and subtle, soft elevation shadows (`shadow-sm`, `shadow-md`).
- **Never**:
  - Introduce random pixel values (`13px`, `19px`, `27px`) or unmapped hex codes outside `--tokens`.

---

## 6. Law of Common Region & Proximity
> *Elements tend to be perceived into groups if they are sharing an area with a clearly defined boundary or close proximity.*

- **Rule**: Group related controls inside cards, bordered containers, or unified background surfaces.
- **Do**:
  - Enclose a form field's label, input box, helper text, and error message in a single cohesive container with tight spacing ($\le 6\text{px}$).
  - Group table filters, search, and bulk actions in a single toolbar above the table grid.
- **Never**:
  - Separate a field's error message from its input by unrelated elements.

---

## 7. Peak-End Rule
> *People judge an experience largely based on how they felt at its peak and at its end.*

- **Rule**: Delight users during key milestones and ensure clean, reassuring completion states.
- **Do**:
  - Provide celebratory, clear confirmation screens when an important action finishes (e.g., "Survey Published!", with immediate next steps: Copy Link, QR Code, View Analytics).
  - Provide effortless recovery options during error states (retry button, clear diagnostic message).

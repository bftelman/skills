# Usability Heuristics — Design Review Checklist

Based on the **Nielsen Norman Group (NN/g) 10 Usability Heuristics for User Interface Design**. Every mockup variant must pass this checklist before being presented for review.

---

### 1. Visibility of System Status
*The design should always keep users informed about what is going on, through appropriate feedback within a reasonable time.*
- [ ] **Pending/Busy State**: Buttons show a spinner or busy indicator during async calls (`busy` state).
- [ ] **Progress Indicators**: Long-running or multi-step operations show a progress bar or step count (`Step 2 of 4`).
- [ ] **Feedback**: Success/error banners or toast notifications confirm saved changes.

### 2. Match Between System and the Real World
*The design should speak the users' language. Use words, phrases, and concepts familiar to the user, rather than internal jargon.*
- [ ] **Terminology**: Labels use domain language (e.g. "Draft", "Live", "Closed" rather than internal enum codes `0, 1, 2`).
- [ ] **Natural Metaphors**: Icons match real-world objects (trash can for delete, envelope for email, key for password).

### 3. User Control and Freedom
*Users often perform actions by mistake. They need a clearly marked "emergency exit" to leave the unwanted action without having to go through an extended process.*
- [ ] **Cancel / Back**: Every modal, drawer, and multi-step flow has an obvious Close (X) or Cancel button.
- [ ] **Undo Capability**: Destructive actions offer an immediate undo toast or require explicit confirmation.
- [ ] **Non-destructive Defaults**: Default actions avoid irreversible state transitions.

### 4. Consistency and Standards
*Users should not have to wonder whether different words, situations, or actions mean the same thing.*
- [ ] **Platform Conventions**: Common shortcuts (Ctrl+K, Esc, Enter) behave consistently.
- [ ] **Design Tokens**: Buttons, chips, badges, and cards use identical radius, padding, and font styles across all screens.
- [ ] **Status Mapping**: State badges (Live = green/sage, Draft = neutral/gray, Closed = warning/peach) remain identical across the entire product.

### 5. Error Prevention
*Good error messages are important, but the best designs carefully prevent problems from occurring in the first place.*
- [ ] **Confirmation Gates**: Prompt confirmation dialogs for permanent deletions or workspace modifications.
- [ ] **Sensible Defaults & Constraints**: Date pickers disable invalid past dates; number inputs enforce min/max.
- [ ] **Input Formatting**: Automatically format credit cards, phone numbers, or dates as the user types.

### 6. Recognition Rather than Recall
*Minimize the user's memory load by making elements, actions, and options visible. The user should not have to remember information from one part of the interface to another.*
- [ ] **Visible Hints**: Fields provide contextual placeholder examples and hint texts (`e.g. name@company.com`).
- [ ] **Persistent Filters**: Active filters and search queries are clearly displayed as removable chips above the list.
- [ ] **Auto-suggest**: Autocomplete dropdowns suggest existing tags or values rather than forcing blind typing.

### 7. Flexibility and Efficiency of Use
*Shortcuts — hidden from novice users — may speed up the interaction for the expert user such that the design can cater to both inexperienced and experienced users.*
- [ ] **Keyboard Shortcuts**: Power actions (Search, Save, Next) are keyboard accessible.
- [ ] **Bulk Operations**: Multi-select allows applying actions (delete, export, tag) to dozens of items at once.
- [ ] **Custom Views**: Allow users to toggle between Grid View and Table View where appropriate.

### 8. Aesthetic and Minimalist Design
*Interfaces should not contain information that is irrelevant or rarely needed. Every extra unit of information in an interface competes with the relevant units of information.*
- [ ] **Signal-to-Noise**: Secondary metadata is visually deemphasized (`var(--ink-muted)`, smaller font).
- [ ] **Whitespace**: Proper negative space around headers, cards, and sections prevents visual clutter.
- [ ] **No Visual Bloat**: Decorative icons are omitted unless they assist identification.

### 9. Help Users Recognize, Diagnose, and Recover from Errors
*Error messages should be expressed in plain language (no error codes), precisely indicate the problem, and constructively suggest a solution.*
- [ ] **Field-Level Errors**: Red border + explicit error message placed directly below the invalid control.
- [ ] **Actionable Copy**: Explains what went wrong and how to fix it ("Password must be at least 8 characters" instead of "Invalid password").
- [ ] **Preserve Input**: Failed form submissions preserve user-entered data so they don't have to retype.

### 10. Help and Documentation
*Even though it is better if the system can be used without documentation, it may be necessary to provide help and documentation.*
- [ ] **Empty States**: Empty screens provide an illustrative graphic, a friendly explanation of why it is empty, and a prominent primary button to create the first item.
- [ ] **Tooltips & Info Icons**: Complex settings feature a subtle `(?)` tooltip explaining their impact.

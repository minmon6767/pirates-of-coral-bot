# Coral Design System

This document explains why the UI looks the way it does and how to keep it consistent if you're adding new components.

---

## Why coral?

The hackathon is Pirates of Coral-Bean. We could have used the name as a cute touch and then built the UI in any color scheme we wanted. Instead we asked: what would it mean to actually commit to this?

Coral reefs are warm, layered, alive, and specific. They're not generic. A design system built around coral should feel the same way — warm and specific, not the neutral grays and purples that most developer tools default to.

We also just liked that orange-red. It's energetic without being aggressive.

---

## The color ramp

The entire interface is built from a single 7-stop ramp:

```js
// src/utils/colors.js
export const CORAL = {
  50:  '#FAECE7',   // lightest — used for hover fills, selected backgrounds
  100: '#F5C4B3',   // light fills — used for subtle badges
  200: '#F0997B',   // light accents — used for borders on hover
  400: '#D85A30',   // mid — primary action color, active borders
  600: '#993C1D',   // strong — button backgrounds, strong accents
  800: '#712B13',   // dark — text on light coral backgrounds
  900: '#4A1B0C',   // darkest — maximum contrast text on coral fills
}
```

These aren't arbitrary. Stop 400 is the "primary" — readable, energetic, unmistakable. Stops 50 and 100 are safe background fills. Stops 600 through 900 are for text and strong borders.

---

## CSS custom properties

Every component uses CSS variables, not hardcoded values:

```css
:root {
  --coral-pale:   #FAECE7;
  --coral-light:  #F0997B;
  --coral-mid:    #D85A30;
  --coral-deep:   #993C1D;
  --coral-text:   #4A1B0C;
}
```

This means dark mode is handled in one place:

```css
@media (prefers-color-scheme: dark) {
  :root {
    --coral-pale:   #4A1B0C;   /* flip: dark fills are the dark stops */
    --coral-light:  #712B13;
    --coral-mid:    #D85A30;   /* mid stays the same — it works in both modes */
    --coral-deep:   #F0997B;
    --coral-text:   #FAECE7;
  }
}
```

Notice that `--coral-mid` (#D85A30) doesn't change. It's the one coral stop that reads legibly against both dark and light backgrounds. We use it for buttons and active indicators in both modes.

---

## Typography

We use two Google Fonts:

**Cinzel Decorative** — display only, used for the agent name, section labels, and numbered list markers. Never body text. It evokes map labels and ship manifests without being unreadable.

**Crimson Pro** — everything else. It's a serif typeface designed for body text at screen resolutions. It's warm and humanist, which matches the tone of the interface. The italic variant is used for the agent's pirate flair — metadata, timestamps, status text.

We deliberately avoided Inter, Roboto, and the other neutral sans-serif defaults. The goal was an interface that felt like a real artifact, not a generic SaaS product.

---

## Component patterns

### Cards

Cards use a 0.5px border (not 1px — it's noticeably lighter and more refined) with `var(--color-border-tertiary)`. On hover the border shifts to coral-mid. The background is `var(--color-background-secondary)` so they're distinct from the page without being heavy.

```css
.card {
  background: var(--color-background-secondary);
  border: 0.5px solid var(--color-border-tertiary);
  border-radius: 12px;
  padding: 12px;
  transition: border-color 0.15s;
}

.card:hover {
  border-color: var(--coral-mid);
  background: var(--coral-pale);
}
```

### Badges

Badges are pill-shaped with coral backgrounds. They use stop 50 as the fill and stop 600 as the text. This maintains the coral palette without being too intense for small UI elements.

### Buttons

Primary buttons are coral-mid background with white text. They don't have box shadows (shadows conflict with the flat aesthetic). Active state is a slight scale transform (`scale(0.98)`) — subtle but tactile.

---

## What to avoid

**Purple gradients** — the default "modern tech startup" look. Nothing in this UI is purple. If you feel like adding purple, reconsider.

**Drop shadows** — they add visual weight we don't want. Flat borders communicate structure well enough.

**Generic sans-serif fonts** — Inter is a fine font. It just looks like every other project. We're trying not to look like every other project.

**Hardcoded hex values** in component files. Add a new variable to `colors.js` and use that instead.

**More than two font weights** — we use 400 (regular) and 600 (semibold). 700 is too heavy against the warm palette. This is a matter of preference but we'd like to keep it consistent.

---

## Accessibility

The coral ramp was checked against WCAG 2.1 AA contrast requirements. Coral-mid (#D85A30) on white gives a 3.8:1 ratio — passing for large text (3:1 required) and close to passing for small text (4.5:1 required). For small body text we use coral-deep (#993C1D) on white, which gives 5.9:1 — comfortably passing.

All interactive elements have visible focus states. We use `outline: 2px solid var(--coral-mid)` rather than the browser default because the default is invisible on some coral backgrounds.

---

## A note on restraint

The temptation with a fun theme like pirates-and-coral is to add wave animations everywhere, a skull cursor, and a parrot that follows your mouse. We added the wave to the header (once, subtly) and stopped there.

Good theming is knowing when to stop. The interface should feel like a pirate ship — purposeful and weathered — not a pirate costume store.

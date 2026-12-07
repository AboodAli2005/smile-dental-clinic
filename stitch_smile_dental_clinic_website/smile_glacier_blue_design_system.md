---
name: "Smile — Glacier Blue"
description: "Fresh, trustworthy medical design system with a futuristic touch, alternating deepest navy and ice-blue surfaces with soft glowing light accents."
---

## Overview

**Smile** is a modern dental clinic built around calm, transparent, high-trust care. The interface balances clinical precision with approachable warmth: deep navy sections establish authority and focus, while airy ice-blue surfaces keep forms, service cards, and doctor profiles effortless to scan.

The visual direction pairs **Minimalism** and **Glassmorphism** with generous whitespace, pill-shaped calls to action, large 24px+ rounded containers, and soft glowing blue light orbs behind key hero and focal cards. Both English (LTR) and Arabic (RTL) are first-class layouts, with the brand wordmark **Smile** always rendered in English.

## Colors

The **Glacier Blue** palette is used strictly across the entire product. No external colors are introduced.

- **Deep Navy (`#0A1F44`):** Deepest navy for hero backgrounds, dark contrast sections, footer, and primary headings on light surfaces.
- **Dark Blue (`#0D3E7C`):** Secondary dark surfaces, hover states on dark cards, and subtle dark-mode borders.
- **Primary Blue (`#1579E6`):** Primary brand blue for primary buttons, active links, key icons, and focal highlights.
- **Light Blue (`#5BAFF9`):** Light blue for CTA gradients (`#1579E6` to `#5BAFF9`), logo smile-line accent, glowing orbs, and active indicators.
- **Soft Blue (`#B9DEFF`):** Soft blue for card borders, hairline dividers, tags, and subtle tinted backgrounds.
- **Ice Blue (`#EAF6FF`):** Near-white ice blue for page backgrounds, light card surfaces, and primary text on dark surfaces.

Text on light (`#EAF6FF`, `#B9DEFF`) backgrounds always uses `#0A1F44` (or `#0D3E7C` for secondary labels). Text on dark (`#0A1F44`, `#0D3E7C`) backgrounds always uses `#EAF6FF` (or `#B9DEFF` for secondary labels).

```yaml
colors:
  deep-navy: "#0A1F44"
  dark-blue: "#0D3E7C"
  primary-blue: "#1579E6"
  light-blue: "#5BAFF9"
  soft-blue: "#B9DEFF"
  ice-blue: "#EAF6FF"
```

## Typography

Headlines use **Poppins** for its friendly geometric curves and strong presence, while body copy and form controls use **Inter** for crisp legibility at small sizes. When toggled to Arabic (`dir="rtl"`), typography switches to **Cairo** across both headings and body copy while keeping **Smile** in English.

```yaml
typography:
  display-lg:
    fontFamily: "Poppins"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 64px
    letterSpacing: -1px
  display-lg-mobile:
    fontFamily: "Poppins"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Poppins"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 48px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Poppins"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Poppins"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: -0.25px
  title-lg:
    fontFamily: "Poppins"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: 0px
  title-md:
    fontFamily: "Poppins"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Poppins"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.25px
```

## Layout & Spacing

Desktop layouts use a **12-column centered container** (`max-w-7xl`, 1280px viewport) with generous section padding (64px–96px vertical rhythm) and alternating dark navy (`#0A1F44`) and ice-blue (`#EAF6FF`) bands. Mobile layouts (`390px` viewport) collapse multi-column grids to single-column stacks with 20px–24px horizontal page margins and a sticky compact header. Spacing follows a strict 4px/8px grid.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 24px
```

## Elevation & Depth

Depth is achieved through **surface alternation** (deep navy vs. ice blue), **subtle glassmorphism** (`backdrop-blur-md` on translucent dark/light cards with `#B9DEFF` or `#0D3E7C` hairline borders), and **soft glowing blue light orbs** (blurred `#5BAFF9` and `#1579E6` radial glows behind the hero visual and featured cards). Shadows are soft, diffused, and tinted with deep navy (`#0A1F44` at low opacity).

## Shapes

The system favors **approachable, organic geometry**. Primary and secondary buttons, language toggles, and status pills are fully rounded (`9999px`). Content cards, doctor profiles, before/after frames, and booking panels use generous `24px` (`rounded-xl`) or `32px` (`rounded-2xl`) corners.

```yaml
rounded:
  sm: 8px
  DEFAULT: 16px
  md: 20px
  lg: 24px
  xl: 24px
  2xl: 32px
  full: 9999px
```

## Motion & Micro-interaction

Motion feels calm, fluid, and alive. The hero smile visual uses a gentle floating oscillation and subtle sparkle shimmer. Interactive buttons and cards respond within `150ms`–`200ms` using `transform` and `opacity` only, honoring `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 300ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  hero-float:
    duration: 4000ms
    delay: 0ms
    timingFunction: ease-in-out
```

## Voice & Content Strategy

- **Tone:** Friendly, trustworthy, modern, and reassuring—never clinical or intimidating.
- **Capitalisation:** Title case for hero headlines and navigation links; sentence case for descriptions, form labels, and patient quotes.
- **Action Labels:** Clear outcome-oriented verbs ("Book Appointment", "Explore Services", "Confirm Booking", "Meet Our Doctors").
- **Bilingual Support:** Full English (LTR) and Arabic (RTL) parity. The brand name **Smile** is always written in English even in Arabic mode.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`

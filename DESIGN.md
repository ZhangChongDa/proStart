---
name: "Atelier AI"
description: "A minimalist, calm, restrained monochrome design system for marketing creative professionals working across multi-turn AI ideation and local image refinement."
---

## Overview

Atelier AI is built for marketing designers who craft campaign visuals through iterative, multi-turn conversation and precision local refinement. The interface stays deliberately quiet so the creative work—brand posters, product photography, and campaign typography—commands full attention.

The visual language pairs **Minimalism** with **Architectural Restraint**: crisp white and soft alabaster work surfaces on the primary studio shell, deep obsidian ink for primary actions, and atmospheric, gallery-grade dark canvases for image generation and local retouching.

## Colors

The palette is anchored in achromatic zinc and obsidian neutrals (`#18181B` primary ink, `#FFFFFF` and `#F7F3F2` light surfaces), keeping chrome silent. Semantic status tokens (`success`, `warning`, `draft`) are reserved strictly for workflow state tags (成功, 警告, 草稿) and never used decoratively. Dedicated studio canvas tokens (`canvas-gallery`, `canvas-retouch`) provide calm, low-glare atmospheric backdrops for image generation and local refinement.

```yaml
colors:
  draft: "#52525B"
  on-draft: "#FFFFFF"
  draft-container: "#F4F4F5"
  on-draft-container: "#27272A"
  success: "#15803D"
  on-success: "#FFFFFF"
  success-container: "#DCFCE7"
  on-success-container: "#14532D"
  warning: "#B45309"
  on-warning: "#FFFFFF"
  warning-container: "#FEF3C7"
  on-warning-container: "#78350F"
  canvas-gallery: "#1A1B18"
  on-canvas-gallery: "#F4F4F5"
  canvas-retouch: "#0F1E28"
  on-canvas-retouch: "#F1F5F9"
  light:
    primary: "#18181B"
    on-primary: "#FFFFFF"
    primary-container: "#27272A"
    on-primary-container: "#F4F4F5"
    secondary: "#52525B"
    on-secondary: "#FFFFFF"
    secondary-container: "#E4E4E7"
    on-secondary-container: "#27272A"
    tertiary: "#3F3F46"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#F4F4F5"
    on-tertiary-container: "#18181B"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FAFAFA"
    on-background: "#18181B"
    surface: "#FFFFFF"
    surface-dim: "#E4E4E7"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F7F7F8"
    surface-container: "#F4F4F5"
    surface-container-high: "#EBEBED"
    surface-container-highest: "#E4E4E7"
    on-surface: "#18181B"
    surface-variant: "#F4F4F5"
    on-surface-variant: "#52525B"
    outline: "#71717A"
    outline-variant: "#E4E4E7"
    inverse-surface: "#18181B"
    inverse-on-surface: "#FAFAFA"
    inverse-primary: "#E4E4E7"
  dark:
    primary: "#F4F4F5"
    on-primary: "#18181B"
    primary-container: "#27272A"
    on-primary-container: "#E4E4E7"
    secondary: "#A1A1AA"
    on-secondary: "#18181B"
    secondary-container: "#27272A"
    on-secondary-container: "#D4D4D8"
    tertiary: "#D4D4D8"
    on-tertiary: "#18181B"
    tertiary-container: "#27272A"
    on-tertiary-container: "#F4F4F5"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#141416"
    on-background: "#F4F4F5"
    surface: "#18181B"
    surface-dim: "#121214"
    surface-bright: "#27272A"
    surface-container-lowest: "#0E0E10"
    surface-container-low: "#1C1C1F"
    surface-container: "#222226"
    surface-container-high: "#2C2C31"
    surface-container-highest: "#36363C"
    on-surface: "#F4F4F5"
    surface-variant: "#27272A"
    on-surface-variant: "#A1A1AA"
    outline: "#71717A"
    outline-variant: "#27272A"
    inverse-surface: "#F4F4F5"
    inverse-on-surface: "#18181B"
    inverse-primary: "#3F3F46"
```

## Typography

A calm, architectural pairing: **Jost** brings geometric clarity to display and section headings, **Instrument Sans** delivers crisp legibility for Chinese/English UI labels and multi-turn creative prompts, and **Source Code Pro** handles aspect ratios, dimensions, and model parameters with `tabular-nums`.

```yaml
typography:
  display-lg:
    fontFamily: "Jost"
    fontSize: 40px
    fontWeight: 500
    lineHeight: 48px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Jost"
    fontSize: 28px
    fontWeight: 500
    lineHeight: 34px
    letterSpacing: -0.4px
  headline-lg:
    fontFamily: "Jost"
    fontSize: 28px
    fontWeight: 500
    lineHeight: 36px
    letterSpacing: -0.4px
  headline-md:
    fontFamily: "Jost"
    fontSize: 20px
    fontWeight: 500
    lineHeight: 28px
    letterSpacing: -0.2px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: -0.1px
  title-sm:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Instrument Sans"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.2px
  mono-sm:
    fontFamily: "Source Code Pro"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

Designed primarily for **1440px desktop** workspaces with a three-zone studio architecture: a fixed `240px` left navigation/tool rail, a fluid central creative stage (`1fr`), and an optional `300px` right configuration inspector. A strict 4px/8px spacing grid keeps component padding and section rhythm consistent.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on **tonal surface stepping** and **hairline 1px borders** (`outline-variant`) rather than heavy drop shadows. Floating prompt bars and popovers use subtle ambient elevation (`0 8px 30px rgba(0, 0, 0, 0.08)` on light surfaces, `0 12px 36px rgba(0, 0, 0, 0.35)` on dark studio canvases) without decorative blur or neon glow.

## Shapes

Restrained, precise geometry: `6px–8px` radii on buttons, inputs, and status tags; `12px–16px` on content cards and prompt composers; and `9999px` pill shapes exclusively for status tags and compact floating tool bars.

```yaml
rounded:
  sm: 6px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Interactions are crisp and immediate. Button presses and tab switches resolve in `120ms`; panel transitions and canvas overlays decelerate smoothly over `220ms`. Nothing loops or bounces.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

Copy is concise, professional, and written in Simplified Chinese tailored to marketing design teams.
- **Tone:** Calm, direct, studio-grade—no hype or filler.
- **Actions:** Verb-first labels (`开始生成`, `进入局部精修`, `保存为草稿`, `导出成片`).
- **Status Tags:** Strictly use `草稿` (Draft), `成功` (Success), and `警告` (Warning) to communicate creative readiness and compliance checks.
- **Data:** Use realistic marketing campaign names, aspect ratios (`3:4`, `16:9`, `1:1`), and resolution metrics with `tabular-nums`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`

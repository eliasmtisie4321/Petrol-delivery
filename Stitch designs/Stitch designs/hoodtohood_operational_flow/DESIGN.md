---
name: HoodToHood Operational Flow
colors:
  surface: '#f9f9ff'
  surface-dim: '#cfdaf2'
  surface-bright: '#f9f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f0f3ff'
  surface-container: '#e7eeff'
  surface-container-high: '#dee8ff'
  surface-container-highest: '#d8e3fb'
  on-surface: '#111c2d'
  on-surface-variant: '#3e484b'
  inverse-surface: '#263143'
  inverse-on-surface: '#ecf1ff'
  outline: '#6e797b'
  outline-variant: '#bec8cb'
  surface-tint: '#006876'
  primary: '#005c68'
  on-primary: '#ffffff'
  primary-container: '#0d7685'
  on-primary-container: '#c8f5ff'
  inverse-primary: '#80d3e3'
  secondary: '#466080'
  on-secondary: '#ffffff'
  secondary-container: '#bed9fe'
  on-secondary-container: '#455f7f'
  tertiary: '#a80b12'
  on-tertiary: '#ffffff'
  tertiary-container: '#cc2b27'
  on-tertiary-container: '#ffe8e5'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#a0efff'
  primary-fixed-dim: '#80d3e3'
  on-primary-fixed: '#001f25'
  on-primary-fixed-variant: '#004e59'
  secondary-fixed: '#d2e4ff'
  secondary-fixed-dim: '#aec9ed'
  on-secondary-fixed: '#001d36'
  on-secondary-fixed-variant: '#2e4867'
  tertiary-fixed: '#ffdad6'
  tertiary-fixed-dim: '#ffb4ab'
  on-tertiary-fixed: '#410002'
  on-tertiary-fixed-variant: '#93000b'
  background: '#f9f9ff'
  on-background: '#111c2d'
  surface-variant: '#d8e3fb'
typography:
  headline-xl:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-xl-mobile:
    fontFamily: Inter
    fontSize: 26px
    fontWeight: '700'
    lineHeight: 32px
    letterSpacing: -0.015em
  headline-lg:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.015em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
    letterSpacing: -0.005em
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: 0em
  body-lg-medium:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '500'
    lineHeight: 24px
    letterSpacing: 0em
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: 0em
  label-lg:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.04em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1rem
  gutter-desktop: 1.5rem
  margin: 1rem
  margin-desktop: 2rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2rem
---

## Brand & Style

The design system establishes a high-trust, utilitarian, mobile-first operational tool for on-demand fuel delivery. The target audience comprises commercial fleet operators and everyday drivers needing rapid, dependable, and friction-free refueling logistics under varied outdoor conditions (glare, one-handed operation, moving environments).

The design ethos is strictly functional minimalism paired with institutional clarity:
- **Zero Decorative Fluff:** Absence of illustrative embellishments, floating abstract shapes, or non-functional gradients.
- **Immediate Legibility:** High-contrast information hierarchy designed for outdoor readability and split-second orientation.
- **Physical Affordance & Confidence:** Touch targets prioritize field operation ergonomics with prominent hit areas (minimum 48px), stark state changes, and unambiguous transaction workflows.

## Colors

The palette relies on stark, reliable contrast ratios meeting WCAG AAA compliance across core reading contexts.

- **Primary (`#0D7685`):** Restrained teal used deliberately for primary interactive pathways, active status rings, and critical confirmation CTAs.
- **Secondary / Headings (`#0F2D4A`):** Deep navy anchoring structural headers, modal titles, and high-impact numerical indicators (such as fuel volume or pricing).
- **Neutral Body (`#1E293B`):** Dark slate neutral engineered for sustained readability without the harsh vibration of pure black against pure white.
- **Background & Canvas (`#FFFFFF`):** Unadorned crisp white canvas ensuring high daytime outdoor visibility.
- **Borders & Dividers (`#E2E8F0`):** Precise light neutral dividing lines defining data sections and touch bounds without visual clutter.
- **Tertiary / Error & Alert (`#B91C1C`):** Subdued, highly accessible deep crimson reserved for delivery exceptions, emergency cutoff buttons, and invalid validation states.

## Typography

The typography system is built on **Inter**, a neutral, highly systematic workhorse typeface optimized for digital screens and micro-readability:

- Body typography strictly targets `16px` (`body-lg`) as the fundamental baseline to prevent viewport auto-zooming on mobile iOS devices and to guarantee legibility.
- Numerical readouts (gallons, currency, dispatch ETAs) utilize tabular numbers (`font-variant-numeric: tabular-nums`) to prevent optical jitter during live delivery tracking.
- Headings systematically employ `#0F2D4A` with tight negative tracking to establish commanding structural hierarchy.
- All interactive controls and badges leverage medium and semibold weights for instant discernibility.

## Layout & Spacing

The layout model is mobile-first, single-column dominant, expanding into structured fluid grids for desktop fleet monitoring dashboards:

- **Mobile Viewports (<768px):** A single vertical column with a strict `1rem` (16px) outer margin and `1rem` vertical stacking cadence. Sticky bottom navigation and dispatch bars sit within safe viewport boundaries.
- **Tablet / Desktop Viewports (≥768px):** A 12-column responsive fluid grid maxed out at `1200px` content width, utilizing `1.5rem` gutters and `2rem` outer margins. Content splits cleanly between context/map panels and operational configuration modules.
- **Rhythm & Touch Standards:** Internal component paddings conform to a 4px baseline (`space-xs` through `space-xl`). All interactive touch triggers adhere to a non-negotiable minimum bounding box of 48px by 48px.

## Elevation & Depth

To preserve outdoor visibility and functional clarity, the design system minimizes heavy drop shadows, favoring low-contrast structural boundaries and subtle tonal separation:

- **Baseline Level (Canvas):** Flat white (`#FFFFFF`) background.
- **Structural Separation (Containers & Cards):** Flat white surfaces bordered by crisp 1px borders in `#E2E8F0`. No ambient blur on resting states.
- **Interactive Elevated State (Dropdowns, Floating Dispatch Banners):** Minimal functional shadow: `0 4px 12px -2px rgba(15, 45, 74, 0.08)`, edged with a 1px `#E2E8F0` border to maintain definition against white canvases.
- **Active / Pressed State:** Zero elevation offset; interaction feedback is conveyed via a border shift to `#0D7685` or a background tint shift rather than artificial depth.

## Shapes

The interface embraces a restrained "Soft" shape language (`roundedness: 1`):
- Standard interactive elements (buttons, inputs, status pills) use a uniform `4px` (`0.25rem`) corner radius.
- Cards, dispatch panels, and modal containers use `8px` (`0.5rem`, `rounded-lg`).
- Overly circular or pill-shaped containers are strictly avoided to ensure the application retains a dependable, industrial tool aesthetic.

## Components

### Buttons
- **Touch Target:** Mandatory min-height of 48px, horizontal padding of `1.25rem`.
- **Primary:** Background `#0D7685`, text `#FFFFFF`, font `label-lg`. Active/Focus states switch to `#0A5D69` with a 2px offset ring in `#0D7685`.
- **Secondary / Outline:** Background `#FFFFFF`, border 1.5px solid `#0F2D4A`, text `#0F2D4A`.
- **Destructive:** Background `#B91C1C`, text `#FFFFFF`, used strictly for abort/cancel actions.

### Input Fields & Selectors
- **Geometry:** Height 48px, 1px solid border `#E2E8F0`, padding `0 1rem`, background `#FFFFFF`.
- **Typography:** `body-lg` (`16px`) in `#1E293B` to eliminate iOS auto-zoom behavior. Placeholder in `#64748B`.
- **States:** Focus replaces border with a 2px ring of `#0D7685`. Error state switches border to `#B91C1C` with inline assistive text below.

### Cards & Container Panels
- **Appearance:** Surface `#FFFFFF`, 1px solid `#E2E8F0`, corner radius `8px`, internal padding `1rem` (mobile) or `1.5rem` (desktop).
- **Structure:** Content sections are divided by 1px horizontal `#E2E8F0` rules rather than artificial whitespace gaps.

### Checkboxes & Radio Buttons
- **Touch Box:** 48x48px wrapper target, with a centered 20x20px visual glyph.
- **Active State:** `#0D7685` fill with a high-contrast white check or dot; resting state uses a 1.5px `#E2E8F0` border.

### Status Chips & Fuel Badges
- **Dimensions:** Compact 32px height, 8px horizontal padding, `4px` radius.
- **Color Logic:** Light neutral tint background (`#F1F5F9`) with `#0F2D4A` label for fuel types (Regular, Diesel, Premium); green-tinged tint (`#ECFDF5`) with dark teal text for "Active Delivery."

### Specialized Delivery Tracking Header
- **Layout:** High-priority status block permanently anchored or pinned at the top of active delivery screens. Features dark blue (`#0F2D4A`) header, large tabular numerical ETA, and an explicit one-tap driver contact action adhering to the 48px touch minimum.
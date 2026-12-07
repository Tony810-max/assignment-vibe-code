---
name: Cybernetic Precision
colors:
  surface: '#0f131d'
  surface-dim: '#0f131d'
  surface-bright: '#353944'
  surface-container-lowest: '#0a0e18'
  surface-container-low: '#171b26'
  surface-container: '#1c1f2a'
  surface-container-high: '#262a35'
  surface-container-highest: '#313540'
  on-surface: '#dfe2f1'
  on-surface-variant: '#b9cacb'
  inverse-surface: '#dfe2f1'
  inverse-on-surface: '#2c303b'
  outline: '#849495'
  outline-variant: '#3b494b'
  surface-tint: '#00dbe9'
  primary: '#dbfcff'
  on-primary: '#00363a'
  primary-container: '#00f0ff'
  on-primary-container: '#006970'
  inverse-primary: '#006970'
  secondary: '#adc6ff'
  on-secondary: '#002e6a'
  secondary-container: '#0566d9'
  on-secondary-container: '#e6ecff'
  tertiary: '#d8ffe7'
  on-tertiary: '#003824'
  tertiary-container: '#65f2b5'
  on-tertiary-container: '#006d4a'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#7df4ff'
  primary-fixed-dim: '#00dbe9'
  on-primary-fixed: '#002022'
  on-primary-fixed-variant: '#004f54'
  secondary-fixed: '#d8e2ff'
  secondary-fixed-dim: '#adc6ff'
  on-secondary-fixed: '#001a42'
  on-secondary-fixed-variant: '#004395'
  tertiary-fixed: '#6ffbbe'
  tertiary-fixed-dim: '#4edea3'
  on-tertiary-fixed: '#002113'
  on-tertiary-fixed-variant: '#005236'
  background: '#0f131d'
  on-background: '#dfe2f1'
  surface-variant: '#313540'
typography:
  headline-xl:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-xl-mobile:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.015em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
  label-code-lg:
    fontFamily: JetBrains Mono
    fontSize: 16px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: -0.01em
  label-code-md:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '500'
    lineHeight: 18px
  label-code-sm:
    fontFamily: JetBrains Mono
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 14px
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-mobile: 0.75rem
  margin: 2rem
  margin-mobile: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system targets PC builders, hardware enthusiasts, system integrators, and e-commerce administrators who demand speed, clarity, and deep technical granularity. The brand identity fuses the disciplined utility of enterprise hardware monitoring dashboards with the sleek, high-voltage thrill of top-tier consumer electronics. 

The aesthetic is anchored in **Technical Minimalism with Neon Accents**: a pitch-black and deep slate environment punctuated by ultra-crisp electric cyan and technical cobalt. Unlike noisy "gamer" aesthetics cluttered with unnecessary bevels, carbon-fiber textures, or harsh multi-colored RGB gradients, this system emphasizes functional clarity, structural borders, tabular alignment, and monospaced precision. The interface evokes feelings of high performance, stability, and surgical engineering.

## Colors

The palette is engineered specifically for deep-dark-mode display panels, offering stark contrast and reduced eye strain during extended configuration sessions:

- **Canvas & Surfaces:**
  - Base Background: `#0B0F19` (Canvas void)
  - Surface Tier 1 (Cards, panels, sidebars): `#111827`
  - Surface Tier 2 (Hover states, data cells, inputs): `#1F2937`
  - Subtle Borders & Dividers: `#374151` with lower alpha states (`rgba(255, 255, 255, 0.08)`)

- **Accent System:**
  - **Primary (`#00F0FF` - Electric Cyan):** Reserved for primary interactive call-to-actions, active filter indicators, highlight telemetry, and hyper-critical stock statuses.
  - **Secondary (`#3B82F6` - Cobalt Blue):** Used for focused outlines, admin operational buttons, category chips, and secondary charts/telemetry.
  - **Tertiary / Success (`#10B981` - Emerald Matrix):** Denotes "In Stock", live status, and inventory surpluses.

- **Status & Feedback Tokens:**
  - Stock Low / Warning: `#F59E0B` (Amber)
  - Out of Stock / Critical Alert: `#EF4444` (Crimson)
  - Pre-order / Allocating: `#8B5CF6` (Violet)

- **Typography & Content Hierarchy:**
  - Primary Text: `#F9FAFB` (Crisp cold white)
  - Secondary / Metadata: `#9CA3AF` (Muted slate)
  - Subtle / Disabled: `#4B5563` (Dark slate)

## Typography

The typographic hierarchy divides roles strictly by cognitive function:
1. **Inter** powers all structural, navigational, editorial, and body copy. With its neutral geometry and high x-height, it maintains legibility on dark displays without causing visual fatigue.
2. **JetBrains Mono** powers all numerical data, clock speeds, socket specifications, SKUs, inventory tallies, and price tags. The tabular lining figures ensure values stay aligned regardless of row count or numerical fluctuation.

Use `label-code-sm` set to uppercase for category badges, technical specs (e.g., `PCIe 5.0`, `DDR5-6000MHz`), and stock state tags. Product prices should always render via `label-code-lg` or `label-code-md` to preserve visual structure and numerical alignment across comparative shopping matrices.

## Layout & Spacing

The layout is built on a high-density, responsive 12-column grid designed for data richness and precision scanning:

- **Breakpoints:**
  - **Desktop (1280px+):** 12-column fluid grid, 24px gutters, fixed-width side navigation (280px) for admin/catalog filters.
  - **Tablet (768px - 1279px):** 8-column layout, 16px gutters, collapsible drawer filters.
  - **Mobile (< 768px):** 4-column layout, 12px gutters, sticky quick-action bars for checkout/save.

The spacing rhythm follows an 8pt base grid with a 4pt sub-grid specifically reserved for compact specs and admin tables. Spacing between dense data elements must use `space-xs` and `space-sm` to maintain high analytical density without edge collisions, while structural sections use `space-xl` to frame clear visual modules.

## Elevation & Depth

This system avoids diffuse, blurry drop shadows in favor of **structural containment through luminous boundary definition and tonal layering**:

- **Layer 0 (Canvas Void):** `#0B0F19` — the background plane.
- **Layer 1 (Cards, Tables, Panels):** `#111827` overlaid with a 1px continuous hairline outline of `rgba(255, 255, 255, 0.07)`.
- **Layer 2 (Hovered Cards, Dropdowns, Flyouts):** `#1F2937` with an intensified border of `rgba(0, 240, 255, 0.35)` and an ambient electric aura: `0px 0px 20px -4px rgba(0, 240, 255, 0.15)`.
- **Layer 3 (Modals & Overlays):** `#111827` surrounded by a rigid 1px border of `#374151` with high-density backdrop blur (`backdrop-filter: blur(12px)`) across all background layers.

Depth is communicated through brightness of the borders and subtle surface light rather than heavy darkness, preserving an ultra-flat, high-tech, engineered profile.

## Shapes

The design system enforces a disciplined, technical shape grammar using **Soft (0.25rem / 4px)** rounding:

- **Standard Buttons, Cards, Inputs, and Badges:** `border-radius: 4px` (`roundedness: 1`). This slight softness prevents severe sharp corners while preserving a machine-tooled, modular silicon aesthetic.
- **Modals and High-Level Panels:** `border-radius: 8px` (`rounded-lg`) to comfortably frame complex multi-tier tables and configuration workflows.
- **Pills are strictly prohibited** for tags, badges, and controls. Product category tags and status markers remain rectangular to reinforce the architectural and hardware component ethos.

## Components

### Buttons
- **Primary:** Background `#00F0FF`, text `#0B0F19`, font `JetBrains Mono` bold uppercase. Hover: background `#38F9D7`, box shadow `0 0 16px rgba(0, 240, 255, 0.4)`. Active: transforms 1px downward.
- **Secondary:** Transparent background, 1px solid `#3B82F6`, text `#3B82F6`. Hover: background `rgba(59, 130, 246, 0.1)`, border `#60A5FA`.
- **Admin Danger/Action:** Background `#1F2937`, 1px solid `#EF4444`, text `#EF4444`. Hover: background `rgba(239, 68, 68, 0.15)`.

### Chips & Category Tags (CPU, VGA, RAM, SSD, Case, PSU)
- Structural tags built using `label-code-sm`.
- Static background `#1F2937`, border `1px solid rgba(255, 255, 255, 0.1)`, text `#9CA3AF`.
- Active/Selected state: border `1px solid #00F0FF`, background `rgba(0, 240, 255, 0.08)`, text `#00F0FF`.

### Stock Badges
- High-contrast, micro-indicator components:
  - **In Stock:** 1px solid `#10B981`, background `rgba(16, 185, 129, 0.1)`, text `#34D399` with a pulsing 6px emerald circle indicator.
  - **Low Stock:** 1px solid `#F59E0B`, background `rgba(245, 158, 11, 0.1)`, text `#FBBF24`.
  - **Out of Stock:** 1px solid `#EF4444`, background `rgba(239, 68, 68, 0.1)`, text `#F87171`.

### E-Commerce Hardware Cards
- Container: Surface Tier 1 (`#111827`), 1px outline of `rgba(255, 255, 255, 0.06)`.
- Image presentation: Neutral dark container (`#0B0F19`) featuring subtle center radial glow.
- Spec Matrix: 2-column or 3-column key-value mini table rendered in `JetBrains Mono` (e.g., `BOOST: 5.7GHz`, `TDP: 170W`, `VRAM: 24GB`).
- Interactive Hover: Card border elevates to `#00F0FF` (35% alpha) with price highlighting in vivid cyan.

### Admin Data Tables
- Strict tabular layout with zero rounded inner cell dividers.
- Header row: Sticky, background `#0B0F19`, bottom border `2px solid #374151`, typography `JetBrains Mono` 11px uppercase tracked +0.05em, text `#9CA3AF`.
- Row interaction: Alternating row tone using `rgba(255, 255, 255, 0.015)`; hover state turns row background to `#1F2937` with transition time 120ms.
- Numerical cells (Stock, MSRP, Margin, SKU) must right-align and use `label-code-md`.

### Input Fields & Select Controls
- Background `#0B0F19`, border `1px solid #374151`, text `#F9FAFB`.
- Focus state: border `1px solid #00F0FF`, outline `none`, box-shadow `0 0 0 1px #00F0FF`.
- Prefix/Suffix tags (e.g., "$", "MHz", "GB") rendered in `JetBrains Mono` `#6B7280`.

### Form Controls (Checkboxes & Radios)
- Sharp rectangular checkboxes (`rounded: 2px`), size `16px x 16px`, border `1px solid #4B5563`.
- Checked state: background `#00F0FF`, border `#00F0FF`, inner icon color `#0B0F19`.
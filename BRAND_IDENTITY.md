# Monolith — Brand Identity Guide

Canonical brand, visual system, copywriting, and UI standards shared across the **Monolith** showcase site (`monolith.simeone.cc`) and the self-hosted **Monolith** web application (`monolith-finance`).

---

## 1. Brand Essence & Tone of Voice

- **Product Positioning:** Local-first personal finance dashboard and AES-256-GCM encrypted document vault.
- **Core Promise:** Track your net worth, cash flow, and documents privately on your own hardware.
- **Voice:** Calm, architectural, concrete, and plain-spoken. Describe what happens and where data lives—avoid hype, buzzwords, invented metrics, or raw Unix octal permissions (`0o600`) in user-facing copy.
  - **Preferred permission wording:** *"owner-only read/write permissions (chmod 600)"* and *"deleted immediately after extraction"*.

---

## 2. Logo & Mark System

### Primary Mark (`MonolithMark`)
- **Geometry:** Three stepped vertical architectural slabs (`viewBox="0 0 32 32"`):
  1. Left shorter slab (`fill-foreground`, 75% opacity)
  2. Tall central chamfered monolith slab (`fill-foreground`) topped with a diagonal emerald bevel (`var(--accent-emerald)`)
  3. Right medium slab (`fill-foreground`, 85% opacity)
- **Wordmark Pairing:** `Monolith` set in `Geist` SemiBold (`600`), tight tracking (`tracking-tight`), placed `10px` (`gap-2.5`) to the right of the mark.
- **Favicon (`icon.svg`):** The three-pillar mark centered inside a `#090a0d` rounded-square badge (`rx="7"`) so it remains legible on both dark and light browser tabs.
- **Minimum Size:** Never render `MonolithMark` smaller than `20px × 20px` in UI chrome or `32px × 32px` with clear padding on social/open-graph assets.

---

## 3. Color System

Monolith uses neutral obsidian/warm-paper foundations paired with a single primary emerald signal. **Never** use violet, lavender, or purple-to-blue gradients.

### Dark Mode (Default — Architectural Obsidian)

| Role | Token | Hex / Value | Usage |
| --- | --- | --- | --- |
| Void Canvas | `--background` | `#06070a` | Page background (`oklch(0.125 0.004 260)` in dense app tables if needed, `#06070a` on hero/marketing) |
| Primary Surface | `--card` | `#0c0e14` | Workspace frames, cards, code blocks |
| Elevated Surface | `--secondary` / `--muted` | `#12151e` | Active nav pills, table headers, subtle containers |
| Primary Ink | `--foreground` | `#f4f5f7` | Headings, active labels, monetary figures |
| Muted Ink | `--muted-foreground` | `#949aa6` | Supporting copy, timestamps, secondary metadata |
| Primary Signal | `--accent-emerald` | `#10b981` | Primary CTAs, active status, savings/inflow accents, logo bevel |
| Signal Text | `--accent-emerald-text` | `#34d399` | Legible emerald text/numbers on dark surfaces |
| Hairline Border | `--border` | `rgba(255, 255, 255, 0.085)` | Structural 1px dividers and card strokes |
| Glass Header | `--surface-glass` | `rgba(6, 7, 10, 0.76)` | Translucent sticky navigation bar (`blur(18px) saturate(160%)`) |

### Light Mode (Warm Paper)

| Role | Token | Hex / Value | Usage |
| --- | --- | --- | --- |
| Paper Canvas | `--background` | `#fafaf8` | Page background |
| Primary Surface | `--card` | `#ffffff` | Workspace frames and elevated cards |
| Secondary Surface | `--secondary` / `--muted` | `#f2f2ee` | Active nav pills, input wells |
| Primary Ink | `--foreground` | `#0b0d12` | Headings, primary text |
| Muted Ink | `--muted-foreground` | `#555a66` | Supporting copy |
| Primary Signal | `--accent-emerald` | `#059669` | Primary CTAs and emerald bevel |
| Signal Text | `--accent-emerald-text` | `#047857` | High-contrast emerald text on paper |
| Hairline Border | `--border` | `#e4e5e9` | 1px dividers |
| Glass Header | `--surface-glass` | `rgba(250, 250, 248, 0.94)` | Sticky navigation bar with high legibility over scrolled text |

### Supporting Data Accents
- **Sky (`#38bdf8` dark / `#0284c7` light):** Cushion Fund / secondary flow category.
- **Amber (`#fbbf24` dark / `#92400e` light):** Pre-redaction PII highlights and warnings.
- **Destructive (`#e05d52` dark / `#c83e32` light):** Errors and destructive confirmations only.

---

## 4. Typography & Numeric Discipline

- **Primary Sans:** `Geist` (`--font-geist-sans`) for display headlines, UI labels, and prose.
  - Display headlines: `font-semibold` (`600`), tight negative tracking (`-0.03em` to `-0.04em`), tight leading (`1.01`–`1.06`). Never italicize a single word inside a roman heading.
  - Body text: `16px` (`1rem`) minimum on marketing copy, `14px` (`0.875rem`) in dense app tables, `leading-relaxed` (`1.6`).
- **Monospace:** `Geist Mono` (`--font-geist-mono`) strictly for terminal commands, environment keys, SHA-256 hashes, code snippets, and monetary amounts. Never use monospace for tracked all-caps eyebrow labels.
- **Numeric Figures:** Every balance, percentage, FX rate, and transaction amount must carry `tabular-nums` (`font-variant-numeric: tabular-nums`) and store/compute values in exact integer minor units (`cents` / `øre` / `pence`).

---

## 5. Surfaces, Motion & Link Conventions

- **Motion Curves:**
  - Interactive toggles/segmented controls: critically damped spring (`type: "spring", duration: 0.35, bounce: 0`).
  - Micro-interactions (hover/press): `cubic-bezier(0.23, 1, 0.32, 1)` over `150ms–180ms`, animating `transform` and `opacity` only. Never use `transition: all`.
- **Accessibility:**
  - Wrap root app in `<MotionConfig reducedMotion="user">` and provide CSS `@media (prefers-reduced-motion: reduce)` and `@media (prefers-reduced-transparency: reduce)` fallbacks.
  - Instant `:focus-visible` outline (`2px solid var(--accent-emerald)`, `offset: 2px`).
  - Minimum `44px × 44px` touch targets on mobile icon buttons and drawer links.
- **External Links:** Every link or button that opens a new tab outside `monolith.simeone.cc` (e.g., GitHub repository, `README.md`, `SECURITY.md`, MIT License) must display a trailing `ArrowUpRightIcon` (`lucide-react`). Internal anchors and same-domain routes never take an arrow.

---

## 6. Website Compliance Checklist (`monolith.simeone.cc`)

- [x] Uses three-pillar chamfered `MonolithMark` across header, hero, footer, `icon.svg`, and `opengraph-image.tsx`.
- [x] Deep obsidian (`#06070a`) dark mode and warm paper (`#fafaf8`) light mode tokens in `globals.css`.
- [x] `Geist` + `Geist Mono` with `tabular-nums` on all numeric demos (`HeroOverviewDemo`, `MoneyFlowDemo`, `LedgerOpenBankingSection`).
- [x] Zero tracked all-caps eyebrows, zero middle-dot meta strings, zero purple gradients, and zero `0o600` octal strings.
- [x] `ArrowUpRightIcon` applied on every `target="_blank"` external link/button.

---

## 7. Alignment Changes Needed in the Main App (`finance-dashboard`)

To unify the self-hosted app in `/Users/sime/Documents/Projects/finance-dashboard` with this Brand Identity Guide:

1. **Replace placeholder `M` square icon with `MonolithMark`:**
   - `src/components/AppShell.tsx` (lines 209–211): Replace `<div className="h-8 w-8 rounded-lg bg-foreground text-background ...">M</div>` in the desktop sidebar (and mobile drawer logo lockup if present) with the shared three-pillar chamfered `MonolithMark` SVG.
   - `src/app/login/page.tsx` (lines 149–151, and mobile header around line 204): Replace the plain `M` box with `MonolithMark`.
2. **Update Favicon (`src/app/favicon.ico` → `src/app/icon.svg`):**
   - Replace the default Next.js `src/app/favicon.ico` with the `#090a0d`-backed `icon.svg` so browser tabs match `monolith.simeone.cc`.
3. **Remove Legacy All-Caps Eyebrow & Old Brand Key:**
   - `src/app/login/page.tsx` (lines 153–161): Remove the tracked uppercase eyebrow (`ZERO-CLOUD PERSONAL LEDGER`) and `LOCAL VAULT` pill to match the calmer, non-eyebrow typography rule.
   - `src/app/layout.tsx` (line 23): Remove the old `localStorage.getItem("nordicledger_theme")` fallback once users have migrated, keeping `monolith_theme` clean.
4. **Align Repository Banners (`docs/banner-dark.svg` & `docs/banner-light.svg`):**
   - Replace the old `M`-in-rounded-square emblem in both SVGs with the new three-pillar chamfered `MonolithMark`, and remove the tracked all-caps eyebrow (`ZERO-CLOUD PERSONAL LEDGER`) and middle-dot `OPEN SOURCE · MIT` string so GitHub matches the website and app.
5. **Align Core Color Tokens (`src/app/globals.css`):**
   - Add `--accent-emerald` (`#10b981` dark / `#059669` light) and `--accent-emerald-text` semantic tokens to `finance-dashboard/src/app/globals.css` instead of scattering raw Tailwind `emerald-500` / `emerald-600` utilities across `AppShell.tsx` and `login/page.tsx`.

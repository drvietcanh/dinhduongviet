<!-- Generated context mirrored from .21st/design.json. Edit decisions in design.json first. -->
# Project Design Context

## Project

- Name: Dinh dưỡng Việt
- Product type: Vietnamese nutrition knowledge and self-management reference
- Stack: Astro
- Color mode: light and dark
- Density: comfortable

## Visual direction

- Clinical editorial: calm, content-first, and non-diagnostic.
- Flat token-driven surfaces (`--bg`, `--bg-soft`, `--card`, `--line`) with restrained borders, no colored top borders on cards, and 3px left-rule semantic callouts on flat tinted backgrounds.
- Self-hosted `Inter` and `Noto Sans` with full Vietnamese diacritic support.
- 4px/8px spacing rhythm, `--radius-sm` (12px), `--radius-md` (16px), `--radius-lg` (20px), `--radius-pill` (999px).
- Functional 180–250ms transitions with `prefers-reduced-motion: reduce` support.

## AA Color Palette & Tokens

### Light (`:root`)
- `--brand`: `#047857` (5.5:1 on `#ffffff`, WCAG AA)
- `--brand-dark`, `--brand-strong`, `--brand-hover`: `#065f46`
- `--on-brand`: `#ffffff`
- `--ink`: `#1e293b`, `--ink-secondary`: `#475569`, `--ink-tertiary`: `#64748b` (4.7:1 on `#ffffff`)
- `meta[name="theme-color"]` & `manifest.json` `theme_color`: `#047857`

### Dark (`[data-theme="dark"]`)
- `--brand`: `#34d399`
- `--brand-dark`, `--brand-strong`, `--brand-hover`: `#10b981`
- `--on-brand`: `#052e1f` (high-contrast dark text on `#34d399` solid brand buttons)
- `--ink`: `#f8fafc`, `--ink-secondary`: `#94a3b8`, `--ink-tertiary`: `#94a3b8`
- `meta[name="theme-color"]`: `#0f172a`

### Focus Ring
- `outline: 3px solid color-mix(in srgb, var(--brand) 38%, transparent); outline-offset: 3px;`

## Typography & Layout Scale

- Font floor: **13px (`0.8125rem`)** minimum for all readable text, badges, and metadata.
- `--text-xs`: `0.8125rem` (13px)
- `--text-sm`: `0.875rem` (14px)
- `--text-base`: `1rem` (16px)
- `--text-article`: `1.0625rem` (17px)
- `h1` scale: `40px` desktop / `30px` mobile (`landing`); `32px` desktop / `26px` mobile (`detail` / `tool`).
- Layout widths: `--container-max: 1200px`, `--reading-max: 720px`.

## UI Foundation Kit (`src/components/ui/*`)

- `Icon.astro`: Stroke SVG icon system (`currentColor`, `stroke-width="1.8"`, `aria-hidden="true"`), exporting `IconName` and `Props`.
- `Badge.astro`: Status and category pill/tag (`neutral`, `brand`, `info`, `warning`, `danger`), `>= 13px` font floor, AA contrast in light & dark.
- `Button.astro`: Action button or link (`primary`, `secondary`, `ghost`; `md` / `sm`), `>= 44px` touch target, `--on-brand` on primary.
- `Callout.astro`: Semantic notice (`info`, `warning`, `danger`, `tip`) with flat tinted surface and 3px left semantic border.
- `Breadcrumbs.astro`: Accessible `<nav aria-label="Breadcrumb"><ol>` with `>= 44px` mobile tap targets and `BreadcrumbList` JSON-LD.
- `PageHeader.astro`: Consistent page header (`landing`, `detail`, `tool`) with `meta`, `actions`, and `aside` named slots.
- `NavCard.astro`: Navigation card with `Icon`, `meta`, and `badge`.
- `ContentCard.astro`: Flat editorial content card with `>= 13px` text floor and no colored top border.
- `DataRow.astro`: Structured nutrition/data row with inline metrics and optional badge.

## Constraints

### Must
- Use `src/components/ui/*` primitives and semantic design tokens.
- Keep health guidance calm, explicit, and non-diagnostic.
- Maintain visible keyboard focus, `>= 13px` text floor, and `>= 44px` touch targets.
- Support 360px through large desktop without horizontal overflow.

### Avoid
- Decorative glassmorphism, colored top borders on cards, and excessive gradients.
- Emoji as primary structural icons.
- Dense walls of equal-priority cards.
- Third-party tracking badges in the footer.
- Medical claims inferred from a single locally stored measurement.

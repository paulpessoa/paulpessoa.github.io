**English** | [Português](design-system.pt-BR.md)

# Design system

All styling lives in `src/styles/global.css`: a handful of CSS custom properties, element defaults and small class-based components. There is no CSS framework or component library. The look is quiet and editorial: warm off-white or near-black backgrounds, one teal accent, system fonts, thin borders instead of heavy shadows.

## Color tokens

Each token is declared once with `light-dark(light, dark)` on `:root`. `color-scheme: light dark` follows the OS; `:root[data-theme="light"|"dark"]` forces one side.

| Token | Light | Dark | Usage |
|---|---|---|---|
| `--bg` | `#fbfaf8` | `#101215` | Page background, sticky header |
| `--band` | `#f1efea` | `#16191e` | Alternating full-width sections (`.band`): Work, Products, About |
| `--surface` | `#ffffff` | `#1c2027` | Cards, buttons, tags, screenshot frames, skip link |
| `--text` | `#181b20` | `#e9eaec` | Body text, headings, brand name |
| `--muted` | `#51585f` | `#a9b0b9` | Secondary text, nav links, labels, captions |
| `--line` | `#dedad2` | `#2d333c` | Borders, dividers, table rules |
| `--accent` | `#14566b` | `#7cc7dc` | Links, primary button, active language, focus ring, kickers, years, mentoring rule |
| `--on-accent` | `#ffffff` | `#0c1a20` | Text on `--accent` backgrounds |

Fixed colors outside the token set:

| Value | Where |
|---|---|
| `#12161c` (background), `#d6dde6` (text), `#8fd3e6` (caption), `#7f8b99` (prompt) | `.terminal` card that lists the MCP server tools (same in both themes) |
| `#14566b` + `#fff` | `public/favicon.svg` ("PP" monogram) |

## Typography

- **Font stack:** `"Segoe UI Variable Text", "Segoe UI", system-ui, -apple-system, Roboto, "Helvetica Neue", Arial, sans-serif`. No web fonts are loaded.
- **Monospace (terminal card):** `ui-monospace, "Cascadia Mono", Consolas, monospace`.
- **Body:** `1.0625rem` (17 px), line height `1.6`.
- **Headings:** line height `1.2`, letter spacing `-0.015em`, `text-wrap: balance`.

| Element / class | Size |
|---|---|
| `h1` | `clamp(2.1rem, 5vw, 3.4rem)` |
| `h2` | `clamp(1.5rem, 3vw, 2.1rem)` |
| `h3` | `1.3rem` |
| `h4` | `1.05rem` |
| `.role` | `clamp(1.2rem, 2.4vw, 1.5rem)`, weight 600 |
| `.value` | `1.15rem` (`1.05rem` on small screens), muted |
| `.small`, `.status`, `.period` | `0.9rem` |
| `dt` labels | `0.8rem`, weight 700, uppercase, `0.06em` tracking |
| `.tags li` | `0.8rem` |

Numbers in dates use `font-variant-numeric: tabular-nums`.

## Spacing, radius and shadows

- **Container:** `.wrap` is `min(1100px, 100% - 2.5rem)` centered. Case study and archive pages narrow to `960px`.
- **Vertical rhythm:** sections use `4rem` block padding; the hero `3.5rem`; cases `2.25rem`.
- **Gaps:** mostly `1.5rem` in grids, `0.75rem` between buttons, `0.4rem` between tags.
- **Radius:** `--radius: 10px` (buttons, screenshot frames, facts grid); `14px` cards and event boxes; `16px` portrait; `8px` photos; `24px` phone frame; `999px` pills (language switch, theme button, tags).
- **Shadows:** none. Depth comes from `--surface` against `--bg`/`--band` and 1 px `--line` borders.

## Breakpoints

All breakpoints are `max-width` media queries in `global.css`:

| Breakpoint | What changes |
|---|---|
| `859px` | Section nav hidden; case studies stack into one column |
| `799px` | Hero becomes one column; portrait shrinks to a 96 px circle above the text; proof points stack |
| `759px` | Events and the "How I work" columns stack; archive table turns into stacked cards using `data-label` |
| `699px` | Timeline period moves above the role; facts grid and mixed gallery become one column |

Grids such as `.cards`, `.mentoring` and `.principles` use `auto-fill`/`auto-fit` with `minmax(min(100%, N), 1fr)` and need no breakpoint.

## Dark mode

- Default: follows `prefers-color-scheme` through `color-scheme: light dark`.
- Override: the header button toggles `data-theme` on `<html>` and stores `light` or `dark` in `localStorage` under `theme`.
- No flash: an inline script in `<head>` applies the stored value before the body renders.
- `<meta name="color-scheme" content="light dark">` lets the browser style form controls and scrollbars.

## Iconography

- **Favicon:** SVG monogram "PP", white on `#14566b`, rounded square.
- **Theme toggle:** a single inline SVG, a circle with the right half filled (`currentColor`).
- **Arrows:** the text character `←` for "Back" links.
- No icon library.

## Core components

| Component | Class(es) | Variants / notes |
|---|---|---|
| Header | `.top`, `.brand`, `.sections`, `.tools` | Sticky, section anchors hidden under 860 px |
| Language switch | `.langs` | Pill group; active language uses `--accent` background and `aria-current` |
| Theme button | `.theme` | 36 px round button, hidden until JS runs |
| Button | `.btn` | Default (surface + border, accent border on hover) and `.primary` (accent fill) |
| Text link | `.textlink` | Weight 600 |
| Hero | `.hero`, `.role`, `.years`, `.value`, `.portrait` | Two columns with 300 px portrait; one column under 800 px |
| Proof points | `.proofs` | Three columns separated by vertical rules, stacked on mobile |
| Availability | `.availability` | Inline `dt`/`dd` pairs |
| Screenshot | `.shot` (`Shot.astro`) | Default frame and `.phone` (260 px, 24 px radius, 6 px border) |
| Case teaser | `.case`, `.case-media`, `.kicker`, `.status` | Image and text alternate sides on even items |
| Tags | `.tags` | Pills with muted text |
| Timeline | `.timeline`, `.period`, `.org`, `.points` | Period column `11rem` on desktop |
| Product card | `.cards`, `.card`, `.card-body`, `.card-links` | With screenshot, or with the `.terminal` panel when there is no screenshot |
| Event box | `.events`, `.event` | Optional photo (`Photo.astro`) and a `dl` of problem, built, role, result |
| Mentoring list | `.mentoring` | Accent top rule per item |
| Principles | `.principles` | Surface cards |
| Facts grid | `.facts` | Two-column grid with 1 px gaps on `--line` |
| Gallery | `.gallery`, `.gallery.mixed` | Mixed layout pairs a desktop shot with a phone shot |
| Archive table | `.archive`, `.date` | Becomes cards under 760 px |
| Skip link | `.skip` | Off-screen until focused |
| Screen-reader text | `.sr` | Visually hidden |
| Footer | `.foot` | Contact heading, LinkedIn and GitHub buttons, note |

`global.css` also contains `.node`, `.link`, `.down` and an empty `@container` rule that no page uses today.

## Accessibility notes

- **Contrast (computed from the tokens):** `--text` on `--bg` 16.6:1 light / 15.6:1 dark; `--muted` on `--bg` 6.9:1 / 8.6:1, and on `--band` 6.3:1 / 8.0:1; `--accent` on `--bg` 7.8:1 / 9.9:1; `--on-accent` on `--accent` 8.2:1 / 9.3:1. All pass WCAG AA, most pass AAA.
- **Focus:** `:focus-visible` draws a 3 px `--accent` outline with 3 px offset.
- **Skip link** to `#content`, and `scroll-padding-top: 5rem` so anchors are not hidden under the sticky header.
- **Language:** `<html lang>` is `en`, `pt-BR` or `es`; each language link carries `lang` and `hreflang`; the 404 page wraps each language block in its own `lang`.
- **Links:** repeated "Code", "Open" and "Read the case study" links get a visually hidden suffix with the product name. The image link in each case teaser duplicates the button, so it is `aria-hidden` with `tabindex="-1"`.
- **Images:** alt text comes from the dictionaries in every language; the terminal card is `role="img"` with an `aria-label`.
- **Tables:** `th scope="col"` and `scope="row"`; on mobile the header row is visually hidden and each cell shows its label via `data-label`.
- **Motion:** no animations or transitions.
- **Gap:** the theme button has an `aria-label` but does not expose its state (for example with `aria-pressed`).

## Voice and tone

From the dictionaries: first person, plain and factual, short sentences, no superlatives. Claims carry a source or a date ("Quality, 12/2026: 3,832 tests in 499 suites passing on a local run"), and one of the stated principles is "Measure, then claim". The English copy uses British spelling ("internationalisation", "programme", "organisations"). The footer says it outright: "Static site built with Astro. No tracking."

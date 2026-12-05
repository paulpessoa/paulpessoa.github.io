**English** | [Português](architecture.pt-BR.md)

# Architecture

The portfolio is a static site. Astro renders every page to HTML at build time; GitHub Pages serves the files. There is no backend, database, authentication or analytics. The only JavaScript sent to the browser is two small inline scripts for the theme.

## System context

```mermaid
flowchart TD
  subgraph Repo["Repository"]
    Data["src/data/site.ts (links, ids, stacks, dates)"]
    Dicts["src/i18n/en.ts, pt.ts, es.ts (all text)"]
    Types["src/i18n/types.ts (Dict interface)"]
    Pages["src/pages: [...lang]/index, archive, work/[slug], 404"]
    Layout["src/layouts/Base.astro"]
    Comps["src/components: Shot, Photo"]
    Assets["src/assets: portrait, shots, events"]
    CSS["src/styles/global.css"]
  end

  subgraph CI["GitHub Actions (deploy.yml)"]
    Check["astro check"]
    Build["astro build + sharp image processing"]
    Deploy["actions/deploy-pages"]
  end

  Host["GitHub Pages: paulpessoa.github.io"]
  Browser["Visitor browser"]
  LS[("localStorage: theme")]
  Ext["External links: product sites, Chrome Web Store, LinkedIn, GitHub"]

  Types --> Dicts
  Data --> Pages
  Dicts --> Pages
  Layout --> Pages
  Comps --> Pages
  Assets --> Comps
  CSS --> Layout
  Pages --> Check --> Build --> Deploy --> Host --> Browser
  Browser --> LS
  Browser --> Ext
```

### Routing

`astro.config.mjs` sets `defaultLocale: 'en'`, `locales: ['en', 'pt', 'es']` and `prefixDefaultLocale: false`. Pages live under a rest parameter, `src/pages/[...lang]/`. `staticLangs()` in `src/i18n/index.ts` returns `lang: undefined` for English (so it is served at the root) and `pt` / `es` for the others. `path(lang, sub)` builds every internal URL with a trailing slash, matching `trailingSlash: 'always'`.

| Page | English | Portuguese | Spanish |
|---|---|---|---|
| Home | `/` | `/pt/` | `/es/` |
| Archive | `/archive/` | `/pt/archive/` | `/es/archive/` |
| Case study | `/work/menvo/`, `/work/tanatv/` | `/pt/work/...` | `/es/work/...` |
| Not found | `/404.html` (all languages on one page) | | |

## Main user flows

### 1. Recruiter scans the home page

```mermaid
flowchart TD
  A["Opens paulpessoa.github.io"] --> B["Hero: role, years, value, proof points, location and languages"]
  B --> C{"What next?"}
  C -->|"See selected work"| D["Work section: MENVO and TanaTV"]
  D --> E["Read the case study page"]
  E --> F["Open the live product"]
  C -->|"Scroll"| G["Experience timeline"]
  G --> H["Products: code and live links"]
  H --> I["Hackathons and mentoring"]
  I --> J["How I work: principles, stack, education"]
  C -->|"Contact"| K["LinkedIn or GitHub buttons in hero or footer"]
  J --> K
```

### 2. Switch language

```mermaid
flowchart TD
  A["Visitor on /work/menvo/"] --> B["Clicks PT in the language pill"]
  B --> C["Link built with path('pt', 'work/menvo')"]
  C --> D["Page pt/work/menvo: same page, Portuguese dictionary"]
  D --> E["html lang is pt-BR, hreflang alternates point to the other two"]
```

On the 404 page the switch links to each language's home instead, because there is no equivalent page.

### 3. Browse the archive

```mermaid
flowchart TD
  A["Community section"] --> B["Full archive of events and programmes"]
  B --> C["Archive page: table built from archive ids and dates in site.ts"]
  C --> D{"Screen width"}
  D -->|"760px or more"| E["Five-column table"]
  D -->|"759px or less"| F["Each row becomes a card, labels from data-label"]
  C --> G["Back to home, community anchor"]
```

## Build and deploy sequence

```mermaid
sequenceDiagram
  actor Dev as Paul
  participant GH as GitHub (main)
  participant GA as GitHub Actions
  participant WA as withastro/action
  participant AC as astro check
  participant AB as astro build
  participant GP as GitHub Pages

  Dev->>GH: git push (or workflow_dispatch)
  GH->>GA: run deploy.yml (pages: write, id-token: write)
  GA->>WA: build job, Node 24
  WA->>WA: install dependencies
  WA->>AC: npm run build
  AC->>AC: type-check pages and every Dict
  alt a dictionary is missing a key or a screenshot is missing
    AC-->>GA: build fails, nothing deployed
  else all good
    AC->>AB: astro build
    AB->>AB: getStaticPaths for en, pt, es
    AB->>AB: render HTML, optimise images to WebP
    AB-->>WA: dist/
    WA-->>GA: upload Pages artifact
    GA->>GP: deploy job: actions/deploy-pages
    GP-->>Dev: page_url in the github-pages environment
  end
```

A missing screenshot fails during rendering: `Shot.astro` throws `Missing screenshot: src/assets/shots/<name>.png`.

## Theme state

```mermaid
stateDiagram-v2
  [*] --> System: no saved theme
  [*] --> Light: localStorage theme is light
  [*] --> Dark: localStorage theme is dark
  System --> Dark: toggle while OS prefers light
  System --> Light: toggle while OS prefers dark
  Light --> Dark: toggle
  Dark --> Light: toggle
```

An inline script in `<head>` applies the saved theme as `data-theme` on `<html>` before first paint. Without a saved value the CSS `color-scheme: light dark` and `light-dark()` follow the operating system. The toggle button is rendered with `hidden` and only shown by the second inline script, so visitors without JavaScript don't see a button that does nothing.

## Content model

Text and facts are split on purpose: `src/data/site.ts` holds what does not change with the language (ids, URLs, stacks, dates), and each dictionary holds what does. The `Dict` interface in `src/i18n/types.ts` uses `Record<Id, ...>` for every collection, so each language must provide an entry for every id.

```mermaid
erDiagram
  DICT ||--|{ CASE_TEXT : "cases (Record by CaseId)"
  DICT ||--|{ PRODUCT_TEXT : "products.items (Record by ProductId)"
  DICT ||--|{ HACKATHON_TEXT : "community.hackathons"
  DICT ||--|{ MENTORING_TEXT : "community.mentoring"
  DICT ||--|{ ARCHIVE_ROW : "archive.rows (Record by ArchiveId)"
  DICT ||--|{ PROGRAM_TEXT : "archive.programs"
  CASE_META ||--|| CASE_TEXT : "same id"
  PRODUCT_META ||--|| PRODUCT_TEXT : "same id"
  ARCHIVE_ENTRY ||--|| ARCHIVE_ROW : "same id"

  DICT {
    string lang "en, pt or es"
  }
  CASE_META {
    string id "menvo or tanatv"
    string live "optional URL"
    boolean privateCode
    string_array stack
  }
  CASE_TEXT {
    string title
    string kicker
    string summary
    string status
    object_array facts
    object_array sections
    string_array captions
  }
  PRODUCT_META {
    string id "e.g. estagionauta, elm327"
    string repo "optional"
    string live "optional"
    string shot "optional screenshot name"
    string_array stack
  }
  PRODUCT_TEXT {
    string name
    string line
    string status
    string alt
  }
  ARCHIVE_ENTRY {
    string id
    string date "e.g. 11/2026"
  }
  ARCHIVE_ROW {
    string event
    string role
    string project "optional"
    string result "optional"
  }
  HACKATHON_TEXT {
    string name
    string date
    string built
    string role
    string result
  }
  MENTORING_TEXT {
    string name
    string period
    string text
  }
  PROGRAM_TEXT {
    string period
    string program
    string role
  }
```

## Key technical decisions and trade-offs

- **Static Astro, no UI framework.** Pages are `.astro` templates rendered at build time. Visitors download HTML and one CSS file; the only client code is two inline theme scripts. The trade-off: any change needs a rebuild and deploy, which is fine for a portfolio.
- **Typed dictionaries instead of an i18n library or CMS.** `Dict` in `types.ts` is the contract, and `npm run build` runs `astro check` first, so a missing translation is a build error. Text changes require editing TypeScript, and the three files (about 200 lines each) must be kept in sync by hand.
- **Facts separate from text.** `site.ts` keeps URLs, stacks and dates in one place, so a link or date can't drift between languages. The cost is that one item is spread across two or more files.
- **English at the root, prefixes for the others.** Short URLs for the default audience (`prefixDefaultLocale: false`) through a `[...lang]` rest route. It needs the small `staticLangs()` helper to map English to `undefined`.
- **Fail loud for screenshots, stay quiet for photos.** `Shot.astro` throws when a PNG is missing, because a product card without its image is a bug. `Photo.astro` renders nothing, so event photos can be added later without touching code.
- **CSS `light-dark()` for theming.** Each token is declared once with both values, and `data-theme` overrides `color-scheme`. Older browsers without `light-dark()` support won't get the colors from these tokens.
- **Progressive enhancement for the theme toggle.** Hidden by default, revealed by script; theme read before paint to avoid a flash.
- **Static SEO in the layout.** Canonical, `hreflang` (including `x-default`), Open Graph and Twitter tags are generated per page in `Base.astro`. The per-language OG image paths (`/og-en.png`, etc.) are referenced but the files are not in `public/` yet.
- **GitHub Pages via the official Astro action.** No server, no secrets beyond the workflow's built-in Pages permissions.

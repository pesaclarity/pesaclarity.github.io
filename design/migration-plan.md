# Content migration plan

How the current 110 pages move to the new structure and direction A, in what order, and how each step is checked. Nothing here starts until the owner approves Phase 2 and the Phase 3 visual system.

## Ground rules

- **No URL breaks.** Every route in today's inventory still resolves after every wave. A test enforces it.
- **The site stays releasable after every wave.** Each wave is its own pull request into `main`, with `tool/check` passing. Nothing merges or deploys without the owner's approval.
- **Facts move, not prose.** Where a page repeats a product claim, the claim moves into `src/data/` and the page reads it.
- **Synced content isn't edited here.** `/docs/` and `/changes/` change only through their template; their text comes from the other repositories.
- **Synthetic data only.** New screens, demos and examples use made-up figures.

## Wave 0: fixes from the audit

Small, independent and safe. These can ship before the redesign, if the owner wants.

| Fix                                                                                   | Pages                             | Check                                   |
| ------------------------------------------------------------------------------------- | --------------------------------- | --------------------------------------- |
| Add Privacy to the header and the mobile menu                                         | All                               | Nav test; one h1; no overflow at 360 px |
| Make scrollable code blocks keyboard-focusable                                        | /security/, docs                  | axe: scrollable-region-focusable passes |
| Give the repeated `#works-with` region a unique name                                  | /features/, /privacy/, /terms/    | axe: landmark-unique passes             |
| Remove the invalid role on `#demo-before`                                             | /                                 | axe: aria-allowed-role passes           |
| Align success and warning colours to `brand/tokens.json`; add danger tokens           | All                               | Contrast test, light and dark           |
| Say how shared spaces sync (files and QR codes)                                       | /features/                        | Copy review                             |
| Label v0.6.0 screens "In testing", or build screenshots from the Play tag             | /screens/, /features/             | Screenshot source test                  |
| Replace the Code of Conduct contact placeholder (in `pesaclarity/.github`, then sync) | /docs/contribute/code-of-conduct/ | Synced hash matches                     |

## Wave 1: foundations

1. Tokens: add the page-level radius scale and danger tokens; remove `--radius-large`.
2. New components: `PageHead` with breadcrumbs, `RuledList`, `LeadFigure`, `StatusLabel`, `NextStep`, `SourceNote` (see [content-model.md](content-model.md)).
3. Header and footer: the new navigation, with the same labels on phones.
4. Data: add `platform`, `limits`, `since` and `evidence` to `product.ts`; add `data/network.ts`.
5. Content schema: add `author`, `reviewed`, `sources`, `topic` and `feature` to Learn, and `appVersion` to Help.
6. Tests: the route-inventory test; a test that no `live` feature has a `since` newer than the Play version; a test that every guide has `reviewed` and `sources`.

No page changes look yet, apart from the header and footer.

## Wave 2: the pages that carry the promise

| Page        | Action                                                                                                                                                                                                   |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`         | Rebuild in direction A: one-line description, the demo as the picture, question rows for audiences, "What leaves your phone" beside the main button. Remove the stacking cards and the three-column grid |
| `/privacy/` | Add the summary and the network table from `network.ts` above the policy. The policy text and URL don't change                                                                                           |
| `/install/` | Restyle; keep `#download`, `#xiaomi` and the hidden sideload subsection exactly as they work now                                                                                                         |

## Wave 3: what it does

| Page                      | Action                                                                                     |
| ------------------------- | ------------------------------------------------------------------------------------------ |
| `/features/`              | Becomes an overview by question that links to the five new pages. Old anchors keep working |
| `/features/personal/`     | New, from the Personal guide in `product.ts`                                               |
| `/features/retail/`       | New, from the product-sellers guide                                                        |
| `/features/services/`     | New, merging the service-businesses and consulting guides                                  |
| `/features/spaces/`       | New, from `otherSpaces`, with the limits said plainly                                      |
| `/features/intelligence/` | New: Ask, Insights, the Financial Health Index and the on-device models                    |
| `/screens/`               | Restyle the gallery; lazy-load below the fold; first load under 300 KB                     |

## Wave 4: help and learning

| Page                | Action                                                                                      |
| ------------------- | ------------------------------------------------------------------------------------------- |
| `/help/` (34 pages) | New article template; check each article against the Play build and set `appVersion`        |
| `/faq/`             | Restyle as a ruled question list; review every answer against the glossary                  |
| `/learn/` (4 pages) | New guide template with `SourceNote`; add authors, sources and review dates to the 3 guides |
| `/analyse/`         | Restyle the intro only; say that the app's own import reads M-Pesa statements only          |
| `/404.html`         | Rebuild with search and the five main links                                                 |
| Search              | Restyle the Pagefind results                                                                |

## Wave 5: the project

| Page             | Action                                                                       |
| ---------------- | ---------------------------------------------------------------------------- |
| `/open-source/`  | New: the stack in plain words, one row per repository                        |
| `/about/`        | New: mission, who runs the project, contact. Waits for decision 11 on naming |
| `/security/`     | Restyle; link each claim to its doc                                          |
| `/terms/`        | Restyle only                                                                 |
| `/impact/`       | Restyle; neutral goal labels instead of red and pink chips (decision 7)      |
| `/sponsor/`      | Restyle; keep "a gift unlocks nothing" at the top                            |
| `/contributors/` | Restyle                                                                      |
| `/docs/` (53)    | New article template only; text stays synced                                 |
| `/changes/` (6)  | New template; label becomes "Release notes"                                  |

## Wave 6: later, if approved

Courses (`/learn/courses/`) and calculators (`/tools/`), per decision 8. Each needs an author, sources and a review date before it is published.

## Checks for every wave

| Check                            | How                                                                       |
| -------------------------------- | ------------------------------------------------------------------------- |
| Build, format, types, unit tests | `tool/check`                                                              |
| Every old route still resolves   | Route-inventory test                                                      |
| No horizontal overflow           | Playwright at 360, 390, 768, 1024 and 1280 px                             |
| Accessibility                    | axe on every changed page, light and dark; keyboard pass; 200% text       |
| Reduced motion and no JavaScript | Existing tests, extended to new components                                |
| Performance                      | Throttled lab run (150 ms RTT, 1.6 Mbps, 4× CPU): LCP ≤ 2.5 s, CLS ≤ 0.1  |
| Claims                           | Every feature shown is in the Play build or carries its status            |
| Copy                             | [style-guide.md](style-guide.md) checklist and [glossary.md](glossary.md) |

Screen-reader passes with TalkBack and NVDA, and a run on a real low-end Android phone, happen before the final release, not per wave.

## What gets retired

| Retired                               | Replaced by                                  |
| ------------------------------------- | -------------------------------------------- |
| Stacking-card scroll effect           | Ruled lists                                  |
| `.eyebrow`                            | Breadcrumbs in `PageHead`                    |
| Pill section nav (`SectionNav` chips) | A plain row of text links on long pages only |
| `FeatureCard` grids                   | `RuledList`                                  |
| `StatusBadge` pills                   | `StatusLabel` in words                       |
| `ClosingBand` on every page           | `NextStep`, chosen per page                  |
| `--radius-large` (28 px)              | The agreed page-level scale                  |

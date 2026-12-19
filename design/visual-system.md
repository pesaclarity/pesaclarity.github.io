# Visual system: direction A, "Statement"

This is the website's design system for direction A. It extends the brand in `pesaclarity/docs` (BRAND.md, `brand/tokens.json`, `brand/ui-rules.md`); it doesn't replace it. The logo, wordmark, typefaces and Pesa Red are unchanged.

**Status: approved and built** (pesaclarity/pesaclarity.github.io#126). The tokens are in `src/styles/tokens.css` and the shared classes in `src/styles/global.css`; where this file and they differ, they're right.

## The idea

The site reads like a clear, well-set statement. Hierarchy comes from type, alignment, rules and white space, not from boxes. Every section opens with one plain answer, and its detail follows in ruled rows. Red is rare, so it means something.

**Three uses of red per page, at most:** the wordmark, the one main button, and one lead figure. Links and the current navigation item use the red accent as text, as the brand allows.

## What changes from today's site

| Today                                          | Direction A                                          |
| ---------------------------------------------- | ---------------------------------------------------- |
| A grey page with white rounded cards           | A white page; sections separated by space and rules  |
| Pills for navigation, status, filters, buttons | Text links, status in words, square-cornered buttons |
| Three-column icon grids                        | Ruled lists and two-column splits that end together  |
| Uppercase eyebrows over headings               | Breadcrumbs                                          |
| Stacking-card scroll animation                 | No scroll-driven motion                              |
| Hero type up to 80 px                          | Display type up to 56 px                             |
| Content up to 1440 px wide                     | Content up to 1240 px wide                           |

## Colour

### Brand and neutrals (from `brand/tokens.json`)

| Token                 | Light     | Dark      | Use on the site                                                  |
| --------------------- | --------- | --------- | ---------------------------------------------------------------- |
| `--color-brand`       | `#C8102E` | `#C8102E` | Fills only: the main button and the lead figure's underline      |
| `--color-on-brand`    | `#FFFFFF` | `#FFFFFF` | Text on a red fill (5.88:1)                                      |
| `--color-brand-link`  | `#C8102E` | `#FF4D6A` | Links, the current navigation item, the lead figure, focus rings |
| `--color-page`        | `#FFFFFF` | `#121212` | The page                                                         |
| `--color-band`        | `#F5F5F5` | `#1C1C1C` | Full-width bands: the closing band, code, the footer             |
| `--color-subtle`      | `#EBEBEB` | `#262626` | Hover fills, the chosen item in a menu                           |
| `--color-floating`    | `#FFFFFF` | `#262626` | The mobile menu and the search dialog                            |
| `--color-rule`        | `#E5E5E5` | `#2E2E2E` | Rules between rows                                               |
| `--color-rule-strong` | `#171717` | `#E0E0E0` | The rule that opens a list or table                              |
| `--color-text`        | `#171717` | `#E0E0E0` | Body and headings (17.93:1 light, 14.19:1 dark)                  |
| `--color-text-muted`  | `#525252` | `#A3A3A3` | Captions, metadata, secondary lines (7.81:1 light, 7.43:1 dark)  |
| `--color-control`     | `#737373` | `#8A8A8A` | Input and checkbox edges (4.74:1 light, 5.43:1 dark)             |

`--color-page` changes from today's `#F5F5F5` to white. tokens.json describes `#F5F5F5` as the ground "so white cards stand off it"; direction A has no cards, so white is the ground and `#F5F5F5` marks full-width bands. Both values come from the brand.

### Semantic colours

Financial states have their own tokens, separate from the brand. The site's current success and warning values are replaced by the brand's (decision 2).

| Token                    | Light     | Dark      | Use                                                     |
| ------------------------ | --------- | --------- | ------------------------------------------------------- |
| `--color-success`        | `#059669` | `#34D399` | Icons and marks only (3.77:1 on white, so not for text) |
| `--color-success-text`   | `#047857` | `#6EE7B7` | Money in, "On Google Play", good news (5.48:1, 12.29:1) |
| `--color-warning`        | `#B45309` | `#FBBF24` | Something to check, overdue (5.02:1, 11.22:1)           |
| `--color-warning-strong` | `#C2410C` | `#FB923C` | The worse of two warnings                               |
| `--color-danger`         | `#C8102E` | `#C8102E` | Destructive fills only, always with a label             |
| `--color-danger-text`    | `#C8102E` | `#FF4D6A` | Below zero, errors; always with a word or an icon       |

**Colour is never the only signal.** Every status carries a word ("In testing", "Android only"), every error an icon and a sentence, and every amount below zero a minus sign.

**Red never marks spending, a loss or a cost.** Money out is in the text colour. Red on an amount means below zero only, as in the app.

The SDG goal colours are retired (decision 7). Goals are named in words.

### High contrast

Under `prefers-contrast: more`, the site uses the app's high-contrast values:

| Token                | Light     | Dark      |
| -------------------- | --------- | --------- |
| `--color-text`       | `#0A0A0A` | `#F5F5F5` |
| `--color-text-muted` | `#404040` | `#CCCCCC` |
| `--color-rule`       | `#C4C4C4` | `#525252` |
| `--color-page`       | `#FFFFFF` | `#0A0A0A` |

Under `forced-colors: active`, every button and input keeps a 1 px border (transparent by default, so it shows in the system colours), and focus uses `Highlight`.

## Typography

Space Grotesk for headings and figures, Inter for everything else, both self-hosted as now. Figures always use tabular numerals (`font-variant-numeric: tabular-nums`).

| Role                  | Font          | Size (fluid)                                      | Weight | Line height | Tracking |
| --------------------- | ------------- | ------------------------------------------------- | ------ | ----------- | -------- |
| Display (Home h1)     | Space Grotesk | `clamp(2.25rem, 1.6rem + 2.6vw, 3.5rem)` 36→56    | 600    | 1.05        | −0.02em  |
| Page title (h1)       | Space Grotesk | `clamp(2rem, 1.6rem + 1.6vw, 2.75rem)` 32→44      | 600    | 1.1         | −0.02em  |
| Section (h2)          | Space Grotesk | `clamp(1.5rem, 1.3rem + 0.9vw, 2rem)` 24→32       | 600    | 1.15        | −0.015em |
| Sub-section (h3)      | Space Grotesk | `1.25rem` 20                                      | 600    | 1.25        | −0.01em  |
| Label (h4, row title) | Inter         | `1.0625rem` 17                                    | 600    | 1.4         | 0        |
| Lead                  | Inter         | `clamp(1.125rem, 1.05rem + 0.3vw, 1.25rem)` 18→20 | 400    | 1.5         | 0        |
| Body                  | Inter         | `1.0625rem` 17                                    | 400    | 1.6         | 0        |
| Small                 | Inter         | `0.9375rem` 15                                    | 400    | 1.5         | 0        |
| Caption               | Inter         | `0.8125rem` 13 (the minimum)                      | 400    | 1.45        | 0        |
| Lead figure           | Space Grotesk | `clamp(2.5rem, 2rem + 2vw, 3.5rem)` 40→56         | 600    | 1           | −0.02em  |
| Row figure            | Space Grotesk | `1.125rem` 18                                     | 500    | 1.4         | 0        |
| Code                  | System mono   | `0.9375rem` 15                                    | 400    | 1.55        | 0        |

- No uppercase text, no letter-spaced labels and no coloured words inside headings.
- Prose measure: at most 68 characters (`--width-prose: 42rem` at 17 px).
- A heading is one colour, the text colour.

## Space, layout and breakpoints

### Spacing scale

The current scale stays, with one step added.

| Token       | Value        | Typical use                             |
| ----------- | ------------ | --------------------------------------- |
| `--space-1` | 0.25rem (4)  | Icon to label                           |
| `--space-2` | 0.5rem (8)   | Within a row                            |
| `--space-3` | 0.75rem (12) | Row padding                             |
| `--space-4` | 1rem (16)    | Paragraph gap; minimum gutter           |
| `--space-5` | 1.5rem (24)  | Heading to body                         |
| `--space-6` | 2rem (32)    | Between groups                          |
| `--space-7` | 3rem (48)    | Between sub-sections                    |
| `--space-8` | 5rem (80)    | Between sections on desktop             |
| `--space-9` | 7.5rem (120) | New: before the closing band on desktop |

Section padding: `clamp(3rem, 2rem + 4vw, 5rem)` top and bottom.

### Grid and widths

| Token                | Value                    | Use                                        |
| -------------------- | ------------------------ | ------------------------------------------ |
| `--width-content`    | 77.5rem (1240)           | Most pages; down from 90rem                |
| `--width-prose`      | 42rem (672)              | Guides, help, docs and policy text         |
| `--width-wide-prose` | 52rem (832)              | Prose with a table or code                 |
| `--gutter`           | `clamp(1rem, 4vw, 3rem)` | Side padding; 16 px on the smallest phones |

A 12-column grid with a `--space-6` gap. Five compositions cover every page:

| Composition | Columns (desktop) | Used for                                            |
| ----------- | ----------------- | --------------------------------------------------- |
| Statement   | 7 + 5             | Home hero, feature pages: words left, picture right |
| Article     | 3 + 7 + 2         | Help, docs: section nav, prose, on-page links       |
| Reading     | centred 7         | Guides, policy, terms                               |
| Ledger      | 12                | Ruled lists and tables at full width                |
| Pair        | 6 + 6             | Two related lists, ending together                  |

There is no three-column card grid. Three items go in a ruled list.

### Breakpoints

Content decides, so the breakpoints are few.

| Name   | Min width    | What changes                                              |
| ------ | ------------ | --------------------------------------------------------- |
| Base   | 0            | One column; the menu button; tables stack                 |
| Medium | 48rem (768)  | Pair and Statement go two-column; tables show all columns |
| Wide   | 60rem (960)  | The full header navigation; Article shows its section nav |
| Large  | 80rem (1280) | Article shows on-page links                               |

Everything must work from 320 px with no horizontal scrolling, and at 200% text size.

## Borders, radii and elevation

- **Rules, not boxes.** A list or table opens with a 1 px `--color-rule-strong` rule; rows are split by 1 px `--color-rule` rules.
- **Radii:**

| Token              | Value | Use                                                          |
| ------------------ | ----- | ------------------------------------------------------------ |
| `--radius-none`    | 0     | Sections, lists, tables, notices, bands                      |
| `--radius-control` | 6px   | Buttons, inputs, the search field                            |
| `--radius-media`   | 12px  | Screenshot frames                                            |
| `--radius-card`    | 20px  | Kept for the drawn app phone in the demo only, as in the app |

`--radius-large` (28 px) and `--radius-pill` are retired on the site. The pill stays in the brand for the app, where ui-rules use it.

- **Elevation:** none on the page. The search dialog and mobile menu sit on `--color-floating`; in light they have one shadow, `0 8px 24px rgb(0 0 0 / 0.12)`, and in dark none, as the brand requires.

## Iconography

- Icons are functional only: menu, close, search, chevron (›), external link, download, check, warning, information, copy.
- One set: [Lucide](https://lucide.dev) (ISC licence), copied into the repo as inline SVG. No icon font, no CDN.
- 20 px, 1.5 px stroke, `currentColor`, always beside a word. An icon alone needs an accessible name.
- No icon-and-description grids and no decorative illustrations. The pictures are real app screens and the demo.

## Motion

- No scroll-driven motion, parallax, auto-play or entrance animations.
- Allowed: colour and underline changes (150 ms), the mobile menu and search dialog opening (200 ms, ease-out), and the demo, which moves only when the visitor presses a control.
- Under `prefers-reduced-motion: reduce`, every transition is off.

## Interaction states

| Element          | Rest                                 | Hover                   | Focus                     | Active / current                                          | Disabled                                      |
| ---------------- | ------------------------------------ | ----------------------- | ------------------------- | --------------------------------------------------------- | --------------------------------------------- |
| Text link        | Accent, 1 px underline, offset 0.2em | 2 px underline          | Focus ring                | Visited: unchanged                                        | n/a                                           |
| Navigation link  | Text colour, no underline            | Underline               | Focus ring                | Current: accent and 2 px underline, `aria-current="page"` | n/a                                           |
| Main button      | Red fill, white text                 | `#A50E26` fill (7.80:1) | Focus ring                | `#8A0C20` fill (9.75:1)                                   | `#EBEBEB` fill, `#737373` text, not clickable |
| Secondary button | 1 px text-colour border, no fill     | `--color-subtle` fill   | Focus ring                | `--color-subtle` fill                                     | As above                                      |
| Row link         | Whole row is the target, ends with › | Title underlined        | Focus ring around the row | n/a                                                       | n/a                                           |
| Input            | 1 px `--color-control` border        | Border in text colour   | Focus ring                | n/a                                                       | `--color-subtle` fill                         |

**Focus ring:** a 3 px outline in `--color-brand-link`, offset 2 px, on every focusable element, never removed. Shown with `:focus-visible`.

Touch targets are at least 44 × 44 px, including inline links in lists, which get padding rather than larger text.

## Financial data

- Amounts use Space Grotesk with tabular figures, and are never split, shrunk or cut. The only allowed break is between the currency code and the number.
- **KES 1,250** with a space; the code on the lead figure and in table headings, not on every row.
- **Money in:** "+" and `--color-success-text`. **Money out:** text colour, no sign. **Below zero:** a true minus (−), `--color-danger-text`, and a label such as "Below zero".
- In tables, amounts are right-aligned, and the column heading carries the currency.
- **The lead figure:** one per page, in `--color-brand-link`, with its label above and up to two caption lines below, like the app's red lead card set as type.
- **Sample figures** are marked once: "Sample figures."

### Charts

- Bars are HTML rows with a percentage width, not images, so they reflow and read aloud.
- Neutral by default: one series in the text colour, others in `--color-text-muted`. Red is never a spending series.
- Every value is labelled directly; there are no legends to decode.
- Every chart has the same data as a table, or the chart is the table.

## Dark mode

Supported, as the brand defines it: a soft dark with a `#121212` page, `#1C1C1C` bands and `#E0E0E0` text. Red stays a fill only, and red text uses `#FF4D6A`. No shadows. The theme follows the device unless the visitor picks Light or Dark, as now. Every component in the specimen is checked in both.

## Components

Each has a job. None exists only for uniformity.

| Component         | Job                                                                                       | Replaces               |
| ----------------- | ----------------------------------------------------------------------------------------- | ---------------------- |
| `Header`          | Wordmark, five links, search, Get the app; a menu button below 960 px                     | Header with six links  |
| `Breadcrumbs`     | Where you are, on every page below the top level                                          | Eyebrows               |
| `PageHead`        | Breadcrumbs, title, one-sentence lead, optional one action                                | PageHead with eyebrow  |
| `Section`         | Heading that states its point, optional lead, content; uses one of the five compositions  | Card sections          |
| `RuledList`       | Rows of title, one detail line, and a status, figure or ›                                 | FeatureCard grids      |
| `StatusLabel`     | A word with a small mark: On Google Play, In testing, Planned, Android only, Estimate     | StatusBadge pills      |
| `LeadFigure`      | The page's one figure, with label and caption                                             | Stat cards             |
| `Figure`          | An inline amount with the money in, out and below-zero rules                              | New                    |
| `Table`           | A ruled table; stacks label-and-value on phones                                           | Mixed table styles     |
| `BarRows`         | A chart as labelled rows                                                                  | New                    |
| `Screen`          | One real app screen with a caption and alt text                                           | Kept                   |
| `Demo`            | The home demo, controlled by the visitor                                                  | Kept, restyled         |
| `Notice`          | Information, good news or something to check: a left rule, an icon and a sentence         | Callout boxes          |
| `Accordion`       | `details` and `summary` in ruled rows, for FAQs and the hidden install section            | Mixed                  |
| `DownloadOptions` | Google Play first as the main button, other builds as ruled rows in the hidden subsection | Install cards          |
| `SectionLinks`    | A plain row of text links on long reference pages                                         | Pill SectionNav        |
| `ArticleLayout`   | Section nav, prose and on-page links for help and docs                                    | Article layout         |
| `SourceNote`      | Author, sources and review date for guides                                                | New                    |
| `Search`          | A header button that opens Pagefind in a dialog                                           | Restyled               |
| `NextStep`        | One chosen next action at the end of a page, on a band                                    | ClosingBand everywhere |
| `EmptyState`      | One muted line ("Releases show here.") and, for errors, what to do                        | New                    |
| `Footer`          | Four columns of links and the licence line, on a band                                     | Restyled               |

`CourseProgress` and calculator inputs are specified only if decision 8 approves courses and tools.

## Implementation notes

- All of this maps onto `src/styles/tokens.css` and `src/styles/global.css`. No framework change, no new runtime dependency.
- Tokens keep their current names where the meaning is the same, so the diff stays readable; `--color-background` becomes `--color-page` and `--color-surface` becomes `--color-band`, with the old names aliased for one release.
- The specimen's CSS is a reference, not production code.

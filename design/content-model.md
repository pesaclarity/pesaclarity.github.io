# Content model

**Status: a plan, built in part.** Some fields and components below, such as `since`, were never added. The schema in `src/content.config.ts` and the types in `src/data/*.ts` are the source of truth.

The site stays Astro and fully static on GitHub Pages. This file says which kinds of page exist, where their content lives, and which fields each one must have. It extends what is already in `src/content.config.ts` and `src/data/`; nothing is migrated to a new framework.

## Principles

- **Product facts live in one place.** Features, statuses, providers and limits stay in `src/data/product.ts`. Pages read from it instead of repeating claims in prose, so a release changes one file.
- **Every claim has a status and evidence.** A feature that isn't live on Google Play can't be shown without its status in words.
- **Education carries its author, sources and review date.** No guide is published without them.
- **Docs stay synced.** Developer docs are copied from each repository by `tool/sync-sources.mjs` and are never edited here.

## Page types

| Type          | Examples                                                              | Content lives in                             | Layout  |
| ------------- | --------------------------------------------------------------------- | -------------------------------------------- | ------- |
| Home          | `/`                                                                   | `src/pages/index.astro`, `data/product.ts`   | Base    |
| Feature page  | `/features/`, `/features/retail/`                                     | `data/product.ts`                            | Base    |
| Gallery       | `/screens/`                                                           | `data/site.ts` (screens)                     | Base    |
| Trust page    | `/privacy/`, `/security/`, `/terms/`                                  | `.astro` pages, plus `data/network.ts` (new) | Base    |
| Guide         | `/learn/<guide>/`                                                     | `content/learn/*.md`                         | Article |
| Help article  | `/help/<topic>/<article>/`                                            | `content/help/**/*.md`                       | Article |
| Question list | `/faq/`                                                               | `data/faq.ts`                                | Base    |
| Developer doc | `/docs/…`                                                             | `content/docs/**` (synced)                   | Article |
| Release notes | `/changes/…`                                                          | `data/changes/*.md` (synced)                 | Base    |
| Project page  | `/open-source/`, `/about/`, `/impact/`, `/sponsor/`, `/contributors/` | `.astro` pages and `data/*.ts`               | Base    |
| Tool          | `/analyse/`                                                           | `src/pages/analyse.astro`, `analyser/`       | Base    |
| Utility       | `/install/`, `/404.html`                                              | `.astro` pages                               | Base    |

## Fields

### Features (`data/product.ts`)

Each workflow already has `goal`, `how`, `where`, `status` and `screen`. Add:

| Field      | Type                                     | Why                                                                 |
| ---------- | ---------------------------------------- | ------------------------------------------------------------------- |
| `platform` | `"all" \| "android" \| "iphone-testing"` | Bluetooth printing and SMS reading are Android only                 |
| `limits`   | `string`, optional                       | Said plainly beside the feature, such as "Not verified against KRA" |
| `since`    | release tag, such as `"v0.5.26"`         | Lets a test fail if a feature is shown as live before its release   |
| `evidence` | path in `pesaclarity-app`                | So a reviewer can check the claim                                   |

`status` keeps its existing values: `live`, `testing`, `planned`. The label in words always shows: "On Google Play", "In testing" or "Planned". The words and what each means are written once, in `labels` in `src/data/product.ts`; StatusLabel and the list on /features/ read them from there.

### Network calls (`data/network.ts`, new)

One row per thing the app sends. It drives the table at the top of `/privacy/` and the matching rows on `/security/`.

| Field      | Example                                                       |
| ---------- | ------------------------------------------------------------- |
| `what`     | "Update check"                                                |
| `sends`    | "App version, build and platform. No account or id."          |
| `when`     | "At most once a day"                                          |
| `default`  | `"on" \| "off" \| "ask"`, with a note per build if it differs |
| `turnOff`  | "Profile › Privacy › Check for updates"                       |
| `evidence` | "lib/src/features/updates/…; ADR 0024"                        |

### Guides (`content/learn/*.md`)

Today: `title`, `description`, `order`, `updated`, `question`. Add:

| Field      | Type                          | Rule                                                            |
| ---------- | ----------------------------- | --------------------------------------------------------------- |
| `author`   | string                        | A real name or "The Pesa Clarity team". No invented credentials |
| `reviewed` | date                          | When the facts were last checked. Shown on the page             |
| `sources`  | list of `{ title, url }`      | Required for any fee, rate, rule or law                         |
| `topic`    | enum                          | `spending`, `saving`, `borrowing`, `business`, `groups`         |
| `feature`  | key in `product.ts`, optional | Links the guide to the app feature that helps                   |

A guide with figures uses made-up figures and says so once.

### Help articles (`content/help/**/*.md`)

Today: `title`, `description`, `order`, `updated`, `screen`, `screenCaption`. Add `appVersion` (the Play version the steps were checked against). A test warns when it is older than the Play version in `data/product.ts`.

### Later: courses and tools (decision 8)

Not built until approved. If approved:

- **Course:** `title`, `description`, `lessons` (ordered guide keys), `level`, `author`, `reviewed`. A course is a list of guides, so no lesson content is duplicated.
- **Tool:** `title`, `description`, `inputs`, `method` (the formula in words), `sources`, `reviewed`, `limits`. Every tool works without JavaScript by showing the method and a worked example, and runs entirely in the browser.

## Shared components (direction A)

Phase 3 will define their look. Their jobs are fixed now so content can be written against them.

| Component     | Job                                                                 | Replaces                    |
| ------------- | ------------------------------------------------------------------- | --------------------------- |
| `PageHead`    | Breadcrumbs, title, one-sentence lead                               | Eyebrow plus title          |
| `RuledList`   | Rows of label, detail and status, split by 1 px rules               | `FeatureCard` grids         |
| `LeadFigure`  | The one figure on a page, in Pesa Red, with its label               | Hero stat cards             |
| `StatusLabel` | "On Google Play", "In testing", "Planned", "Android only", in words | `StatusBadge` pills         |
| `Screen`      | One real app screen with a caption                                  | Kept                        |
| `Demo`        | The home demo                                                       | Kept                        |
| `NextStep`    | One chosen next step at the end of a page                           | `ClosingBand` on every page |
| `SourceNote`  | Author, sources and review date for guides                          | New                         |

Retired: the stacking-card effect, the `.eyebrow` style and the pill section nav (see [migration-plan.md](migration-plan.md)).

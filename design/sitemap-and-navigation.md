# Sitemap and navigation

**Status: built in pesaclarity/pesaclarity.github.io#126,** with the page counts and "new" marks as they were planned then. The header and footer in `src/components/` are the source of truth, and the refinement's navigation proposal is in [refinement-audit.md](refinement-audit.md), section 7.

## Rules

- **Never move a URL that the app or the Play listing uses.** These are `/`, `/install/` with its `#download` and `#xiaomi` anchors (`pesaclarity-app/lib/src/config/links.dart`), `/privacy/` and `/terms/`.
- **Add, don't move.** New pages sit beside the old ones. No existing URL stops working in the first release.
- **GitHub Pages has no server redirects.** Where a URL must change, Astro's `redirects` option writes a static page with a meta refresh and a canonical link. A test in `tests/dist.test.mjs` checks that every route in today's inventory still resolves.
- **The sitemap lists canonical URLs only.** Redirect pages are left out of it and out of search.

## Main navigation

Five items and one action, the same on every page and at every width.

| Label           | URL             | Current marker when the path starts with                 |
| --------------- | --------------- | -------------------------------------------------------- |
| What it does    | `/features/`    | `/features/`, `/screens/`                                |
| Privacy         | `/privacy/`     | `/privacy/`, `/security/`, `/terms/`                     |
| Learn           | `/learn/`       | `/learn/`, `/analyse/`                                   |
| Help            | `/help/`        | `/help/`, `/faq/`                                        |
| Open source     | `/open-source/` | `/open-source/`, `/docs/`, `/contributors/`, `/changes/` |
| **Get the app** | `/install/`     | Button, not a link; the one red element in the header    |

**On phones**, a Menu button opens the same five labels in the same order, followed by Get the app. There are no groups such as "Explore" or "More". Search sits in the header at every width.

**Why five:** today's header has six links that split help four ways (FAQ, Help, Learn, Docs) and leaves out Privacy. Privacy is the promise, so it gets a top-level place. Docs is for developers, so it moves under Open source.

## Footer

Four short columns, then the licence line.

| The app                                                               | Help                                                      | Project                                                        | Legal                           |
| --------------------------------------------------------------------- | --------------------------------------------------------- | -------------------------------------------------------------- | ------------------------------- |
| What it does, Screens, Statement analyser, Get the app, Release notes | Help, Common questions, Getting started, Report a problem | About, Impact, Support the project, Contributors, Docs, GitHub | Privacy policy, Security, Terms |

## Sitemap

`new` marks pages that don't exist yet. `later` marks pages that wait for a decision.

```
/                                   Home
/features/                          What it does: overview by question
  /features/personal/               new: personal money
  /features/retail/                 new: shops and kiosks
  /features/services/               new: freelancers and consultants
  /features/spaces/                 new: household, savings group, rental, farm, something else
  /features/intelligence/           new: Ask, Insights, Financial Health Index, on-device models
/screens/                           Full screen gallery
/privacy/                           What leaves your phone, then the policy (same URL)
/security/                          How it is protected
/terms/                             Terms
/learn/                             Guides
  /learn/<guide>/                   One guide (3 today)
  /learn/courses/…                  later (decision 8)
/tools/                             later (decision 8); the analyser would join it
/analyse/                           Statement analyser (stays at this URL)
/help/                              Help centre
  /help/<topic>/<article>/          34 articles today
/faq/                               Common questions (kept; linked from Help)
/open-source/                       new: the stack explained for non-developers
/docs/…                             Developer docs (53 pages, synced from each repo)
/contributors/                      People
/changes/…                          Release notes (label changes from "What's new")
/about/                             new: mission, who runs it, contact
/impact/                            Impact
/sponsor/                           Support the project
/install/                           Get the app (anchors kept)
/404.html                           Not found
```

## Redirects

None are needed in the first release, because no page moves. If later work merges pages, these are the planned moves, each needing approval first.

| From              | To                        | When                                        |
| ----------------- | ------------------------- | ------------------------------------------- |
| `/faq/`           | `/help/#common-questions` | Only if the FAQ is folded into Help         |
| `/screens/`       | `/features/#screens`      | Only if the gallery is folded into features |
| `/learn/<guide>/` | `/learn/courses/<…>/`     | Only if a guide becomes a lesson            |

## The brief's 27 screens

| #   | Screen                            | Page                       | Status   |
| --- | --------------------------------- | -------------------------- | -------- |
| 1   | Homepage                          | `/`                        | Redesign |
| 2   | Product overview                  | `/features/`               | Redesign |
| 3   | Personal finance                  | `/features/personal/`      | New      |
| 4   | Independent work and services     | `/features/services/`      | New      |
| 5   | Retail and small business         | `/features/retail/`        | New      |
| 6   | Other financial spaces            | `/features/spaces/`        | New      |
| 7   | Financial intelligence            | `/features/intelligence/`  | New      |
| 8   | Education landing                 | `/learn/`                  | Redesign |
| 9   | Course catalogue                  | `/learn/courses/`          | Later    |
| 10  | Individual course                 | `/learn/courses/<course>/` | Later    |
| 11  | Individual lesson                 | `/learn/<guide>/` now      | Redesign |
| 12  | Tools directory                   | `/tools/`                  | Later    |
| 13  | Individual calculator             | `/tools/<tool>/`           | Later    |
| 14  | Privacy and trust centre          | `/privacy/`                | Redesign |
| 15  | Security and architecture         | `/security/`               | Redesign |
| 16  | Open-source ecosystem             | `/open-source/`            | New      |
| 17  | Developer and contributor landing | `/docs/`, `/contributors/` | Redesign |
| 18  | Organisation and mission          | `/about/`                  | New      |
| 19  | Impact and sustainability         | `/impact/`                 | Redesign |
| 20  | Funding and sponsorship           | `/sponsor/`                | Redesign |
| 21  | Downloads                         | `/install/`                | Redesign |
| 22  | Help centre                       | `/help/`, `/faq/`          | Redesign |
| 23  | Documentation article             | `/docs/*`, `/help/*`       | Redesign |
| 24  | Release notes                     | `/changes/`                | Redesign |
| 25  | Contact                           | A section on `/about/`     | New      |
| 26  | Search results                    | Pagefind, in the header    | Restyle  |
| 27  | Error and not found               | `/404.html`                | Redesign |

Kept, though not in the brief's list: `/screens/`, `/faq/`, `/terms/`, `/analyse/` and `/contributors/`.

## Page-level navigation

- **Breadcrumbs** on every page below the top level ("What it does › For your shop"). They replace the uppercase eyebrows.
- **The sticky section bar** stays only on long reference pages (privacy, terms, security, install) and becomes a plain row of text links, not pills. It is removed from Features, Screens and FAQ, which become short enough not to need it.
- **Every page ends with one next step**, chosen for that page, not a generic closing band on every page.

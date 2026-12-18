# Website redesign

These documents plan the redesign of pesaclarity.github.io. They are not built into the site: Astro only reads `src/`, so nothing here appears on a page.

The Phase 1 audit is a separate report, outside this repository. Its findings are summarised where they matter in these files.

## Where things stand

| Phase                        | Status                                                                                                        |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 1. Discovery and audit       | Done, 17 Dec 2026                                                                                             |
| 2. Strategy and architecture | Approved, 18 Dec 2026                                                                                         |
| 3. Visual exploration        | Approved, 18 Dec 2026: direction A and [visual-system.md](visual-system.md)                                   |
| 4. Detailed screen design    | Batch 1 (9 pages) approved 18 Dec; batch 2 (18 pages) in [screens-batch-2.md](screens-batch-2.md), for review |
| 5. Build, test and release   | Not started. Nothing is merged or deployed without approval                                                   |

## The files

| File                                                         | What it settles                                          |
| ------------------------------------------------------------ | -------------------------------------------------------- |
| [positioning-and-audiences.md](positioning-and-audiences.md) | What we say Pesa Clarity is, who for, and their journeys |
| [sitemap-and-navigation.md](sitemap-and-navigation.md)       | Every page, the menus, URLs and redirects                |
| [content-model.md](content-model.md)                         | Page types, collections and the fields each one needs    |
| [style-guide.md](style-guide.md)                             | How the site writes                                      |
| [glossary.md](glossary.md)                                   | One name for every feature and money term                |
| [visual-system.md](visual-system.md)                         | Direction A: tokens, type, layout, states and components |
| [screens-batch-1.md](screens-batch-1.md)                     | Specs for the first nine page designs                    |
| [screens-batch-2.md](screens-batch-2.md)                     | Specs for the other 18 page designs                      |
| [migration-plan.md](migration-plan.md)                       | What happens to each existing page, in what order        |

## Decisions

Decision 1 was made by the owner. The rest are working assumptions taken from the audit's recommendations. Each is marked so it can be changed without rework.

| #   | Decision                                   | State                                                                                                   |
| --- | ------------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| 1   | Visual direction                           | **Decided:** A, "Statement"                                                                             |
| 2   | Brand colour drift                         | Assumed: align the site to `brand/tokens.json`, and add separate danger tokens                          |
| 3   | Language                                   | Assumed: Kenyan English with British spelling, and no Kiswahili pages while the app has no Kiswahili UI |
| 4   | Screenshots                                | **Resolved:** they are already built from the Play tag (`src/data/screens-source.json`, v0.5.26)        |
| 5   | Is v0.6.0 on Play?                         | **Open.** Only the owner can check the Play Console. Copy is written for 0.5.26                         |
| 6   | Statement analyser                         | Assumed: keep it, linked from the footer and Learn                                                      |
| 7   | SDG colours                                | Assumed: neutral goal labels instead of red and pink chips                                              |
| 8   | Courses and calculators                    | Assumed: not now. Learn stays guides; the content model leaves room for both                            |
| 9   | Navigation                                 | Assumed: as proposed in [sitemap-and-navigation.md](sitemap-and-navigation.md)                          |
| 10  | Contact                                    | Assumed: keep the current address                                                                       |
| 11  | Publisher and data protection officer name | **Open.** No copy changes until the owner decides                                                       |
| 12  | Stacking cards and eyebrows                | Assumed: retire both; they don't fit direction A                                                        |

## Sources of truth

- Brand, voice and UI rules: `pesaclarity/docs` (BRAND.md, `brand/tokens.json`, `brand/ui-rules.md`).
- Product claims: the app at the tag that is on Google Play (now `v0.5.26`), never `main`.
- Where these documents and the canonical sources disagree, the canonical sources win, and the gap is raised with the owner.

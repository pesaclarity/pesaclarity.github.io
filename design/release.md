# Release readiness

The redesign in direction A, ready for review on `claude/website-redesign-impl-1797579612`. Nothing is merged or deployed. Merging to `main` deploys it, so it waits for the owner's approval.

## What changes

Every page is rebuilt in direction A ([visual-system.md](visual-system.md)): ruled lists in place of cards, status in words, one chosen next step per page, and the same header, breadcrumbs and section links on every page. The copy is rewritten to [style-guide.md](style-guide.md) and checked against the app at the version on Google Play, **0.7.0** (17 December 2026).

- **New pages:** five "What it does" pages (`/features/personal/`, `/retail/`, `/services/`, `/spaces/`, `/intelligence/`), `/open-source/` and `/about/`.
- **Rebuilt:** Home, What it does, Screens, Get the app, Privacy, Security, FAQ, Help (topics and articles), Learn (index and guides), the analyser intro, Docs, Release notes, Impact, Support the project, Contributors, Terms and 404.
- **Facts corrected against 0.7.0.** The Play version, NCBA Bank (now read), the services tabs, invoice packs, tax estimates (off until turned on), giving in the app, and the move from Profile to Settings across help.
- **Learn guides** now say who wrote them, when and against which version they were checked, and where their figures come from.
- **Help articles** say which app version their steps were checked against, when that is known.
- **Release notes and app docs** were re-synced at v0.7.0.
- **Accessibility:** no axe violations on any page. That includes the home demo's tab panels, which had an error before.
- **Removed:** 1,284 lines of components and about 550 lines of CSS that nothing uses any more.

## Migration notes

- **URLs.** Every URL on `main` still exists, and seven are new. `src/pages/features.astro` became `src/pages/features/index.astro` at the same address. The old anchors on What it does still work: `#personal`, `#product-sellers`, `#service-businesses`, `#consulting`, `#other-spaces`, `#intelligence`, `#currencies`, `#shared` and `#control`. So do the ids on Screens that the home demo links to. The app's own links (`/`, `/install/#download`, `/install/#xiaomi`) were checked against v0.7.0. Only internal heading-label ids changed.
- **Components removed:** ClosingBand, ContactBox, FeatureCard, Phone, PlayBadge, PlayButton, Screen, ScreenGallery, SectionNav, StatusBadge, and `src/scripts/section-nav.ts`.
- **Components added:** LeadFigure, NextStep, Notice, Shot, SourceNote and StatusLabel.
- **Data.**
  - `src/data/features.ts` is new.
  - `src/data/product.ts` holds `playBuild` and `providers`.
  - These exports were removed from `site.ts`: `playBadge`, `whatsNew`, `playRelease`, `testRelease`, `mainApkSize`, `downloadSize`, `sharedSpaces`, `lookFeatures` and `currencies`.
  - These were removed from `product.ts`: `spaceGuides` and `otherSpaces`.
  - Two build-time fetches went with them.
- **Content schema.** Both new fields are optional or have defaults, so old files still build.
  - Help gains an optional `appVersion`.
  - Learn gains `author`, `appVersion`, `sources` and `sourceNote`.
- **CSS.** `.container`, `.section`, the card grids, chips, stacked cards and the old article grid are gone. Pages use `.wrap`, `.page-section`, `.band`, `.ruled` and the other classes in `global.css`.
- **Unused asset removed:** `public/brand/google-play-badge.svg`. The Play button is now text in the site's own style.

## Documentation updated

- **README:** the project layout, the Play button, Learn guides, `appVersion` on help, a new "When Google Play gets a new version" checklist, the GitHub Pages header gap, and rolling back.
- **design/README.md:** phase status, and decisions 4 and 5.
- **This file.**

## Test results

These were run on 18 December 2026 against the production build. Full detail with screenshots is in the Phase 6 report (an artifact; ask the owner for the link).

| Check                                     | Result                                                                                                                                                                   |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `tool/check`                              | Format, `astro check` (0 errors, 0 warnings), build, 551 of 551 tests                                                                                                    |
| Layout                                    | 117 pages at 360, 768 and 1280 px: nothing scrolls sideways, and each page has one h1                                                                                    |
| Accessibility                             | axe-core, WCAG 2.2 AA and best practice, light and dark, 390 and 1280 px: 0 violations. Keyboard, reduced motion and forced colours checked                              |
| Performance (Lighthouse, mobile, slow 4G) | Score 95–99. LCP 1.8–2.3 s on Home, a feature page, Help and a guide; `/screens/` 2.8 s (2.9 s on `main`). CLS 0, TBT 0 ms                                               |
| SEO                                       | Every page has a title, description, canonical URL, Open Graph tags and lang. The sitemap includes the new pages. 404 is noindex                                         |
| Privacy                                   | No third-party requests, cookies or analytics. Browser storage holds the theme and the docs code tab only                                                                |
| Links                                     | Internal links are tested. External: 4 broken "compare v0.1.0" links in the synced changelogs, which need fixing upstream; 62 couldn't be checked from the build machine |
| Downloads                                 | The Play listing is 0.7.0. Every linked GitHub release file exists                                                                                                       |
| Money examples                            | Every sum in the three guides and the demo recomputed; the formula matches the app's `until_next_money.dart` at v0.7.0                                                   |
| Content                                   | Feature, security, sponsor, impact and help claims checked against v0.7.0 source; 15 claims and about 40 screen paths corrected                                          |

## Remaining limitations

1. **Screenshots are from v0.5.26.** The pages say so. Redraw them from v0.7.0 using the README's App screens steps.
2. **F-Droid downloads point at `test-build`.** v0.7.0 is the first full release. Set the repository variable `APP_RELEASE_TAG` to `latest` to offer it.
3. **New in 0.6 and 0.7 but not described yet:**
   - leakage review
   - category controls
   - spending priorities and financial costs
   - budget revisions
   - Home's Calculation and reported issues
4. **No security headers in production.** GitHub Pages doesn't read `netlify.toml`. This is unchanged from `main`.
5. **Not marked as checked:** 9 of 25 help articles and two of the three guides. Each has a step or sum that wasn't confirmed against v0.7.0.
6. **The home demo's date is fixed** at Friday 18 December. It will read as dated later.
7. **Not tested:** Firefox and Safari, real phones, screen readers, and real-visitor Core Web Vitals.
8. **Can't be proved from app code:** server log retention, sign-in hashing, and "no ads, no selling data". These are policy statements.
9. **Open decisions:**
   - publisher and data-protection officer naming (decision 11)
   - the exchange-rate claim
   - the annual-report line on Support the project
10. **Changes from the specs:** the What it does overview keeps the providers table and "In every space". Its closing step is the Play button.

## Deploying

1. Open a pull request from `claude/website-redesign-impl-1797579612` to `main`. CI runs `tool/check`.
2. Review it locally: `npm ci && npm run build && npm run preview`. There is no hosted preview.
3. Merge with the owner's approval. Squash or a merge commit both work; the history is already grouped by conventional commits.
4. `.github/workflows/pages.yml` builds and deploys on the push to `main`. Its `verify` job then fetches the live home, install and privacy pages, checks every same-site link on them, checks that GitHub links don't 404, and checks that the 404 page is served.
5. After it goes live, open `/`, `/features/services/`, `/install/` and `/help/` on a phone, and confirm the version reads 0.7.0.
6. Optionally, set `APP_RELEASE_TAG=latest` and re-run the workflow.

## Rolling back

- **Fast:** in Actions › Deploy to GitHub Pages, open the last good run from before the merge and choose Re-run all jobs. It redeploys that commit within minutes. The next push to `main` replaces it.
- **Lasting:** revert the merge (or squash) commit on `main` and push. The workflow deploys the old site. No data, accounts or URLs depend on the redesign, so a rollback loses nothing.

## Keeping it true

- **When Play updates,** follow "When Google Play gets a new version" in the README: set `playBuild`, re-check `features.ts`, `product.ts`, `network.ts` and the help steps against the tag, pin the sync, and redraw the screens.
- **Label features honestly.**
  - `live` means it's in the Play version.
  - `testing` means test builds only.
  - `planned` means the app shows it as coming soon, or it's being built.
  - Never mark something `live` from `main` or a changelog.
- **Use made-up data only:** no real messages, statements, names or phone numbers, in screenshots, guides or tests.
- **Brand rules:**
  - Keep `#C8102E`.
  - Never use red for spending, losses or debt.
  - Never use colour as the only signal; every status has a word.
- **Before each merge,** run `tool/check`. After big layout changes, also run an axe pass and a Lighthouse pass.
- **Weekly,** the sources workflow opens a pull request with new docs and release notes. Check that the app's notes don't run ahead of Play; the release notes page says when they do.

# Refinement: audit and gap list

Status: **approved 19 December 2026; being built** on `claude/refinement-1797661738`. The owner decisions in 0.3 are still open. This document holds steps 1 and 2 of the refinement brief: the audit, and the gaps with the files and routes they touch.

- The facts come from app tag v0.7.0, the version on Google Play.
- The four review stubs are on branch `claude/refinement-…`: home, Personal finance, the learning centre and support and funding.

## 0. Before anything else

### 0.1 The live site makes privacy claims the app contradicts

Each item was checked against v0.7.0.

| Claim on the site                                                                                         | What v0.7.0 does                                                                                                                                                                            | Where                                                                                                  |
| --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| Exchange rates are fetched "only when you count money in other currencies"; "set your own rates" stops it | Fetched from open.er-api.com whenever the app opens, at most every 12 hours. There is no switch, and only the base currency code is sent. (app_shell.dart:233; currency_controller.dart:40) | network.ts:93-98; privacy.astro:467; security.astro:174; help/privacy-controls/your-privacy-choices.md |
| "The server checks with Google (Android) or Apple (iPhone)"                                               | Play Integrity is a stub; only iPhone App Attest runs (integrity_attestor.dart:51-62)                                                                                                       | privacy.astro:285; security.astro:46                                                                   |
| "You can back up to your own Google Drive"                                                                | Not built in any build (backup_providers.dart:108)                                                                                                                                          | privacy.astro:287; two help articles say "vault and Drive"                                             |
| The F-Droid build "doesn't count phones" and its update check asks first                                  | The F-Droid file on GitHub is built with the website channel (test-apk.yml:82, 229): it checks for updates and counts by default                                                            | network.ts `fdroidNote`; faq.ts:116                                                                    |
| Patches stop with "Settings › Update automatically"                                                       | The check runs on every launch. The switch, in Settings › About, only decides whether a patch downloads without asking                                                                      | network.ts:57-63                                                                                       |
| Sign-in sends your email or Google account                                                                | It also sends the phone's maker and model, for the device list                                                                                                                              | network.ts:66-72; privacy.astro:270                                                                    |
| "Your privacy choices": three switches, crash reports off                                                 | Four rows: Help improve the app, Contribute to licensed models (no effect today), Count this phone, and Crash reports (Ask each time)                                                       | help/privacy-controls/your-privacy-choices.md                                                          |
| Vault backups and sign-in shown as options                                                                | The help says "Available when the vault service opens". Whether the service is open is unverified.                                                                                          | network.ts; index.astro; privacy.astro; security.astro                                                 |

**Proposal:** fix these first, in their own small pull request, so the live site is right while the larger work is reviewed.

### 0.2 App-side findings (the app repo is read-only to this work)

- **No version in the Play build.** release-play.yml does not pass `PESACLARITY_VERSION`, so in the Play build the update check, monthly count and crash reports never run (app_status_providers.dart:65). The site says they run. To check on a phone: Settings › About › Build shows "play" with no version number.
- **The app's bundled privacy policy repeats the errors.** It has the same Drive, Play Integrity and rates errors (assets/policy/privacy_policy.md, v2.8).
- **Exchange rates can't be switched off.** Decide whether they should be.
- **Changing a space's kind promises features that don't exist.** The warning lists "Contributions", "Payouts", "Group loans" and "Seasons" (kept_data.dart:110-130), but these are only categories.
- **Some charging choices lead nowhere.** "How do you charge?" offers "By session", "Through a platform" and "On commission", but no workflow reads those answers.

### 0.3 Decisions only the owner can make

**Decided 19 December 2026** (all six as recommended):

1. Everything that runs on the phone is free, for good, business tools and currencies included. A yearly licence applies only to features that run on our servers (server sync for shared spaces, vault storage). App decision 0032 should be narrowed to match.
2. The site says an independent developer runs the project, with contributors; no registered organisation yet, one planned. The privacy policy's data protection officer stays.
3. Funders are asked for pieces of work (running costs, more banks and Saccos, a security audit, a lesson review), with costs sent on request, through the support inbox. The yearly report of what came in and what it paid for stays.
4. Lessons show "Not yet reviewed by a professional" until a named, qualified reviewer is added (`reviewedBy`).
5. The regulators' sites (CBK, KRA, KNBS, ODPC) are allowed in this environment.
6. The header stays; the footer becomes Product, Learn and help, Community, About and Legal.

The original questions follow.

1. **Free for good, or a paid plan?** App decision 0032 (Proposed) plans a paid annual licence for shared spaces with server sync, business tools and many currencies. Server group sync is already in v0.7.0, hidden and licence-gated. The site says "Free and open, for good" and "Every feature is free for everyone". The funding and independence copy can't be written honestly until this is settled.
2. **Who publishes the project.** Governance and ownership: who owns the project, whether there is a legal entity, and who the site names as publisher and data protection officer. This is decision 11, still open. The funding page needs it.
3. **What institutions are asked for.** Funding needs (budget lines, amounts, period), a contact route for institutions, and whether to keep the line "Each year we will post what came in and what it paid for", which shipped without approval.
4. **Who checks the lessons.** The brief asks for review dates on every lesson. A named reviewer makes those credible.
5. **Kenyan sources.** This environment can't reach Kenyan regulators (CBK, KRA, KNBS, ODPC) to check figures. Either allow those hosts, or lessons avoid Kenyan rates and rules and cite general sources.
6. **The navigation**, as proposed in section 7.

## 1. Gap list

Each row gives the brief's section, what the site does now, the gap, the files and routes it touches, and whether it is ready to build or waits on a decision.

| §    | Now                                                                                                                                                                              | Gap                                                                                                                                                                                                                                                                                                                  | Files and routes                                             | State                                                                                      |
| ---- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| 3    | H1 "Know what you can spend today". The lead and the meta description are about SMS only. site.ts gives three different promises.                                                | No platform-wide promise. Audiences appear only as four questions. Learn, Help and the analyser aren't linked from Home.                                                                                                                                                                                             | index.astro; site.ts (`promise`, `description`)              | Stub ready                                                                                 |
| 3    | The demo is the second section, titled "Watch a week of messages turn into one number".                                                                                          | It isn't framed as one example.                                                                                                                                                                                                                                                                                      | index.astro, Demo.astro (copy only)                          | Stub ready                                                                                 |
| 4    | The product page hero is an H1 and a lead beside a full-height phone. The left column is empty below the lead.                                                                   | No capabilities, no in-page navigation, no calls to action, no annotation.                                                                                                                                                                                                                                           | features/[slug].astro, features.ts                           | Stub ready (Personal)                                                                      |
| 4, 5 | Every product page is rows of question, body and path.                                                                                                                           | No complete workflow, no worked figures, no visual variety.                                                                                                                                                                                                                                                          | features/[slug].astro, features.ts                           | Stub ready (Personal). The other pages follow once the pattern is approved.                |
| 5    | Services: "Bill your hours…", with the hero on the timesheet.                                                                                                                    | It implies hourly billing. v0.7.0 bills by day, hour, retainer, fixed fee or milestones, and by priced items. It has no workflow for sessions, platform payouts or commission.                                                                                                                                       | features.ts (services)                                       | Ready after approval                                                                       |
| 5    | Retail: 8 rows.                                                                                                                                                                  | Suppliers (People › Suppliers, Bought › Pay later), payment matching and Make a report are missing.                                                                                                                                                                                                                  | features.ts (retail)                                         | Ready after approval                                                                       |
| 5    | Spaces: one page, a row per kind.                                                                                                                                                | The kinds aren't explained one by one. v0.7.0 has **no screens of its own** for Household, Savings group, Rental or Farm: each has its own categories, Home figure and sharing rules, and nothing more. The page must say so plainly: no tenants or rent roll, no seasons or crops, no member registers or rotation. | features/[slug].astro (spaces), features.ts                  | Ready after approval                                                                       |
| 6    | "Personal money", "For your shop", "For your services", "What it does", "Money, worked through", "What gifts pay for", "money data", "Read in full / Partly", "made-up figures". | See section 6 below.                                                                                                                                                                                                                                                                                                 | site-wide                                                    | Ready after approval                                                                       |
| 7    | Header: What it does, Privacy, Learn, Help, Open source.                                                                                                                         | About, Impact and Support are reachable only from the footer and Home. The footer has no Learn or Open source.                                                                                                                                                                                                       | Header.astro, Footer.astro                                   | Needs decision 6                                                                           |
| 7    | Pagefind indexes only docs, help, Learn guides, FAQ and Security.                                                                                                                | Home, Product, Privacy, Install, About, Impact, Support, the analyser and Screens can't be found by search, though the search box suggests "privacy".                                                                                                                                                                | Base.astro or page templates (`data-pagefind-body`)          | Ready                                                                                      |
| 8    | Three guides, each tied to the app.                                                                                                                                              | No pathways, lessons, objectives, exercises or knowledge checks.                                                                                                                                                                                                                                                     | content.config.ts, src/content/learn, learn/ pages           | Stub ready (structure and one complete lesson). Lesson-writing waits on decisions 4 and 5. |
| 9    | The statement analyser at /analyse/, linked from Learn and the footer.                                                                                                           | Not on Home or Product. No calculators.                                                                                                                                                                                                                                                                              | index.astro; new src/pages/tools/                            | Proposal below                                                                             |
| 10   | Privacy page detailed. Home: "your money data stays on your phone".                                                                                                              | Section 0.1. The home list leaves out exchange rates. No data-flow diagram.                                                                                                                                                                                                                                          | network.ts, index.astro, privacy.astro, security.astro, help | Ready (0.1); diagram after approval                                                        |
| 11   | About: about 200 words. Support: individual M-Pesa gifts only. Impact: problems and three UN goals.                                                                              | No governance, institutional funding, grants, research or partnerships. No impact framework with indicators and methods.                                                                                                                                                                                             | about.astro, sponsor.astro, impact.astro, impact.ts          | Stub ready. Content waits on decisions 1-3.                                                |
| 12   | README "pre-alpha"; design docs say "proposed" and v0.5.26; about 60 stale lines.                                                                                                | Listed in section 12 below.                                                                                                                                                                                                                                                                                          | README.md, CONTRIBUTING.md, design/*.md, .github/            | Ready                                                                                      |
| 13   | axe has found no violations on any page since Phase 6. Firefox and Safari not tested.                                                                                            | A full WCAG 2.2 AA pass on the new layouts, including target size (2.5.8) and focus not obscured (2.4.11).                                                                                                                                                                                                           | all                                                          | After build                                                                                |

## 6. Wording

| Now                   | Brief suggests                                              | Recommendation                                                                                                        |
| --------------------- | ----------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Personal money        | Personal finance                                            | Accept                                                                                                                |
| For your shop         | Retail and small businesses                                 | **"Shops and retail"**. "Small businesses" also covers services, so the two pages would overlap.                      |
| For your services     | Independent work and services                               | Accept                                                                                                                |
| What it does          | Product                                                     | Accept, for the nav, breadcrumbs and overview H1 ("Pesa Clarity, space by space").                                    |
| Money, worked through | Financial learning                                          | Accept                                                                                                                |
| What gifts pay for    | How funding supports the project                            | Accept                                                                                                                |
| money data            | financial records                                           | Accept in prose. "Records" alone where it is clear.                                                                   |
| Read in full / Partly | Full coverage of supported message types / Partial coverage | **"Full coverage" / "Partial coverage"** in the table, defined once under it. The long form doesn't fit a table cell. |
| made-up figures       | Illustrative or example figures                             | **"Example figures"**. "Illustrative" is stiffer.                                                                     |

Tone by context: product pages practical, Learn instructional, Docs technical (synced upstream, unchanged), Privacy factual, Funding and Impact evidence-led. Avoid "money that lasts", "one clear answer" and other repeated slogans.

## 7. Navigation

**Proposed header:** Product · Learn · Help · Privacy · Community · About, then Search and Get the app.

- **Community** replaces Open source. It holds open source, contributors, docs and release notes.
- **About** holds about, impact, and support and funding.

**Footer:** add Learn, the tools and Community. The groups become Product, Learn and help, Community, About and Legal.

**Search:** index every public page except the release notes (too long and noisy) and 404. Use areas: Product, Learn, Help, Privacy, Docs, About.

## 9. Tools: proposed order

All of them run in the browser, with no storage or network. Each shows its formula and assumptions. Each one is designed here and built after approval.

1. **Debt repayment.** Months to clear a loan at a monthly payment, and the total interest, with a minimum-payment trap warning. The formulas are standard amortisation. It serves the Fuliza and loan-app audience.
2. **Savings goal.** The monthly amount to reach a target by a date, with optional interest compounded monthly.
3. **Budget and cash flow.** Income on the days it arrives against bills on their due dates, with the lowest balance and when it occurs. This suits irregular income better than a monthly budget.
4. **Business profit and margin.** Revenue, cost of goods and other costs; gross and net margin; mark-up versus margin.
5. **Invoice payment reconciliation.** Invoice amount, withholding tax, bank charges and the FX settlement rate against the amount received; the explained and unexplained difference.

Compound interest is folded into the savings goal tool, so there are five tools, not seven.

## 12. Stale documentation (from the consistency audit)

- **README.md:**
  - "pre-alpha" (7)
  - "No deploy workflow" contradicts the Pages workflow (130 vs 134)
  - search described as help and docs only (3, 126)
  - only dark mode described (58)
  - test-build until the first release (64)
  - no Support link (139)
- **CONTRIBUTING.md:** claims must match the "product spec", but the rule is the Play tag (7). Checks run in CI too (18).
- **pages.yml comments:** "checks run locally" (49); "empty means soon" (57) is dead code.
- **design/:**
  - release.md and README.md still say nothing is merged.
  - visual-system.md and screens-batch-2.md say "proposed" or "for review".
  - The glossary, style guide and screens-batch-1/2 cite v0.5.26.
  - content-model.md describes fields and components that don't exist.
  - sitemap-and-navigation.md marks built pages "new" and gives wrong page counts.
- **.github/ISSUE_TEMPLATE/beta-waitlist.yml:** a private beta, Android 10 and no iPhone. Retire it.
- **Facts duplicated by hand:**
  - The provider list in faq.ts omits NCBA Bank, and says "M-Pesa and KCB in full" though Etica is also full. Build it from `providers`.
  - The impact text names servers, but `sponsorCosts` doesn't list them.
  - The label wording is written in six places.
  - The CSP is in netlify.toml, which Pages ignores. The test checks it while the real CSP is a meta tag on /analyse/.
- **Privacy wording varies across pages:**
  - crash reports default
  - "three switches" vs five
  - "no device id" vs the Shorebird install id
  - four names for the monthly count
  - "five" server jobs vs a few
  - Face ID listed only on some pages
  - website scripts and storage under-described
- **Synced upstream files** need fixing upstream, not here: repositories.md, federated-learning.md, the "pre-alpha" overviews, "Play Store", and four broken compare links.

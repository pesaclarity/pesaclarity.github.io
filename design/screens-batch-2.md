# Page designs, batch 2

The other 18 pages, in direction A, "Statement". They extend the batch 1 prototype, which now holds all 27 pages and is the source for final copy. This file records what the prototype can't show. The shared header, footer, evidence rule and common states are as set out in `screens-batch-1.md`.

**Status: approved and built** (pesaclarity/pesaclarity.github.io#126). The evidence below names the version checked at the time; the site now follows the version in `playBuild` (`src/data/product.ts`).

## Patterns added in this batch

- **Article layout:** topic navigation on the left, the article in the middle and "On this page" on the right. Help and docs articles use it. Below 1,100 px the right column goes; below 768 px the topic list moves under the article.
- **Reading layout:** a single 42rem column for guides and terms, with more space above each h2.
- **Checked line:** every help article and guide ends with the app version it was checked against and the date it was last updated. Guides also show their author and sources.
- **Search dialog:** opened from the header button on every page, with results labelled by section and matches highlighted.
- **Gallery:** an even grid of screenshots, about 150 px wide at the smallest.

## 10. Learn `/learn/`

|                      |                                                                                                                                                                  |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Purpose**          | Help people understand their money through worked examples, and show where the app answers them                                                                  |
| **Audience**         | People searching a money question; people deciding whether to install                                                                                            |
| **Primary task**     | Open the guide that matches their question                                                                                                                       |
| **Hierarchy**        | 1 Title and lead. 2 Guides as large question rows, each with its title and topic. 3 The statement analyser, and how the guides are written                       |
| **Key copy**         | "Money, worked through." Each row leads with the guide's `question`, such as "I have KES 38,500 in my accounts, so why does the app say I can only spend 1,100?" |
| **Desktop / mobile** | Ledger rows, then Pair on a grey band. One column on phones                                                                                                      |
| **States**           | Three guides today. Topic filters come only once there are more than eight guides                                                                                |
| **Accessibility**    | Each row is one link                                                                                                                                             |
| **Assets**           | None                                                                                                                                                             |
| **Evidence**         | `src/content/learn/*.md` `question` and `title`. "Courses and calculators come later" follows decision 8                                                         |

## 11. Learn guide `/learn/balance-vs-safe-to-spend/`

|                      |                                                                                                                                                                                                                                |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Purpose**          | Explain one money idea with made-up figures, so the app's number makes sense                                                                                                                                                   |
| **Audience**         | People who saw Safe to spend and wondered why it is smaller than their balance                                                                                                                                                 |
| **Primary task**     | Follow the sums to the answer                                                                                                                                                                                                  |
| **Hierarchy**        | 1 Breadcrumbs, title, lead. 2 Byline, checked date, app version. 3 The guide, with worked tables. 4 The lead figure, Safe to spend today. 5 Sources. 6 Next step to Google Play                                                |
| **Key copy**         | Unchanged from today's guide. The sums: 38,500 together, less 1,500 Fuliza, less 2,000 rainy day fund, leaves 35,000; less a 3,500 buffer, 12,000 rent and 1,500 KPLC, leaves 18,000 over 12 days; less 400 spent today, 1,100 |
| **Desktop / mobile** | Reading layout. Tables keep their two columns on phones                                                                                                                                                                        |
| **States**           | Learn gets `author`, `reviewed`, `sources` and `feature` fields (`content-model.md`); the build fails if a guide lacks them                                                                                                    |
| **Accessibility**    | Tables have header cells. Below-zero amounts use a minus sign and a label ("Fuliza owed"), never red alone                                                                                                                     |
| **Assets**           | None                                                                                                                                                                                                                           |
| **Evidence**         | `src/content/learn/balance-vs-safe-to-spend.md`, updated 17 December 2026; the Safe to spend calculation in `pesaclarity-app` at `v0.5.26`                                                                                     |

## 12. Help centre `/help/`

|                      |                                                                                                                                     |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| **Purpose**          | Get a stuck user to the right article fast                                                                                          |
| **Audience**         | People already using the app                                                                                                        |
| **Primary task**     | Search, or pick a topic                                                                                                             |
| **Hierarchy**        | 1 Title, lead, search field. 2 Eight topics in two ruled columns, each with its articles named. 3 Common questions, and Still stuck |
| **Key copy**         | "How can we help?" Placeholder: "Such as fuliza, backup or two lines"                                                               |
| **Desktop / mobile** | Pair of topic lists on a grey band; one column on phones                                                                            |
| **States**           | The search field opens the search dialog with the words typed. Without JavaScript, the field is hidden and the topics remain        |
| **Accessibility**    | The search field has a label. Topic rows are single links                                                                           |
| **Assets**           | None                                                                                                                                |
| **Evidence**         | `src/content/help/` (8 topics, 25 articles); `src/data/help.ts` for topic names                                                     |

## 13. Help article `/help/getting-started/set-up-the-app/`

|                   |                                                                                                                                                                                        |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Purpose**       | Walk through one task with the app's exact screen titles and buttons                                                                                                                   |
| **Audience**      | New users mid-setup; people sent from the app                                                                                                                                          |
| **Primary task**  | Finish the task                                                                                                                                                                        |
| **Hierarchy**     | 1 Breadcrumbs, title, lead. 2 Numbered steps. 3 Notes. 4 A screenshot of the result. 5 Checked line and "Something wrong on this page?"                                                |
| **Key copy**      | Unchanged from today's article: Get started, Continue with KES, How does money usually come to you?, Scan my messages, Allow access to messages, Go to Home, Continue without messages |
| **Desktop**       | Article layout with topic navigation and On this page                                                                                                                                  |
| **Mobile**        | The article first, the topic list after it                                                                                                                                             |
| **States**        | Help gets an `appVersion` field. If it is older than the Play version, the checked line says "Checked against version X; some screens may have changed"                                |
| **Accessibility** | Button names in bold, not in quotes or code. The current article is marked `aria-current="page"`. Steps are an ordered list                                                            |
| **Assets**        | The screenshot named in the article's `screen` field                                                                                                                                   |
| **Evidence**      | `src/content/help/getting-started/set-up-the-app.md`, updated 19 November 2026, checked against the onboarding screens at `v0.5.26`                                                    |

## 14. Common questions `/faq/`

|                      |                                                                                                                             |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| **Purpose**          | Answer the doubts that stop people installing                                                                               |
| **Audience**         | People deciding whether to install, above all about the SMS permission and privacy                                          |
| **Primary task**     | Find their question and read a straight answer                                                                              |
| **Hierarchy**        | 1 Breadcrumbs, title, lead naming the Play version. 2 Jump links to six groups. 3 Each group: heading left, questions right |
| **Key copy**         | "Before you install." The 18 questions keep today's rewritten answers                                                       |
| **Desktop / mobile** | Pair: group heading and its questions. One column on phones                                                                 |
| **States**           | Each question has an anchor, so a link can open it. Without JavaScript, `details` still works                               |
| **Accessibility**    | Native `details` and `summary`. The page also outputs FAQ structured data, as now                                           |
| **Assets**           | None                                                                                                                        |
| **Evidence**         | `src/data/faq.ts`; each answer's claim is in `product.ts` or the privacy policy 2.8                                         |

## 15. Security `/security/`

|                      |                                                                                                                                                                                          |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Purpose**          | Show what the server can and can't see, and how to check it                                                                                                                              |
| **Audience**         | Privacy-minded users, journalists, security researchers                                                                                                                                  |
| **Primary task**     | Understand the threat model; report a vulnerability                                                                                                                                      |
| **Hierarchy**        | 1 Breadcrumbs, title, lead, Report a vulnerability, Verify the app. 2 What the server can hold, and what it never holds. 3 If something goes wrong, as a table. 4 The full model, as now |
| **Key copy**         | "Your money stays yours."                                                                                                                                                                |
| **Desktop / mobile** | Pair for the two lists; the table stacks on phones                                                                                                                                       |
| **States**           | Code blocks scroll on their own and can take focus, fixing the Phase 1 axe finding                                                                                                       |
| **Accessibility**    | A real table. Scrollable `pre` blocks get `tabindex="0"` and a label                                                                                                                     |
| **Assets**           | None                                                                                                                                                                                     |
| **Evidence**         | Today's security page; ngome API docs; privacy policy 2.8. The server list matches the six items on today's page, including the monthly phone count and request logs                     |

## 16. Open source `/open-source/` (new)

|                      |                                                                                                                                                                     |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Purpose**          | Explain the open-source parts to people who don't write code, and route those who do                                                                                |
| **Audience**         | Curious users, contributors, funders                                                                                                                                |
| **Primary task**     | Understand how the parts fit; find a way to help                                                                                                                    |
| **Hierarchy**        | 1 Title, lead, Read the docs, Who builds it; why it matters. 2 How the parts fit: six rows with licences. 3 Ways to help                                            |
| **Key copy**         | "Built in the open, from the phone up."                                                                                                                             |
| **Desktop / mobile** | Statement, then a Ledger of parts, then Pair. Licences drop under the description on phones                                                                         |
| **States**           | None                                                                                                                                                                |
| **Accessibility**    | Licences are text, not badges                                                                                                                                       |
| **Assets**           | None                                                                                                                                                                |
| **Evidence**         | Each repository's LICENSE; site footer licence line; the trademark rule in the app's README (forks must use a different name and logo); `docs.ts` section summaries |

## 17. Docs `/docs/` and Contributors `/contributors/`

|                      |                                                                                                                                                                                       |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Purpose**          | Docs: route developers to the right section. Contributors: credit the people who build it                                                                                             |
| **Audience**         | Developers and contributors                                                                                                                                                           |
| **Primary task**     | Open a docs section; see who builds it                                                                                                                                                |
| **Hierarchy**        | Docs: breadcrumbs, title, lead, eight sections as rows. Contributors: breadcrumbs, title, lead, the table, "How it is counted"                                                        |
| **Key copy**         | "Developer documentation." "The people who build it."                                                                                                                                 |
| **Desktop / mobile** | Docs articles use the article layout. The contributors table stacks on phones                                                                                                         |
| **States**           | Docs articles carry "Edit in its repository". Contributors: if the GitHub fetch fails at build time, the last saved `contributors.json` is used and the page says when it was counted |
| **Accessibility**    | Profile pictures have empty alt; the name is the link                                                                                                                                 |
| **Assets**           | GitHub avatars, as now, sized and lazy-loaded                                                                                                                                         |
| **Evidence**         | `src/data/docs.ts`; `src/data/contributors.ts` and `contributors.json`. The rows in the prototype are samples                                                                         |

## 18. About and contact `/about/` (new)

|                      |                                                                                                                                                                 |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Purpose**          | Say what the project is and who runs it, and give one place to get in touch                                                                                     |
| **Audience**         | Press, partners, regulators, users with a problem                                                                                                               |
| **Primary task**     | Find the right way to get in touch                                                                                                                              |
| **Hierarchy**        | 1 Title, lead, the problem in a paragraph; Who runs it. 2 Get in touch: four routes (`#contact`). 3 Impact and Support                                          |
| **Key copy**         | "About Pesa Clarity." "Pesa Clarity is an independent, open-source project that helps people in Kenya see their money clearly, without giving their data away." |
| **Desktop / mobile** | Statement, then a Ledger of routes, then Pair                                                                                                                   |
| **States**           | "Who runs it" stays a placeholder until decision 11. The contact email stays as it is now, as the owner asked                                                   |
| **Accessibility**    | Each route is one link; the security route says "privately"                                                                                                     |
| **Assets**           | None                                                                                                                                                            |
| **Evidence**         | Contact routes from today's contributors page "Get in touch" section; the problem text from `impact.ts`                                                         |

## 19. Impact `/impact/`

|                      |                                                                                                                                                              |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Purpose**          | Explain the problem and the goals the project aims to serve, without claiming results                                                                        |
| **Audience**         | Funders, partners, researchers                                                                                                                               |
| **Primary task**     | Understand the aim and its limits                                                                                                                            |
| **Hierarchy**        | 1 Breadcrumbs, title, lead. 2 The problem, four rows. 3 The goals, three rows with targets and features. 4 The note: aims, no measured results, not endorsed |
| **Key copy**         | "Clear money for everyone."                                                                                                                                  |
| **Desktop / mobile** | Ledger rows. One column on phones                                                                                                                            |
| **States**           | None. If results are ever measured, they need their own method and source before they go on the page                                                         |
| **Accessibility**    | No SDG colour tiles or icons; goals are named in words                                                                                                       |
| **Assets**           | None                                                                                                                                                         |
| **Evidence**         | `src/data/impact.ts`. Fix there: "Until the next money" becomes the app's term, Payday, or the plain phrase                                                  |

## 20. Support the project `/sponsor/`

|                      |                                                                                                                                                      |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Purpose**          | Ask for gifts honestly: what they pay for, and what happens to your data                                                                             |
| **Audience**         | Users who find it useful; people who want to help                                                                                                    |
| **Primary task**     | Give with M-Pesa                                                                                                                                     |
| **Hierarchy**        | 1 Breadcrumbs, title, lead, Give with M-Pesa, amounts. 2 What your gift pays for. 3 Your gift and your privacy; Other ways to help                   |
| **Key copy**         | "Pesa Clarity is free, and you can help keep it that way." "Giving never unlocks anything, because every feature is free for everyone."              |
| **Desktop / mobile** | Statement 7 + 5, then Pair                                                                                                                           |
| **States**           | The button opens CitaPay in the same tab. "Each year we'll post what came in" needs the owner's go-ahead before it ships                             |
| **Accessibility**    | The button names the method; the amounts are text, not chips                                                                                         |
| **Assets**           | None                                                                                                                                                 |
| **Evidence**         | `pay.citatech.cloud/pay/@pesaclarity`; amounts 50, 100, 200 and 500 and the cost list from today's page; giving in the app in the F-Droid build only |

## 21. Release notes `/changes/`

|                      |                                                                                                                                                                |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Purpose**          | Show what changed, and make clear which version people actually have                                                                                           |
| **Audience**         | Users after an update; contributors                                                                                                                            |
| **Primary task**     | Find the version on Google Play and what's new in it                                                                                                           |
| **Hierarchy**        | 1 Breadcrumbs, title, lead. 2 Product links: App, Message readers, rayo, Models, Server. 3 Versions as rows, newest first, with a status label                 |
| **Key copy**         | "Release notes." "The version on Google Play is marked; anything newer is in testing."                                                                         |
| **Desktop / mobile** | Ledger. The label drops under the summary on phones                                                                                                            |
| **States**           | Labels come from `product.ts` `playBuild`: equal is On Google Play, newer is In testing, older has none                                                        |
| **Accessibility**    | Labels are words with a decorative mark                                                                                                                        |
| **Assets**           | None                                                                                                                                                           |
| **Evidence**         | App `CHANGELOG.md`: 0.6.0 on 16 December 2026, 0.5.26 on 15 December 2026. Whether 0.6.0 is on Play is decision 5; until it's answered, it shows as In testing |

**Found in batch 2:** today's `/changes/app/` stops at 0.5.21. `sources.lock.json` pins the app changelog to commit `588b52d`, while Play has 0.5.26. Wave 0 re-syncs it.

## 22. Search `/` (dialog)

|                   |                                                                                                                                   |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| **Purpose**       | Find any page by its words                                                                                                        |
| **Audience**      | Everyone                                                                                                                          |
| **Primary task**  | Type and open a result                                                                                                            |
| **Hierarchy**     | 1 Search field and Close. 2 Result count. 3 Results: title, section, a short excerpt with the match highlighted                   |
| **Key copy**      | Empty: "No pages match that. Try fewer words, or browse Help."                                                                    |
| **Desktop**       | A centred dialog, 52rem wide                                                                                                      |
| **Mobile**        | Full screen                                                                                                                       |
| **States**        | Typing, results, no results, and loading the index (a line of text, no spinner). Escape closes it and returns focus to the button |
| **Accessibility** | A modal `dialog` with a heading; the result count is announced in a live region; highlights use `mark`                            |
| **Assets**        | Pagefind, as now                                                                                                                  |
| **Evidence**      | Today's Pagefind setup; the self-hosted scripts allowed by the CSP                                                                |

## 23. Not found `/404.html`

|                   |                                                                               |
| ----------------- | ----------------------------------------------------------------------------- |
| **Purpose**       | Get someone who hit a dead link back on track                                 |
| **Audience**      | Anyone with an old or mistyped link                                           |
| **Primary task**  | Search, or pick a main page                                                   |
| **Hierarchy**     | 1 Title, lead. 2 Four links: Home, What it does, Help, Get the app            |
| **Key copy**      | "We couldn't find that page."                                                 |
| **States**        | None. Retired URLs get redirect pages, so they don't reach this page          |
| **Accessibility** | One h1; the page title starts with "Page not found"                           |
| **Evidence**      | `src/pages/404.astro`; the "no URL moves" rule in `sitemap-and-navigation.md` |

## 24. Screens `/screens/`

|                      |                                                                                                                                  |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| **Purpose**          | Let people look around the app before installing                                                                                 |
| **Audience**         | People deciding whether to install                                                                                               |
| **Primary task**     | Browse screens by kind of money                                                                                                  |
| **Hierarchy**        | 1 Breadcrumbs, title, lead. 2 Groups: Personal, Shop, Services, Spaces and settings. 3 The gallery. 4 Version line               |
| **Key copy**         | "Look around the app."                                                                                                           |
| **Desktop / mobile** | The gallery fits as many as the width allows; two across on phones                                                               |
| **States**           | The first row loads straight away and the rest lazy-load. Tapping opens the full size image. Dark mode uses the dark screenshots |
| **Accessibility**    | Alt text from `site.ts`; group links jump to headings                                                                            |
| **Assets**           | All `public/screens/*.webp`                                                                                                      |
| **Evidence**         | `src/data/screens-source.json` (`v0.5.26`, commit `8998d9c`)                                                                     |

## 25. Statement analyser `/analyse/`

|                      |                                                                                                                                                                         |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Purpose**          | Show what the app's reading can do, with no install and no upload                                                                                                       |
| **Audience**         | People not ready to install; people with a statement PDF                                                                                                                |
| **Primary task**     | Open a statement and see where the money went                                                                                                                           |
| **Hierarchy**        | 1 Breadcrumbs, title, lead. 2 The drop area. 3 The on-device note. 4 Results: spent this month, money in, fees, then categories as bars                                 |
| **Key copy**         | "See where your money went." "Your statement stays on this device. It's read right here in this page, and nothing is uploaded or kept."                                 |
| **Desktop / mobile** | Statement 7 + 5; results replace the right column. One column on phones                                                                                                 |
| **States**           | Choose; password ("For M-Pesa it is in the SMS that came with the statement."); reading, with three steps; results; "This file couldn't be read", with what to try next |
| **Accessibility**    | The drop area is a labelled file input. Progress is announced in a live region. The bars come with their figures as text                                                |
| **Assets**           | rayo in the browser, as now                                                                                                                                             |
| **Evidence**         | Today's analyser page and its script. The results in the prototype are samples. Money spent stays neutral; money in is green with "+"                                   |

## 26. Terms `/terms/`

|                   |                                                                                  |
| ----------------- | -------------------------------------------------------------------------------- |
| **Purpose**       | Set out the terms in plain words                                                 |
| **Audience**      | Anyone checking the rules; regulators                                            |
| **Primary task**  | Read a section                                                                   |
| **Hierarchy**     | 1 Breadcrumbs, title, lead. 2 Jump links. 3 The sections, unchanged              |
| **Key copy**      | Unchanged; the redesign changes only the layout                                  |
| **Desktop**       | Reading layout                                                                   |
| **Mobile**        | Same, one column                                                                 |
| **States**        | `#` links to sections keep working; the landmark-unique fix from Phase 1 applies |
| **Accessibility** | One h1, h2 per section                                                           |
| **Evidence**      | Today's terms page; changes to its wording need the owner's review               |

## Still to decide before build

- **Decision 5:** is 0.6.0 on Google Play? It decides the labels on Release notes and the version line on every page.
- **Decision 11:** how About names the publisher and the data protection officer.
- **Exchange rates:** whether the Play build sets a rates URL, so the privacy table says the right thing.
- **Annual giving report:** whether the Support page promises one.

# Page designs, batch 1

Nine pages in direction A, "Statement". The clickable prototype holds the final copy for each page; it is the source for implementation. This file records what the prototype can't: why each page exists, who it's for, how it is built, its states, its accessibility needs and the evidence for every claim.

**Status: for review.** Batch 2 (Learn, Help, FAQ, Security, Open source, Docs, Contributors, About and Contact, Impact, Support, Release notes, Search, Not found, Screens, Analyser, Terms) follows after this batch is approved.

## Shared to every page

- **Header:** wordmark, What it does, Privacy, Learn, Help, Open source, search, and Get the app. Below 960 px: wordmark, search and Menu; the menu lists the same five links and Get the app.
- **Footer:** The app, Help, Project and Legal columns, then the licence line.
- **Next step band:** each page ends with one chosen next step on a grey band.
- **Evidence rule:** every feature claim comes from `src/data/product.ts`, checked against `pesaclarity-app` at `v0.5.26`. Screenshots come from the same tag (`src/data/screens-source.json`, commit `8998d9c`).
- **States common to all:** no JavaScript (the menu becomes a link to the footer; the demo shows its frames in order; the search button is hidden), dark mode, `prefers-contrast: more`, reduced motion (no transitions) and 200% text (one column, no horizontal scroll).

## 1. Home `/`

|                   |                                                                                                                                                                                                                                                                    |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Purpose**       | Say what Pesa Clarity is in one sentence, prove it, and get the right visitor to install or to their page                                                                                                                                                          |
| **Audience**      | Everyone, first time; arriving from search, Play or a shared link                                                                                                                                                                                                  |
| **Primary task**  | Understand the promise, then install                                                                                                                                                                                                                               |
| **Hierarchy**     | 1 Hero: title, lead, Get it on Google Play, "What leaves your phone". 2 Demo: a sample message becoming rows and Safe to spend. 3 Questions by audience. 4 Your records stay on your phone, with what it sends. 5 Providers it reads. 6 Free and open. 7 Next step |
| **Key copy**      | "Know what you can spend today." Lead: "Pesa Clarity reads your M-Pesa and bank messages on your phone and turns them into one clear answer. It's free, it has no ads, and your money data stays on your phone."                                                   |
| **Desktop**       | Statement 7 + 5 for the hero; Ledger for questions; Pair for privacy and open source; Statement for providers                                                                                                                                                      |
| **Mobile**        | Hero text, then the demo, then each section as one column; question rows stay large tap targets                                                                                                                                                                    |
| **States**        | Demo: Previous and Next, each step announced in a live region; without JavaScript all steps show in order. Reduced motion: steps change without animation                                                                                                          |
| **Accessibility** | One h1. The demo is a list of steps with text, not an image. Question rows are single links with the whole row as target                                                                                                                                           |
| **Assets**        | The existing `Demo` component, restyled. No hero image                                                                                                                                                                                                             |
| **Evidence**      | Providers: `product.ts` `providers`. Network calls: privacy policy 2.8 and ADR 0024. "Can't send money", "no PIN": `product.ts` `doesNot`                                                                                                                          |

## 2. What it does `/features/`

|                      |                                                                                                                                       |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| **Purpose**          | Route visitors to the page for the kind of money they manage, and say plainly what the app doesn't do                                 |
| **Audience**         | Visitors comparing, or unsure where to start                                                                                          |
| **Primary task**     | Pick a kind of money                                                                                                                  |
| **Hierarchy**        | 1 Title and lead. 2 Five routes as large ruled rows. 3 What it doesn't do. 4 How we label each feature. 5 Next step to Personal money |
| **Key copy**         | "What Pesa Clarity does." "It answers everyday money questions from the messages already on your phone."                              |
| **Desktop / mobile** | Ledger for routes; Pair for the two lists. One column on phones                                                                       |
| **States**           | Old anchors (`#personal`, `#product-sellers`, `#service-businesses`, `#consulting`) jump to the matching route row and keep working   |
| **Accessibility**    | Status labels are words with a decorative mark; the mark is `aria-hidden`                                                             |
| **Assets**           | None                                                                                                                                  |
| **Evidence**         | `product.ts` `spaceGuides`, `otherSpaces`, `doesNot`, `statusLabel`                                                                   |

## 3. Personal money `/features/personal/` (new)

|                      |                                                                                                                                                                                                                  |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Purpose**          | Show what the app does for someone's own money, question by question                                                                                                                                             |
| **Audience**         | Salaried people, gig workers, anyone with M-Pesa                                                                                                                                                                 |
| **Primary task**     | Recognise their own questions, then install                                                                                                                                                                      |
| **Hierarchy**        | 1 Breadcrumbs, title, lead, the tabs. 2 Home screenshot. 3 Eight questions as ruled rows: question, answer, where in the app, status. 4 Three more screens. 5 Next step to the guide "Balance or safe to spend?" |
| **Key copy**         | "Know where your money went, and what you can spend."                                                                                                                                                            |
| **Desktop / mobile** | Statement 7 + 5 with the screenshot right; on phones the screenshot follows the lead at up to 300 px wide                                                                                                        |
| **States**           | Screenshots lazy-load below the first screen; dark mode swaps to the dark screenshots                                                                                                                            |
| **Accessibility**    | Each screenshot has alt text from `site.ts`; captions add the point, not a repeat                                                                                                                                |
| **Assets**           | `home`, `activity`, `plan-mark-paid-sheet`, `debts` (`public/screens`)                                                                                                                                           |
| **Evidence**         | `product.ts` `spaceGuides[personal]`                                                                                                                                                                             |

## 4. For your shop `/features/retail/` (new)

|                   |                                                                                                                                                                                                                                          |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Purpose**       | Show a shop owner the day from first sale to closing                                                                                                                                                                                     |
| **Audience**      | Shops, kiosks, bars and market stalls                                                                                                                                                                                                    |
| **Primary task**  | See that it fits their trade, then install                                                                                                                                                                                               |
| **Hierarchy**     | 1 Title, lead, how to set it up, the tabs. 2 Today screenshot. 3 Eight rows including Bluetooth printing (Android only) and tax (Estimate). 4 The eTIMS and KRA notice. 5 Three screens. 6 Next step to the business and household guide |
| **Key copy**      | "See today's sales and who still owes you." Notice: "Receipts from the app aren't eTIMS tax invoices, and its tax figures are estimates. Check them with KRA before you file."                                                           |
| **States**        | As Personal money                                                                                                                                                                                                                        |
| **Accessibility** | The notice uses an icon and words; colour is not the signal                                                                                                                                                                              |
| **Assets**        | `today`, `sell-keypad`, `close-day`, `people`                                                                                                                                                                                            |
| **Evidence**      | `product.ts` `spaceGuides[product-sellers]`; printing in `features/printing` (Android only); receipt wording in `features/sales`; tax rules marked not verified in `domain/tax/kenyan_rules.dart`                                        |

## 5. For your services `/features/services/` (new)

|                   |                                                                                                                                                             |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Purpose**       | Show freelancers and service businesses the path from hours to payment                                                                                      |
| **Audience**      | Consultants, freelancers, salons, repairs, transport, tutoring                                                                                              |
| **Primary task**  | See billing, withholding tax and multi-currency handled, then install                                                                                       |
| **Hierarchy**     | 1 Title, lead, set-up, tabs. 2 Timesheet screenshot. 3 Eight rows; the v0.6.0 consulting tabs last, marked In testing. 4 Three screens. 5 Next step to help |
| **Key copy**      | "Bill your hours, and know when you've been paid in full."                                                                                                  |
| **States**        | When v0.6.0 reaches Google Play, the last row changes to On Google Play and the tabs line changes to Home, Clients, Work, Invoices and More                 |
| **Accessibility** | As above                                                                                                                                                    |
| **Assets**        | `consulting-timesheet`, `contract-invoice`, `consulting-settlement`, `tax-obligations`                                                                      |
| **Evidence**      | `product.ts` `spaceGuides[service-businesses]` and `[consulting]`; v0.6.0 changes in the app's `CHANGELOG.md`                                               |

This merges today's separate "Service businesses" and "Consulting" groups, because in the app both are a Business space that sells Services.

## 6. Other spaces `/features/spaces/` (new)

|                   |                                                                                                                                                                                                                                                             |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Purpose**       | Explain the five other kinds of space and how sharing really works                                                                                                                                                                                          |
| **Audience**      | Households, chama members and treasurers, landlords, farmers                                                                                                                                                                                                |
| **Primary task**  | Understand what each space does, and that sharing is by files, not live sync                                                                                                                                                                                |
| **Hierarchy**     | 1 Title and lead. 2 Spaces screenshot. 3 Five rows. 4 Notice on what they don't have. 5 How sharing works, in four steps. 6 Next step to sharing help                                                                                                       |
| **Key copy**      | "Keep each kind of money in its own space." Notice: "These spaces use the same tabs as Personal money, with their own categories and summary on Home. There's no tenant list, member register or crop record."                                              |
| **States**        | None beyond the shared ones                                                                                                                                                                                                                                 |
| **Accessibility** | Sharing steps are an ordered list                                                                                                                                                                                                                           |
| **Assets**        | `spaces`                                                                                                                                                                                                                                                    |
| **Evidence**      | Space kinds: `domain/spaces/space.dart`; categories and summaries: `space_categories.dart`, `space_summary.dart`; sharing limits and roles: `share_model.dart`, `share_rules.dart`; merge rule: the sync code's hybrid logical clock (agent audit, Phase 1) |

## 7. Answers and insights `/features/intelligence/` (new)

|                   |                                                                                                                                                                                                                                                         |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Purpose**       | Explain Ask, Insights and the index, and that none of it uses a cloud service                                                                                                                                                                           |
| **Audience**      | Everyone; privacy-minded and technical visitors in particular                                                                                                                                                                                           |
| **Primary task**  | Trust that answers are worked out on the phone                                                                                                                                                                                                          |
| **Hierarchy**     | 1 Title and lead. 2 Ask screenshot. 3 Eight rows. 4 No cloud AI, with rayo and a link to the models. 5 Next step to Ask help                                                                                                                            |
| **Key copy**      | "Answers worked out on your phone."                                                                                                                                                                                                                     |
| **States**        | None beyond the shared ones                                                                                                                                                                                                                             |
| **Accessibility** | "rayo" is explained in the sentence where it appears                                                                                                                                                                                                    |
| **Assets**        | `ask`, `insights`                                                                                                                                                                                                                                       |
| **Evidence**      | Ask and model sizes: `features/ask/model/ask_model_catalogue.dart`, `ask_model_capability.dart`; index thresholds note: `domain/health/health_index.dart`; Your year window: `features/wrapped`; on-phone learning: privacy policy 2.8, "Model updates" |

## 8. Privacy `/privacy/` (same URL)

|                   |                                                                                                                                                                                                                                                        |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Purpose**       | Make the promise checkable: what stays, what's sent, how to stop it, how to leave; then the policy                                                                                                                                                     |
| **Audience**      | Everyone; Play reviewers; privacy-minded visitors                                                                                                                                                                                                      |
| **Primary task**  | Find out exactly what leaves the phone                                                                                                                                                                                                                 |
| **Hierarchy**     | 1 "What leaves your phone", lead, policy version and date. 2 What stays. 3 The table of nine things the app sends. 4 Leave whenever you like. 5 The full policy, unchanged, in the Reading layout                                                      |
| **Key copy**      | "What leaves your phone." "Very little. Your messages and records stay on your phone, encrypted. Below is everything the app does send, when it sends it, and how to turn it off."                                                                     |
| **Desktop**       | The table shows five columns                                                                                                                                                                                                                           |
| **Mobile**        | Each row stacks as label and value pairs, with the row name as a heading                                                                                                                                                                               |
| **States**        | `#` links to policy sections keep working. The table rows come from `data/network.ts`, so the policy and the table can't drift apart                                                                                                                   |
| **Accessibility** | A real table with header cells; on phones the labels come from the headers                                                                                                                                                                             |
| **Assets**        | None                                                                                                                                                                                                                                                   |
| **Evidence**      | Policy 2.8 text; update check always on outside F-Droid: `features/app_status/application/update_check_choice.dart`; settings names: `profile_screen.dart` (Privacy, Update automatically), "Count this phone in monthly totals" in the Privacy screen |

**To verify before build:** the policy says exchange rates come from a public service, while the Phase 1 code audit found the rates feed works only if the build sets a rates URL. The Play build's setting decides which is true.

## 9. Get the app `/install/` (same URL)

|                   |                                                                                                                                                                                                       |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Purpose**       | Install from Google Play and grant message access, with other ways folded away                                                                                                                        |
| **Audience**      | Anyone ready to install; people sent here by the app                                                                                                                                                  |
| **Primary task**  | Install from Google Play                                                                                                                                                                              |
| **Hierarchy**     | 1 Title, lead, Get it on Google Play, version line. 2 Three steps to allow messages. 3 Updating and Still stuck. 4 "Other ways to install", closed by default                                         |
| **Key copy**      | "Get Pesa Clarity." "On Android, get it from Google Play. Play installs it and keeps it up to date, so there's nothing more to do."                                                                   |
| **States**        | Opening `/install/#download` or `/install/#xiaomi` opens the folded section and scrolls to the anchor, as now. Without JavaScript, the anchors land on the summary and the section opens with one tap |
| **Accessibility** | `details` and `summary` keep native keyboard and screen reader behaviour                                                                                                                              |
| **Assets**        | The Google Play badge or button, as now                                                                                                                                                               |
| **Evidence**      | `product.ts` `playBuild`; app links: `pesaclarity-app/lib/src/config/links.dart`                                                                                                                      |

## What changed from Phase 1

- **Screenshots are already from the Play build.** `screens-source.json` pins them to `v0.5.26`, so decision 4 needs no work.
- **The privacy policy is at version 2.8**, not 2.4 as Phase 1 assumed from ADR 0024.

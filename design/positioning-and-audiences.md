# Positioning, audiences and journeys

## Positioning

**Promise** (from BRAND.md, unchanged): your money, made clear, without giving your data away.

**One-line description**, for the home page, store listing and social cards:

> Pesa Clarity reads your M-Pesa and bank messages on your phone and tells you what you can spend today. It's free, has no ads, and your data stays on your phone.

**What makes it different**, in the order the site should prove it:

1. **It answers, it doesn't just record.** One plain figure first ("You can spend 903 today"), and the detail one tap deeper.
2. **Your data stays on your phone.** Records are encrypted on the phone. The site lists everything the app sends, when, and how to turn it off.
3. **It fits how Kenyans actually handle money.** M-Pesa first, Fuliza, two lines, a shop, a chama, a household, rent, a farm, each kept apart.
4. **It's free and open, for good.** No ads, no paywall, no investors. Gifts unlock nothing (ADR 0015). The code is AGPL-3.0.

**What we don't say:** that it is a bank, a lender, an adviser or a tax service; that it saves people money (there's no evidence yet); that it has users, partners, audits or reviews it doesn't have; or that it supports Kiswahili, iPhone or F-Droid as released products.

### Proof for each claim

| Claim                         | Proof on the site                                                                 |
| ----------------------------- | --------------------------------------------------------------------------------- |
| It answers                    | The home demo, with a real message turned into rows and one figure                |
| Your data stays on your phone | The "What leaves your phone" table on /privacy/, and the code on GitHub           |
| It fits Kenyan money          | The named providers, and the per-space pages with real screens                    |
| Free and open                 | The licence, the source links, and /sponsor/ explaining gifts that unlock nothing |

## Audiences

There is no user research yet (the docs repo has an interview guide and a scoring template, no findings). These audiences come from the spec and the app's space kinds. Treat them as assumptions to test.

| Audience                               | What they want to know first                        | Main pages                            |
| -------------------------------------- | --------------------------------------------------- | ------------------------------------- |
| **Someone managing their own money**   | Can I spend today? Where did it go? Is it safe?     | Home, /features/personal/, /privacy/  |
| **A shop or kiosk owner**              | What did I sell today, and who owes me?             | /features/retail/, /install/          |
| **A freelancer or consultant**         | Have I billed my hours, and was I paid in full?     | /features/services/                   |
| **A chama treasurer or a household**   | Can we all see the same numbers?                    | /features/spaces/, help on sharing    |
| **A landlord or farmer**               | Is this property or farm making money?              | /features/spaces/                     |
| **A privacy-minded or technical user** | What leaves the phone, and can I check the code?    | /privacy/, /security/, /open-source/  |
| **A contributor**                      | How is it built, and where can I help?              | /open-source/, /docs/, /contributors/ |
| **A supporter or partner**             | Is this real, who runs it, and where does money go? | /about/, /impact/, /sponsor/          |

People reading on a low-end Android phone over mobile data are the default case, not an edge case. Every page must work there first.

## Journeys

Each journey names the page someone lands on, what they need to see, and where they go next. A journey that ends without an obvious next step is a bug.

### 1. "Can this help me?" (personal money)

1. Lands on **Home** from a search, a link or the Play listing.
2. Sees the one-line description and the demo: a message becomes rows, and rows become "Safe to spend today".
3. Wonders whether it's safe. **"What leaves your phone"** is one link away, beside the main button.
4. Goes to **/install/**, or to Google Play directly.

### 2. "Will it work for my shop?"

1. Lands on **Home** and picks **For your shop** from the question rows, or arrives at **/features/retail/** from search.
2. Reads the ruled list of what it does, each with its status in words (Live, Android only, Estimate).
3. Sees one real screen, Sales today.
4. Checks the limits: receipts aren't eTIMS tax invoices, and tax figures are estimates.
5. Installs, or opens help on setting up a business space.

### 3. "Is my data safe?"

1. Lands on **/privacy/** from Home, the header or the app.
2. Reads the summary first: what stays on the phone, then the table of everything the app sends, each with its default and how to turn it off.
3. Goes deeper to **/security/** (encryption, pinned certificates, reproducible builds), or reads the full policy below on the same page.

### 4. "Where did my money go?" (before installing)

1. Lands on **/analyse/** or a Learn guide from search.
2. Opens a statement in the browser and sees the breakdown. Nothing is uploaded.
3. Sees what the app adds beyond one statement, and installs.

### 5. "I need help with the app"

1. Comes from the app or a search to **/help/**.
2. Searches, or picks a topic.
3. Reads one article that ends with a related article and a way to report a problem.

### 6. "I want to contribute"

1. Lands on **/open-source/** from GitHub or the footer.
2. Reads how the parts fit: app, parser packs, rayo, models, server, website.
3. Picks a repository, then reads **/docs/** and the contributing guide.

### 7. "Should I support this?"

1. Lands on **/sponsor/** or **/about/**.
2. Reads who runs the project, what gifts pay for, and that gifts unlock nothing.
3. Gives through the giving page, or contributes instead.

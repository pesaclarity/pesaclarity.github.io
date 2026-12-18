# Editorial style guide

This guide is for everyone who writes for the website. It follows BRAND.md and `brand/ui-rules.md` in `pesaclarity/docs`; where they disagree with this file, they win.

## Voice

Plain, calm, specific. Write the way a careful friend who understands money would explain it: no jargon, no hype, no alarm.

- **Answer first.** Lead with the answer or the number, then the detail. "You can spend 903 today" comes before how it's worked out.
- **Calm about money problems.** No shaming, no "Oops!", no alarm. Debt, overspending and missed bills are normal situations with next steps.
- **Honest about privacy.** Say exactly what leaves the phone, when, and how to turn it off. Never "we take your privacy seriously".
- **Specific over impressive.** "Reads M-Pesa and KCB messages in full" beats "Supports all major Kenyan banks".

## Language

- **Kenyan English with British spelling**: organisation, licence (noun), license (verb), colour, analyse, centre, programme, behaviour, cheque. _(Decision 3, assumed.)_
- **No Swahili or Sheng terms in copy** (BRAND.md). Product and place names stay as they are: M-Pesa, Fuliza, Pochi la Biashara, Paybill, Till, KRA, eTIMS, chama.
- "Chama" may be used in prose beside "savings group", because that's what people call it. The app's name for the space is **Savings group**.
- Quoted standards keep their own spelling, such as the Contributor Covenant in the Code of Conduct.

## Sentences

- **Write full sentences.** Never chain short fragments with full stops ("One week. Three messages. Zero effort."). If it needs a full stop, it needs a verb.
- Keep sentences short, but let them run when the thought does. Two clear sentences beat one long one; one natural sentence beats three clipped ones.
- Use contractions: it's, you'll, don't, can't. They read as human.
- Address the reader as "you". The project is "we" only where a person or the project acts ("We can't see your backups").
- Active voice. "The app reads your messages", not "Messages are read".

## Headings and labels

- **Sentence case** everywhere: "What leaves your phone", not "What Leaves Your Phone".
- **A heading states its point.** "Your records stay on your phone" beats "Data storage".
- No uppercase eyebrows above headings. Use breadcrumbs where location matters.
- Buttons say what happens: "Get it on Google Play", "Open a statement", "Read the policy". Not "Learn more" or "Click here".
- Link text makes sense on its own, because screen readers list links out of context.

## Names

- **Pesa Clarity**, two words, both capitalised, everywhere people read it, including titles, alt text and social cards. Joined forms (`pesaclarity`) only in identifiers, URLs and code.
- Feature and screen names match the app exactly, with the app's capitalisation. Use [glossary.md](glossary.md).
- Bold a screen or button name in help steps: "Open **Profile** and tap **Backup and restore**". Use › for a path: "Profile › Privacy".

## Money and numbers

- Currency: **KES 1,250**, with a space and a comma for thousands. Not Ksh, Kshs or /=, except inside a quoted M-Pesa message, which keeps its own format.
- In a list or table of amounts, the code goes on the first figure or in the column heading, not on every row, as the app does.
- **Money in** takes a "+" and the success colour. **Money out** stays in the normal text colour. **Red never marks an expense.** Below zero is shown with a minus sign and a label, never colour alone.
- Figures in copy are tabular (Space Grotesk with even-width figures).
- Numbers: words for one to nine in prose, figures for 10 and above, and always figures for money, dates, percentages and versions.
- Percentages: "20%", no space.
- **Sample figures are always made up** and marked once near them: "Sample figures." Never use real messages, statements, names or phone numbers.

## Dates and versions

- Dates: **17 December 2026**; short form **17 Dec 2026** in tables. No ordinals ("17th") and no numeric dates (17/12/26) in copy.
- Times: 7:42 pm.
- Versions: "version 0.5.26" in prose, "v0.5.26" in tables and release notes.

## Claims

Every product claim must be true of the build on Google Play today.

| Situation                       | How to say it                                                          |
| ------------------------------- | ---------------------------------------------------------------------- |
| On Google Play                  | State it plainly. No label needed in prose; "On Google Play" in lists  |
| Only in test builds             | "In testing", and never in a headline or the home page hero            |
| Shown in the app as coming soon | "Planned" or "Not available yet", only where someone would look for it |
| Android only                    | Say so beside the feature: "Android only"                              |
| An estimate                     | "Estimate" and what to check it against: "to check with KRA"           |
| Not built                       | Don't mention it                                                       |

Never write: testimonials, user counts, download counts, savings figures, partners, endorsements, audits or awards that don't exist; "AI-powered"; "bank-grade security"; "military-grade encryption"; "100% secure"; "always", "never" or "guaranteed" about things we can't guarantee.

## Giving

- Gifts are thanked, never asked for with urgency or guilt. No "Time is running out", no countdowns, no "only 3 days left".
- Always say that a gift unlocks nothing and that every feature stays free.

## Accessibility in copy

- Alt text says what the image shows and why it matters, in one or two sentences: "Home screen showing Safe to spend today, KES 903, with about 846 a day for six days." Decorative images get empty alt text.
- Never rely on colour words alone ("the red button"). Name the thing.
- Explain an abbreviation the first time on a page: "Turnover Tax (TOT)". KRA and M-Pesa need no explanation.
- Keep instructions in the order they happen, one action per step.

## Words to use and avoid

| Use                 | Avoid                                         |
| ------------------- | --------------------------------------------- |
| money in, money out | inflows, outflows, transactions (in headings) |
| messages            | SMS data, notifications                       |
| on your phone       | on-device, locally, at the edge               |
| encrypted           | secured, protected (when you mean encrypted)  |
| space               | workspace, profile, account (for a space)     |
| check               | verify, validate                              |
| free                | freemium, free forever                        |
| estimate            | calculation (for tax)                         |
| Get the app         | Download now, Sign up                         |
| report a problem    | submit a ticket                               |

## Checklist before publishing

1. Every feature named is in the Play build, or carries its status in words.
2. Names match [glossary.md](glossary.md).
3. No fragments with full stops; every heading is sentence case and states its point.
4. Sample figures are marked, and none come from real data.
5. Guides show their author, sources and review date.
6. Links make sense out of context; images have alt text.

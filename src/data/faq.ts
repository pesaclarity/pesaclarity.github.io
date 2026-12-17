/**
 * The practical FAQ (/faq/), checked against the Google Play build
 * (product.ts `playBuild`). Answers are plain text; links go in `links`.
 */
import { playBuild } from "./product";

export interface Faq {
  id: string;
  q: string;
  a: readonly string[];
  links?: readonly { href: string; label: string }[];
}

export interface FaqGroup {
  id: string;
  title: string;
  items: readonly Faq[];
}

export const faqGroups: readonly FaqGroup[] = [
  {
    id: "imports",
    title: "Getting your money in",
    items: [
      {
        id: "how-it-reads",
        q: "How does it get my transactions?",
        a: [
          "On Android it reads the M-Pesa and bank SMS already on your phone, from the senders you tick, and then each new one as it arrives. It keeps the amount, date, fee, balance and payee, and throws the message text away.",
          "You can also add a transaction yourself with the + button.",
        ],
        links: [
          {
            href: "/help/reading-messages/how-messages-are-read/",
            label: "How messages are read",
          },
        ],
      },
      {
        id: "statements",
        q: "Can I import past months?",
        a: [
          "Yes, from an M-Pesa statement PDF, including one with a password. It fills gaps and checks your balance. This is in the Google Play build; the F-Droid build cannot read PDFs.",
          "Bank statements are planned: the app says so if you choose one.",
        ],
        links: [
          {
            href: "/help/reading-messages/import-a-statement/",
            label: "Import a statement",
          },
          { href: "/analyse/", label: "Statement analyser (in your browser)" },
        ],
      },
      {
        id: "wrong",
        q: "What if a message is read wrongly or not at all?",
        a: [
          "A message the app does not know yet goes to Messages to check, with the amount and payee suggested. You confirm or fix it once, and messages worded the same way are read that way after. You can fix any transaction, and move one that landed in the wrong space.",
        ],
        links: [
          {
            href: "/help/reading-messages/messages-to-check/",
            label: "Messages to check",
          },
          { href: "/help/wrong-amount/", label: "Fixing a wrong amount" },
        ],
      },
    ],
  },
  {
    id: "sms",
    title: "SMS permission",
    items: [
      {
        id: "why-sms",
        q: "Why does it ask to read my SMS?",
        a: [
          "Banks and M-Pesa tell you about your money by SMS, so reading those messages is how the app knows what came in and went out without a bank login. Before Android asks, the app explains what it reads and why, and you can choose Do this later.",
          "Google reviews this permission for SMS-based money management apps before allowing it on Play.",
        ],
      },
      {
        id: "chats",
        q: "Will it read my personal messages or codes?",
        a: [
          "No. It reads only messages from the banks and wallets you tick in My accounts. Everything else is skipped, and it never sends an SMS: it does not have that permission.",
        ],
      },
      {
        id: "without-sms",
        q: "Can I use it without the SMS permission?",
        a: [
          "Yes. Add transactions yourself and import M-Pesa statements. It just won't read new messages on its own. You can allow it later from My accounts.",
        ],
      },
    ],
  },
  {
    id: "privacy",
    title: "Privacy",
    items: [
      {
        id: "who-sees",
        q: "Who sees my money?",
        a: [
          "Only you. Your messages are read on your phone and your records are kept there, encrypted. Your transactions never reach our server. No account is needed.",
        ],
        links: [{ href: "/privacy/", label: "Privacy policy" }],
      },
      {
        id: "internet",
        q: "Does it use the internet at all?",
        a: [
          "It works offline. When online, the Google Play build checks once a day for an update and for notices, sending a random monthly token so we can count phones, not people (Profile › Privacy: Count this phone in monthly totals, which you can turn off). The Google Play build also checks for small code fixes between releases.",
          "Crash reports are sent only if you say yes. Backups, the larger Ask model and Firefly III use the internet only if you turn them on. The F-Droid build does not count phones unless you turn it on.",
        ],
        links: [{ href: "/security/", label: "Security" }],
      },
      {
        id: "ads",
        q: "Are there ads, trackers or analytics?",
        a: ["No. None in the app and none on this website."],
      },
    ],
  },
  {
    id: "providers",
    title: "Banks, wallets and phones",
    items: [
      {
        id: "which",
        q: "Which banks and wallets does it read?",
        a: [
          "M-Pesa (including Fuliza, M-Shwari, Ziidi and Pochi la Biashara), Airtel Money, KCB, Equity, Co-operative Bank, Standard Chartered, I&M, NCBA Loop and Etica Capital, in Kenya. Some read only certain messages on their own; the rest you check once.",
        ],
        links: [
          { href: "/features/#works-with", label: "What each one reads" },
        ],
      },
      {
        id: "two-lines",
        q: "I have two M-Pesa lines. Does that work?",
        a: [
          "Yes. The app keeps the two lines apart, by the SIM a message came to or the balance it shows, and asks if it cannot tell.",
        ],
      },
      {
        id: "phones",
        q: "Which phones does it run on?",
        a: [
          `Android ${playBuild.minAndroid} and up, from Google Play. An F-Droid build without Google services is on the install page.`,
          "iPhone is in testing: an unsigned build you install yourself with SideStore or AltStore. An iPhone app cannot read your SMS, so a Shortcuts automation passes each new bank or M-Pesa message to the app, and you can paste ones it missed. It is not on the App Store yet.",
        ],
        links: [{ href: "/install/", label: "Other ways to install" }],
      },
      {
        id: "countries",
        q: "Does it work outside Kenya?",
        a: [
          "You can count in another currency and keep accounts in several, but the message rules are for Kenyan banks and wallets only.",
        ],
      },
    ],
  },
  {
    id: "backup",
    title: "Backup and export",
    items: [
      {
        id: "backup",
        q: "How do I back up, or move to a new phone?",
        a: [
          "Back up to a .pcbackup file in a folder you choose, or share a copy. It is encrypted on your phone, so only you can open it. Restore it on the new phone. Backing up to Google Drive is planned.",
        ],
        links: [{ href: "/help/backups/", label: "Backups and restore" }],
      },
      {
        id: "export",
        q: "Can I get my data out?",
        a: [
          "Yes. Export transactions as CSV, Excel or PDF from Activity, make reports from Insights, or send your transactions to your own Firefly III server.",
        ],
      },
      {
        id: "delete",
        q: "Can I delete everything?",
        a: [
          "Yes: Delete all my data, under Spaces. You can also clear one space, all of it or a date range.",
        ],
        links: [
          {
            href: "/help/privacy-controls/delete-all-your-data/",
            label: "Delete all your data",
          },
        ],
      },
    ],
  },
  {
    id: "cost",
    title: "Cost and code",
    items: [
      {
        id: "free",
        q: "Is it really free?",
        a: [
          "Yes, every feature, for everyone, with no ads. You can give if you want to; giving never unlocks anything.",
        ],
        links: [{ href: "/sponsor/", label: "Sponsor" }],
      },
      {
        id: "open",
        q: "Can I see the code?",
        a: [
          "Yes. The app, the message rules and this website are open source under AGPL-3.0 on GitHub.",
        ],
        links: [{ href: "/docs/", label: "Developer docs" }],
      },
    ],
  },
];

/** The questions the help centre shows first. */
export const topFaqs: readonly Faq[] = [
  "who-sees",
  "why-sms",
  "which",
  "phones",
  "backup",
  "free",
].map((id) => faqGroups.flatMap((g) => g.items).find((f) => f.id === id)!);

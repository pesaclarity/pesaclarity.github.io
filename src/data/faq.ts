/**
 * The practical FAQ (/faq/), checked against the Google Play build
 * (product.ts `playBuild`). Answers are plain text; links go in `links`.
 */
import { playBuild, providers } from "./product";

/** "a, b and c". */
const list = (xs: readonly string[]) =>
  xs.length < 2
    ? xs.join("")
    : `${xs.slice(0, -1).join(", ")} and ${xs.at(-1)}`;

// The banks and wallets, from `providers`, so the answer can't fall behind.
const providerNames = providers.map((p) =>
  p.name === "M-Pesa"
    ? "M-Pesa (including Fuliza, M-Shwari, Ziidi and Pochi la Biashara)"
    : p.name,
);
const fullCoverage = providers
  .filter((p) => p.coverage === "full")
  .map((p) => p.name);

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
    title: "Getting your transactions in",
    items: [
      {
        id: "how-it-reads",
        q: "How does it get my transactions?",
        a: [
          "On Android, the app reads the M-Pesa and bank messages that are already on your phone, but only from the senders you pick, and then reads each new one as it arrives. It keeps the amount, date, fee, balance and who it was paid to, and throws the rest of the message away.",
          "If something didn't come by SMS, you can add it yourself with the + button.",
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
          "Yes, you can import an M-Pesa statement PDF, even one with a password. The app uses it to fill in anything it missed and to check that your balance adds up. This works in the Google Play version, but the F-Droid version can't read PDFs.",
          "Bank statements aren't supported yet. They're planned, and the app tells you so if you pick one.",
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
          "When a message is worded in a way the app hasn't seen before, it goes to Messages to check with its best guess at the amount and payee. You confirm or correct it once, and from then on messages worded the same way are read correctly.",
          "You can also edit any transaction at any time, or move it if it landed in the wrong space.",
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
          "Your bank and M-Pesa already tell you about every payment by SMS, so reading those messages is how the app knows what came in and went out without ever needing your bank login. Before Android shows the permission prompt, the app explains what it will read and why, and you can tap Do this later if you'd rather wait.",
          "Google reviews apps that ask for this permission and only allows it on Play for money management apps like this one.",
        ],
      },
      {
        id: "chats",
        q: "Will it read my personal messages or codes?",
        a: [
          "No. It only reads messages from the banks and wallets you pick in My accounts and skips everything else, including your chats and one-time codes. It also can't send SMS, because it doesn't have that permission.",
        ],
      },
      {
        id: "without-sms",
        q: "Can I use it without the SMS permission?",
        a: [
          "Yes. You can add transactions yourself and import M-Pesa statements, and the app works the same way, except that new messages won't come in on their own. You can turn the permission on later from My accounts.",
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
          "Only you, unless you choose otherwise. Your messages are read on your phone and your records stay there, encrypted, so your transactions never reach our server. If you share a space, the people in it see that space. If you turn on Firefly III sync, your transactions go to the server you choose. You don't even need an account to use the app.",
        ],
        links: [{ href: "/privacy/", label: "Privacy policy" }],
      },
      {
        id: "internet",
        q: "Does it use the internet at all?",
        a: [
          "Everything works offline. When you're online, the Google Play version checks once a day for updates and notices, and also picks up small fixes between releases. That daily check carries a random number that changes every month, so we can count how many phones use the app without knowing who you are. You can turn that off in Settings › Privacy and security › Privacy, under Count this phone in monthly totals.",
          "It also downloads exchange rates when it opens, at most every 12 hours. That request carries only your base currency's code.",
          "Crash reports are only sent if you say yes each time. Backups, the larger Ask model and Firefly III only go online if you turn them on. The F-Droid version on our download page checks and counts like the Google Play version, and you can switch the count off the same way.",
        ],
        links: [{ href: "/security/", label: "Security" }],
      },
      {
        id: "ads",
        q: "Are there ads, trackers or analytics?",
        a: ["No, there are none in the app and none on this website."],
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
          `In Kenya, it reads ${list(providerNames)}.`,
          `${list(fullCoverage)} messages are read in full. For the rest, the app asks you to check some or all of their messages once, and after that it reads the same wording on its own.`,
        ],
        links: [
          { href: "/features/#works-with", label: "What each one reads" },
        ],
      },
      {
        id: "two-lines",
        q: "I have two M-Pesa lines. Does that work?",
        a: [
          "Yes. The app keeps the two lines apart using the SIM each message arrived on or the balance it shows, and asks you if it can't tell.",
        ],
      },
      {
        id: "phones",
        q: "Which phones does it run on?",
        a: [
          `Any Android phone on Android ${playBuild.minAndroid.replace(/\.0$/, "")} or newer can install it from Google Play. If you'd rather avoid Google services, there's an F-Droid version on the install page.`,
          "The iPhone version is still in testing and isn't on the App Store yet, so you install it yourself with SideStore or AltStore. iPhones don't let apps read SMS, so a Shortcuts automation passes each new bank or M-Pesa message to the app, and you can paste in any it missed.",
        ],
        links: [{ href: "/install/", label: "Other ways to install" }],
      },
      {
        id: "countries",
        q: "Does it work outside Kenya?",
        a: [
          "You can count in another currency and keep accounts in several, but the app only knows how to read messages from Kenyan banks and wallets for now.",
        ],
      },
    ],
  },
  {
    id: "backup-and-export",
    title: "Backup and export",
    items: [
      {
        id: "backup",
        q: "How do I back up, or move to a new phone?",
        a: [
          "Make a backup file in a folder you choose, or share a copy somewhere safe, then restore it on your new phone. The file is encrypted on your phone before it's saved, so only you can open it. Backing up straight to Google Drive is planned but not available yet.",
        ],
        links: [{ href: "/help/backups/", label: "Backups and restore" }],
      },
      {
        id: "export",
        q: "Can I get my data out?",
        a: [
          "Yes. You can export your transactions as CSV, Excel or PDF from Activity, make reports from Insights, or send everything to your own Firefly III server.",
        ],
      },
      {
        id: "delete",
        q: "Can I delete everything?",
        a: [
          "Yes. Go to Spaces and tap Delete all my data. You can also clear a single space, either all of it or just a date range.",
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
          "Yes. Everything that runs on your phone is free for everyone, for good, with no ads. Features that run on our servers, such as syncing a shared space through our server or backing up to our vault, will need a yearly licence when they open. You can support the project if you'd like to, but giving never unlocks anything extra.",
        ],
        links: [{ href: "/sponsor/", label: "Support and funding" }],
      },
      {
        id: "open",
        q: "Can I see the code?",
        a: [
          "Yes. The app, the message rules and this website are all open source under AGPL-3.0, and you can read the code on GitHub.",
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

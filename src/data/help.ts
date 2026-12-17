/**
 * The help centre's topics. Articles are Markdown files in
 * src/content/help/<topic>/<article>.md, written from the app's own screens
 * (button names as the app shows them).
 */
export interface HelpTopic {
  id: string;
  title: string;
  body: string;
}

export const helpTopics: readonly HelpTopic[] = [
  {
    id: "getting-started",
    title: "Getting started",
    body: "How to set it up, which download to pick, how to find your way around and how currencies work.",
  },
  {
    id: "reading-messages",
    title: "Reading your messages",
    body: "Which messages the app reads, how it works on iPhone, importing statements and the messages it asks you to check.",
  },
  {
    id: "ask",
    title: "Ask",
    body: "Ask a question about your money and get the answer worked out on your phone.",
  },
  {
    id: "spaces",
    title: "Spaces",
    body: "Keep personal, business, household and other money apart, each in its own Space.",
  },
  {
    id: "business",
    title: "Business",
    body: "Record sales, keep track of stock and people who owe you, and close the day.",
  },
  {
    id: "backups",
    title: "Backups and restore",
    body: "Make backups only you can open, and move everything to a new phone.",
  },
  {
    id: "privacy-controls",
    title: "Privacy controls",
    body: "Lock the app, choose whether to help improve it, connect Firefly III and delete your data.",
  },
  {
    id: "wrong-amount",
    title: "Fixing a wrong amount",
    body: "What to do when an amount, a payee or a balance looks wrong.",
  },
];

export const helpTopic = (id: string) => helpTopics.find((t) => t.id === id);

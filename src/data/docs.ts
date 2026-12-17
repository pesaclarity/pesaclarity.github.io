/**
 * The developer docs' sections. Their pages are copied from each
 * repository by tool/sync-sources.mjs (listed in tool/sources.json) into
 * src/content/docs/<section>/.
 */
export interface DocSection {
  id: string;
  title: string;
  /** The section's name in the side navigation, when shorter. */
  short?: string;
  body: string;
  /** Where its pages come from, as shown on the card. */
  sources: readonly string[];
}

export const docSections: readonly DocSection[] = [
  {
    id: "app",
    title: "How the app works",
    body: "How an SMS becomes a daily plan, all on the phone. It covers the repositories, the speed budget, and how the app reads and sorts money.",
    sources: ["pesaclarity-app/docs", "docs"],
  },
  {
    id: "parser-packs",
    title: "Write a parser pack",
    short: "Parser packs (ujumbe)",
    body: "Add your bank by writing a pack.yaml with named groups and synthetic samples, then pass the checks every pack must meet.",
    sources: ["ujumbe-parsers"],
  },
  {
    id: "rayo",
    title: "rayo",
    body: "The small on-device runtime written in plain C, for C, Dart and Flutter. It covers getting started, the C and Dart API references, the converter and file format, small language models, performance and licensing.",
    sources: ["rayo/docs"],
  },
  {
    id: "ml",
    title: "ML and privacy",
    body: "The models behind the message reader and Ask, the limits differential privacy sets on them, and the privacy audit.",
    sources: ["pesaclarity-ml/docs"],
  },
  {
    id: "server",
    title: "Server API (ngome)",
    short: "Server (ngome)",
    body: "How sign-in, the encrypted backup vault, update notices and secure aggregation of model updates work, and how the server is deployed.",
    sources: ["pesaclarity-backend/docs"],
  },
  {
    id: "security",
    title: "Security model",
    body: "How to report a vulnerability, which certificate authorities are pinned, and the plan for federated learning.",
    sources: [".github/SECURITY.md", "docs"],
  },
  {
    id: "verify",
    title: "Verify a reproducible build",
    short: "Verify a build",
    body: "How to rebuild the F-Droid APK from source and compare it with the release, and how releases are made.",
    sources: ["pesaclarity-app/docs"],
  },
  {
    id: "contribute",
    title: "Contribute",
    body: "What every contribution needs, the code of conduct, and the checks that run before you push.",
    sources: [".github/CONTRIBUTING.md"],
  },
];

export const docSection = (id: string) => docSections.find((s) => s.id === id);

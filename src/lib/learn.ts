import { getCollection, type CollectionEntry } from "astro:content";
import { withBase } from "./paths";
import type { NavItem } from "../layouts/Article.astro";

export type LearnArticle = CollectionEntry<"learn">;

export const learnUrl = (a: LearnArticle) => withBase(`/learn/${a.id}/`);

/** The pathways, in the order the Learn page shows them. */
export const pathways = [
  {
    id: "personal",
    title: "Personal finances",
    lead: "Budgeting when pay changes, saving for the unexpected, and handling debt.",
  },
  {
    id: "independent",
    title: "Independent work",
    lead: "Pricing your time, getting paid, and keeping work money apart.",
  },
  {
    id: "business",
    title: "Small business",
    lead: "Profit, stock and cash for a shop, stall or small firm.",
  },
] as const;

const rank = (a: LearnArticle) =>
  a.data.kind === "lesson"
    ? pathways.findIndex((p) => p.id === a.data.pathway)
    : pathways.length;

/** Every Learn article: lessons by pathway, then the guides. */
export async function learnArticles() {
  const all = await getCollection("learn");
  return all.sort((a, b) => rank(a) - rank(b) || a.data.order - b.data.order);
}

/** The Learn navigation: every article. */
export function learnNav(
  articles: readonly LearnArticle[],
  current?: string,
): NavItem[] {
  return articles.map((a) => ({
    label: a.data.title,
    href: learnUrl(a),
    current: a.id === current,
  }));
}

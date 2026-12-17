import { getCollection, type CollectionEntry } from "astro:content";
import { withBase } from "./paths";
import type { NavItem } from "../layouts/Article.astro";

export type LearnArticle = CollectionEntry<"learn">;

export const learnUrl = (a: LearnArticle) => withBase(`/learn/${a.id}/`);

/** Every Learn article, in order. */
export async function learnArticles() {
  const all = await getCollection("learn");
  return all.sort((a, b) => a.data.order - b.data.order);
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

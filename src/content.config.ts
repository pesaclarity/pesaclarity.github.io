import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

/**
 * Developer docs, copied from each repository by tool/sync-sources.mjs.
 * Do not edit them here: change them in their own repository.
 */
const docs = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/docs" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    section: z.string(),
    order: z.number(),
    repo: z.string(),
    path: z.string(),
    commit: z.string().regex(/^[0-9a-f]{40}$/),
    source: z.url(),
    edit: z.url(),
  }),
});

/** Help articles, written for this site from the app's own screens. */
const help = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/help" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    order: z.number(),
    updated: z.coerce.date(),
    /** An app screen to show after the first steps, by its key in site.ts. */
    screen: z.string().optional(),
    screenCaption: z.string().optional(),
    /** The app version the steps were last checked against, such as 0.5.26. */
    appVersion: z.string().optional(),
  }),
});

/**
 * Learn: worked examples tied to the app's own screens, with made-up
 * figures. The sums follow the Google Play build (data/product.ts).
 */
const learn = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/learn" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    order: z.number(),
    updated: z.coerce.date(),
    /** The question the example answers, on the Learn page. */
    question: z.string(),
    /**
     * A lesson teaches a money skill and doesn't need the app; a guide
     * explains a figure the app shows.
     */
    kind: z.enum(["lesson", "guide"]).default("guide"),
    /** The pathway a lesson belongs to. */
    pathway: z.enum(["personal", "independent", "business"]).optional(),
    /** What a reader can do after the lesson, shown above it. */
    objectives: z.array(z.string()).default([]),
    /** Minutes the lesson takes, exercise included. */
    minutes: z.number().optional(),
    /** When it first appeared. */
    published: z.coerce.date().optional(),
    /** A qualified reviewer's name and role. Lessons without one say so. */
    reviewedBy: z.string().optional(),
    /** Who wrote it, shown under the title. */
    author: z.string().default("The Pesa Clarity team"),
    /** The app version the sums were last checked against, such as 0.5.26. */
    appVersion: z.string().optional(),
    /**
     * Where any fee, rate or rule comes from. A guide that uses none says
     * so in `sourceNote`.
     */
    sources: z
      .array(z.object({ label: z.string(), href: z.url().optional() }))
      .default([]),
    sourceNote: z
      .string()
      .default(
        "No outside fees, rates or rules are used in this guide. The figures are examples.",
      ),
  }),
});

export const collections = { docs, help, learn };

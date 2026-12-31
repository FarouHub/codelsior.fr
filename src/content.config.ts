import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const postCollection = defineCollection({
	loader: glob({ pattern: "**/*.md", base: "./src/content/post" }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		dateFormatted: z.string(),
		draft: z.boolean().default(false),
		// Slugs des services (src/collections/services.ts) auxquels l'article
		// est rattaché : il est alors listé sur leurs landings.
		services: z.array(z.string()).default([]),
	}),
});

export const collections = {
	post: postCollection,
};

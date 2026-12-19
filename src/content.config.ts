import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const episodes = defineCollection({
  loader: glob({
    base: './src/episodes',
    pattern: '*.md',
    generateId: ({ entry }) => {
      // Preserve Eleventy's page.fileSlug for existing episode filenames.
      const filename = entry.slice(0, -3);
      const slug = filename.match(/\d{4}-\d{2}-\d{2}-(.*)/)?.[1] ?? filename;
      return slug === 'index' ? 'episodes' : slug;
    },
  }),
  schema: z.object({
    title: z.string().optional(),
    status: z.string().optional(),
    publishDate: z.union([z.string(), z.number(), z.date()]).optional(),
    excerpt: z.string().optional(),
    guest: z.string().optional(),
    contentNote: z.string().optional(),
    watchUrl: z.string().optional(),
    listenUrl: z.string().optional(),
    transcriptUrl: z.string().optional(),
  }),
});

export const collections = { episodes };

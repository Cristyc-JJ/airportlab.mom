import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const wiki = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/wiki' }),
  schema: z.object({
    title: z.string(),
    h1: z.string(),
    description: z.string(),
    category: z.enum(['basics', 'lines', 'plans', 'protocols', 'guides']),
    categoryLabel: z.string(),
    keyword: z.string(),
    summary: z.string(),
    updatedAt: z.string(),
    sourceType: z.string(),
    sources: z.array(
      z.object({
        label: z.string(),
        url: z.string().optional(),
        note: z.string(),
      })
    ),
    relatedSlugs: z.array(z.string()).default([]),
    faq: z
      .array(
        z.object({
          q: z.string(),
          a: z.string(),
        })
      )
      .default([]),
  }),
});

export const collections = { wiki };

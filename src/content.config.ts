import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.string(),
    lang: z.enum(['zh', 'en']),
    tags: z.array(z.string()).default([]),
    slugId: z.string()
  })
});

export const collections = { articles };

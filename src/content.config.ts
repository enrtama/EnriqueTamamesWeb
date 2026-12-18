import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const experience = defineCollection({
  loader: glob({ base: './src/content/experience', pattern: '*.md' }),
  schema: z.object({
    title: z.string(),
    org: z.string().optional(),
    place: z.string(),
    kind: z.enum(['work', 'education', 'life']),
    start: z.number().int(),
    end: z.number().int().optional(), // omitted = ongoing
    tags: z.array(z.string()).default([]),
  }),
});

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '*.md' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      role: z.string(),
      url: z.url(),
      cover: image(),
      coverAlt: z.string(),
      order: z.number().int(),
    }),
});

export const collections = { experience, projects };

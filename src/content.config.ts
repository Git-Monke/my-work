// src/content.config.ts
import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: ({ image }) => z.object({
    title: z.string(),
    description: z.string(),
    date: z.date()
  }),
});

const quotes = defineCollection({
  type: 'content',
  schema: ({ image }) => z.object({
    quote: z.string(),
    author: z.string()
  }),
});

export const collections = { blog, quotes };

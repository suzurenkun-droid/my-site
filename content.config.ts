import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    excerpt: z.string().optional().nullable(),
    cover: z.string().optional().nullable(),
    draft: z.boolean().optional().nullable(),
  }),
});

const photos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './content/photos' }),
  schema: z.object({
    title: z.string(),
    image: z.string().optional().nullable(),
    place: z.string().optional().nullable(),
    date: z.coerce.date(),
  }),
});

const paintings = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './content/paintings' }),
  schema: z.object({
    title: z.string(),
    image: z.string().optional().nullable(),
    medium: z.string().optional().nullable(),
    size: z.string().optional().nullable(),
    date: z.coerce.date(),
  }),
});

export const collections = { posts, photos, paintings };

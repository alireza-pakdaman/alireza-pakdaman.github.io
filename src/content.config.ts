import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      tagline: z.string(),
      year: z.string(),
      role: z.string().optional(),
      stack: z.array(z.string()),
      featured: z.boolean().default(false),
      order: z.number().default(99),
      repo: z.string().url().optional(),
      link: z.string().url().optional(),
      linkLabel: z.string().default('Visit'),
      /** Accent hue (0-360) used for the card gradient + detail hero. */
      hue: z.number().default(222),
      /** Replaces the gradient on the project page, and on the home page for the first project. */
      poster: image().optional(),
      posterAlt: z.string().default(''),
      /** Without words: on the small card, and in place of the poster on phones. */
      cardImage: image().optional(),
    }),
});

export const collections = { projects };

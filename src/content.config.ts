import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const localized = z.object({ pt: z.string(), en: z.string() });

/**
 * Posts do blog: src/content/blog/<lang>/<slug>.md
 * Use o mesmo <slug> nos dois idiomas para ligar as traduções.
 */
const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

/** Projetos: um único arquivo JSON com textos nos dois idiomas. */
const projects = defineCollection({
  loader: file('./src/content/projects.json'),
  schema: z.object({
    title: z.string(),
    description: localized,
    tags: z.array(z.string()),
    repo: z.url().optional(),
    demo: z.url().optional(),
    /** Repositório privado: mostra o selo em vez do link do código */
    private: z.boolean().default(false),
    featured: z.boolean().default(false),
    order: z.number().default(0),
  }),
});

export const collections = { blog, projects };

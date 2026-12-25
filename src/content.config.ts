import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.enum(['tutorial', 'deep-dive', 'guide', 'note']),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    featured: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    order: z.number().default(99),
    personal: z.boolean().default(false), // true: shown on /projects, false: on /work
    area: z.string().optional(), // the field it belongs to, e.g. "Supply chain"
    diagram: z.enum(['graph', 'sql', 'browser', 'budget', 'react', 'rag', 'net', 'site']).optional(), // see ProjectDiagram.astro
    steps: z.array(z.string()).default([]), // one short point for each step of the diagram
    stats: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
    tech: z.array(z.string()).default([]),
    repo: z.string().url().optional(),
    demo: z.string().url().optional(),
    draft: z.boolean().default(false),
    featured: z.boolean().default(false),
  }),
});

// Short thoughts. A LinkedIn post can live here too, so you keep your own copy.
const notes = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    pubDate: z.coerce.date(),
    linkedin: z.string().url().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts, projects, notes };

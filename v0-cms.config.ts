import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    projects: defineCollection({
      label: 'Projects',
      schema: z.object({
        title: z.string().min(1),
        category: z.string().min(1),
        description: z.string().min(1),
        period: z.string().min(1),
        featured: z.boolean().default(false),
        status: z.enum(['draft', 'published']).default('published'),
        link: fields.url().optional(),
        tags: fields.tags().default([]),
        highlights: z.array(z.string()).default([]),
      }),
    }),
  },
})

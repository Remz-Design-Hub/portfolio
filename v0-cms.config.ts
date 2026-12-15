import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    projects: defineCollection({
      label: 'Projects',
      body: false,
      sortBy: 'order',
      sortOrder: 'asc',
      schema: z.object({
        title: z.string().min(1),
        category: z.enum(['2D Animation', '3D Animation', 'Graphic Design']),
        role: z.string().optional(),
        tools: fields.tags(),
        badge: z.string().optional(),
        summary: fields.textarea(),
        goal: fields.textarea(),
        process: fields.textarea(),
        result: fields.textarea(),
        embedUrl: fields.url().optional(),
        gallery: z.array(z.string().url()).default([]),
        cover: fields.image(),
        order: z.number().default(0),
        status: z.enum(['draft', 'published']).default('published'),
      }),
    }),
    profile: defineCollection({
      label: 'Profile',
      body: false,
      titleField: 'name',
      schema: z.object({
        name: z.string().min(1),
        positioning: z.string(),
        availability: z.string(),
        pitch: fields.textarea(),
        showreelUrl: fields.url(),
        bio: fields.markdown(),
        tools: fields.tags(),
        email: fields.email(),
        facebook: fields.url(),
      }),
    }),
  },
})

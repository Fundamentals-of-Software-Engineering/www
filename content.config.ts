import { defineContentConfig, defineCollection, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    blog: defineCollection({
      type: 'page',
      source: 'blog/**/*.md',
      schema: z.object({
        publishedAt: z.string(),
        published: z.boolean(),
        author: z.string(),
        category: z.string().optional()
      })
    }),
    speaking: defineCollection({
      type: 'page',
      source: 'speaking/**/*.md',
      schema: z.object({ chapters: z.array(z.number()) })
    }),
    podcast: defineCollection({
      type: 'page',
      source: 'podcast/**/*.md'
    })
  }
})

import { defineContentConfig, defineCollection, z } from '@nuxt/content'
import { asSitemapCollection } from '@nuxtjs/sitemap/content'

export default defineContentConfig({
  collections: {
    blog: defineCollection(asSitemapCollection({
      type: 'page',
      source: 'blog/**/*.md',
      schema: z.object({
        publishedAt: z.string(),
        published: z.boolean(),
        author: z.string(),
        category: z.string().optional()
      })
    })),
    speaking: defineCollection(asSitemapCollection({
      type: 'page',
      source: 'speaking/**/*.md',
      schema: z.object({ chapters: z.array(z.number()) })
    })),
    podcast: defineCollection({
      type: 'page',
      source: 'podcast/**/*.md'
    })
  }
})

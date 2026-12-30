import { queryCollection } from '@nuxt/content/server'
import { XMLBuilder } from 'fast-xml-parser'

export default defineEventHandler(async event => {
  const posts = await queryCollection(event, 'blog')
    .where('published', '=', true)
    .select('title', 'description', 'path', 'publishedAt')
    .order('publishedAt', 'DESC').order('path', 'ASC').all()

  const site = useRuntimeConfig(event).public.siteUrl
  setHeader(event, 'Content-Type', 'application/rss+xml; charset=utf-8')
  setHeader(event, 'Cache-Control', 'public, max-age=60, s-maxage=900')
  const xml = new XMLBuilder({ ignoreAttributes: false })
  return '<?xml version="1.0" encoding="UTF-8"?>' + xml.build({
    rss: {
      '@_version': '2.0',
      '@_xmlns:atom': 'http://www.w3.org/2005/Atom',
      channel: {
        title: 'Fundamentals of Software Engineering',
        link: site + '/blog',
        description: 'Articles by Nate Schutta and Dan Vega on the craft of software engineering.',
        language: 'en',
        'atom:link': { '@_href': site + '/blog/rss.xml', '@_rel': 'self', '@_type': 'application/rss+xml' },
        item: posts.map(post => ({
          title: post.title, description: post.description,
          guid: site + post.path, link: site + post.path,
          pubDate: new Date(post.publishedAt).toUTCString()
        }))
      }
    }
  })
})

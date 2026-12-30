import { queryCollection } from '@nuxt/content/server'
import { jointAppearances } from '../../../app/data/speaking'

export default defineSitemapEventHandler(async event => {
  const [posts, talks] = await Promise.all([
    queryCollection(event, 'blog').where('published', '=', true).select('path').all(),
    queryCollection(event, 'speaking').select('path').all()
  ])
  const featured = new Set(jointAppearances.map(event => event.path))
  return [...posts, ...talks.filter(talk => featured.has(talk.path))].map(page => ({ loc: page.path }))
})

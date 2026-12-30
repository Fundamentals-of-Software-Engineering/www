import type { H3Event } from 'h3'
import { parseFeed, toEpisode } from '../lib/podcast'

interface EpisodePage {
  data: Array<{
    id: string
    attributes: {
      slug: string
      title: string
      number: number
      summary: string
      description: string
      published_at: string
      duration: number
      media_url: string
      image_url: string
      video_url: string
    }
  }>
  meta: { totalPages: number }
}

async function publishedEpisodes(key: string, showId: string) {
  const episodes = []
  for (let page = 1; ; page++) {
    const response = await $fetch<EpisodePage>('https://api.transistor.fm/v1/episodes', {
      headers: { 'x-api-key': key },
      query: { show_id: showId, status: 'published', 'pagination[page]': page, 'pagination[per]': 100 },
      retry: 0, timeout: 5000
    })
    for (const { id, attributes: ep } of response.data) {
      episodes.push(toEpisode({
        id, slug: ep.slug, title: ep.title, episodeNumber: ep.number, summary: ep.summary,
        description: ep.description, publishedAt: ep.published_at, duration: ep.duration,
        audioUrl: ep.media_url, imageUrl: ep.image_url, videoUrl: ep.video_url
      }))
    }
    if (!response.data.length || page >= (response.meta.totalPages || 1)) return episodes
  }
}

// Both routes share one archive. RSS keeps public episodes available without credentials.
export const podcastArchive = defineCachedFunction(async (event: H3Event) => {
  const { transistorApiKey, transistorShowId } = useRuntimeConfig(event)
  if (transistorApiKey && transistorShowId) {
    try {
      return await publishedEpisodes(transistorApiKey, transistorShowId)
    } catch {
      console.warn('Transistor API unavailable, using the public podcast feed.')
    }
  }
  const xml = await $fetch<string>('https://feeds.transistor.fm/fundamentals-of-software-engineering', {
    responseType: 'text', timeout: 6000, retry: 0
  })
  return parseFeed(xml)
}, { name: 'podcastArchive', getKey: () => 'fose', maxAge: 900 })

import sanitize from 'sanitize-html'
import { XMLParser } from 'fast-xml-parser'

// Keep existing links stable when Transistor omits a slug or companion video.
interface Notes {
  slug?: string
  videoId?: string
  topic: string
  summary: string
}

const notes: Record<number, Notes> = {
  13: { topic: 'AI', videoId: 'lIm6pcAH8ew', summary: 'How do you decide which AI tools deserve your time? Nate and Dan talk about learning in public, setting limits, and the pressure to keep up.' },
  12: { topic: 'Career', videoId: 'xNzc0NNPGHw', summary: 'Recorded on the conference floor, a conversation about finding your first talk idea, pitching it, and handling nerves on stage.' },
  11: { topic: 'Architecture', videoId: 'kysUjz9cEXg', summary: 'Which decisions are hard to change? How trade-offs, communication, and the constraints of a system shape the work of an architect.' },
  10: { topic: 'AI', videoId: '-E7FjX12dFw', summary: 'Giving a coding agent the right context starts with familiar questions about the quality, structure, and relevance of your data.' },
  9: { topic: 'Teamwork', videoId: '4bcaJyaThx0', summary: 'What makes remote work sustainable? Lessons from nearly a decade of working away from the office.' },
  8: { topic: 'AI', videoId: 'kaY8uvnbfis', summary: 'An open source maintainer has to review every contribution. What happens when generating a pull request takes seconds?' },
  7: { topic: 'Code', videoId: 'EnMizmsZnwo', summary: 'Ways to get your bearings in an inherited codebase and make a first change with confidence.' },
  6: { topic: 'AI', videoId: '6fJ8bxFVv5A', summary: 'Lessons from the Arc of AI conference on reviewing generated code and taking responsibility for what reaches production.' },
  5: { topic: 'Career', videoId: 'z41y8S81ARE', summary: 'A look at the paths open to engineers who want to grow, whether or not they want to manage a team.' },
  4: { topic: 'Career', slug: 'new-year-new-skills-why-continuous-learning-is-your-secret-weapon-in-software-engineering', videoId: '79_QA_rqcrQ', summary: 'Nate and Dan share their approaches to building a learning habit that lasts beyond January.' },
  3: { topic: 'AI', videoId: 'VGq5JjQmrXc', summary: 'What the Jacquard loom, ATMs, and other shifts in technology can teach developers about the changing nature of their jobs.' },
  2: { topic: 'Career', videoId: 'wplFAoMYTtg', summary: 'Recognizing the early signs of burnout and managing the pressure to keep learning and shipping.' },
  1: { topic: 'Code', slug: 'hello-fundamentals', videoId: 'zVcNC8nrqZ4', summary: 'How the book came together and why Nate and Dan wanted to keep the conversation going.' }
}

export interface SourceEpisode {
  id?: string
  slug?: string
  episodeNumber: number
  title: string
  summary?: string
  description: string
  publishedAt: string
  duration: number
  audioUrl: string
  videoUrl?: string
  imageUrl?: string
}

function plainText(html: string) {
  return sanitize(html, { allowedTags: [], allowedAttributes: {} })
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').trim()
}

export function showNotes(html: string) {
  const chunks = html.split(/(?:YouTube\s+)?(?:Chapter\s+)?Timestamps?\s*:?/i)
  const chapters = []
  if (chunks.length > 1) {
    const text = plainText(chunks.slice(1).join(' ').replace(/<br\s*\/?>|<\/(?:div|li|p)>/gi, '\n'))
    for (const line of text.split('\n')) {
      const match = line.trim().match(/^((?:\d+:)?\d+:\d{2})\s*[-– •]*\s*(.+)$/)
      if (match?.[1] && match[2]) {
        const time = match[1].split(':').reduce((total, n) => total * 60 + Number(n), 0)
        chapters.push({ time, title: match[2] })
      }
    }
  }
  const description = sanitize((chapters.length ? chunks[0] ?? '' : html).replace(/_{8,}/g, ''), {
    allowedTags: ['p', 'strong', 'b', 'em', 'i', 'ul', 'ol', 'li', 'a', 'br', 'h2', 'h3', 'code'],
    allowedAttributes: { a: ['href'] },
    transformTags: { div: 'p' }
  }).replace(/<p>(?:<br \/>|\s)*<\/p>/g, '')
  return { description, chapters }
}

function formatDuration(seconds: number) {
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor(seconds / 60) % 60
  return (hours ? hours + 'h ' : '') + minutes + 'm ' + (seconds % 60) + 's'
}

function youtubeId(value?: string) {
  if (!value) return
  if (/^[\w-]{11}$/.test(value)) return value
  if (!URL.canParse(value)) return
  const url = new URL(value)
  const host = url.hostname.replace(/^(www|m)\./, '')
  if (!['youtu.be', 'youtube.com', 'youtube-nocookie.com'].includes(host)) return
  const id = host === 'youtu.be' ? url.pathname.slice(1)
    : url.pathname === '/watch' ? url.searchParams.get('v')
    : url.pathname.match(/^\/(?:embed|live|shorts)\/([\w-]{11})\/?$/)?.[1]
  return id && /^[\w-]{11}$/.test(id) ? id : undefined
}

export function toEpisode(source: SourceEpisode) {
  const { title, episodeNumber, publishedAt, duration, audioUrl } = source
  const extra = notes[episodeNumber]
  const shortTitle = title.replace(/^E(?:p)?\d+\s*[-:–]\s*/i, '').replace(/ with Dan Vega and Nate Schutta$/i, '')
  const slug = source.slug?.replace(/^ep?0*\d+-/i, '') || extra?.slug ||
    title.replace(/^E\d+\s*-\s*/i, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'episode-' + episodeNumber
  const { description, chapters } = showNotes(source.description || '')
  const summary = source.summary ? plainText(source.summary) : extra?.summary || plainText(description).slice(0, 220)
  return {
    id: source.id || slug, slug, episodeNumber, title, shortTitle,
    summary, description, chapters, topic: extra?.topic || 'Engineering',
    publishedAt, formattedDate: new Date(publishedAt).toLocaleDateString('en-US', {
      month: 'long', day: 'numeric', year: 'numeric', timeZone: 'America/New_York'
    }),
    duration, durationFormatted: formatDuration(duration),
    audioUrl, imageUrl: source.imageUrl || null, videoId: youtubeId(source.videoUrl) || extra?.videoId || null
  }
}

interface Item {
  title: string
  description: string
  pubDate: string
  'itunes:episode': string
  'itunes:duration': string
  'podcast:contentLink'?: Array<{ '@_href'?: string }>
  enclosure: { '@_url': string }
}

export function parseFeed(xml: string) {
  const parser = new XMLParser({
    ignoreAttributes: false, parseTagValue: false, isArray: name => name === 'item' || name === 'podcast:contentLink'
  })
  const items: Item[] = parser.parse(xml).rss.channel.item || []
  return items.filter(item => item.enclosure?.['@_url']?.startsWith('https://')).map(item => toEpisode({
    title: item.title,
    episodeNumber: Number(item['itunes:episode']),
    description: item.description,
    publishedAt: new Date(item.pubDate).toISOString(),
    duration: String(item['itunes:duration'] || 0).split(':').reduce((n, part) => n * 60 + Number(part), 0),
    audioUrl: item.enclosure['@_url'],
    videoUrl: item['podcast:contentLink']?.find(link => youtubeId(link['@_href']))?.['@_href']
  }))
}

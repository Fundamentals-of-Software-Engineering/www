import { queryCollection } from '@nuxt/content/server'
import { initWasm, Resvg } from '@resvg/resvg-wasm'
import type { H3Event } from 'h3'
import { workshops } from '../../../app/data/workshops'

let ready: Promise<void> | undefined

const pages = new Map([
  ['home', ['Nate Schutta & Dan Vega', 'Fundamentals of Software Engineering']],
  ['book', ['The book', 'Fundamentals of Software Engineering']],
  ['authors', ['Meet the authors', 'Nate Schutta & Dan Vega']],
  ['podcast', ['Listen or watch', 'The FOSE Podcast']],
  ['speaking', ['Speaking', 'Talks and conference appearances']],
  ['workshops', ['Workshops', 'Hands-on software engineering labs']],
  ['resources', ['Resources', 'Books, tools, and exercises']],
  ['blog', ['The blog', 'Notes from Nate and Dan']]
])

async function resolveCard(event: H3Event, path: string) {
  if (pages.has(path)) return pages.get(path)
  const [section, slug] = path.split('/')
  if (section === 'workshops') {
    const w = workshops.find(w => w.slug === slug)
    if (w) return [w.format, w.event + ' ' + w.date.getUTCFullYear()]
  }
  if (section === 'speaking' || section === 'blog') {
    const page = await queryCollection(event, section).path('/' + path).first()
    if (page && (!('published' in page) || page.published)) return [section === 'blog' ? 'The blog' : 'Speaking', page.title]
  }
  if (section === 'podcast') {
    const ep = (await podcastArchive(event)).find(e => e.slug === slug)
    if (ep) return ['FOSE Podcast · Episode ' + ep.episodeNumber, ep.shortTitle]
  }
}

const escapeXml = (s: string) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')

function wrap(title: string, limit: number) {
  const lines = ['']
  for (const word of title.split(/\s+/)) {
    const i = lines.length - 1
    const next = (lines[i] + ' ' + word).trim()
    if (lines[i] && next.length > limit) lines.push(word)
    else lines[i] = next
  }
  return lines
}

// Only render known pages. Never use visitor-supplied text or remote images.
const renderCard = defineCachedFunction(async (event: H3Event) => {
  const match = /^([a-z0-9-]+(?:\/[a-z0-9-]+)?)\.png$/.exec(getRouterParam(event, 'path') ?? '')
  const card = match?.[1] && await resolveCard(event, match[1])
  if (!card?.[0] || !card[1]) throw createError({ statusCode: 404 })
  const label = card[0]
  const title = card[1]
  ready ??= import('@resvg/resvg-wasm/index_bg.wasm?module').then(module => initWasm(module.default))
  await ready
  const font = await useStorage('assets:cards').getItemRaw('Lora_700Bold.ttf')
  const lines = wrap(title, title.length > 72 ? 31 : 23)
  const longest = Math.max(...lines.map(line => line.length))
  const size = Math.min(84, Math.floor(1420 / longest), Math.floor(288 / lines.length))
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" font-family="Lora" font-weight="700">
    <rect width="1200" height="630" fill="#102e37"/>
    <g stroke="#8fd9ca" fill="none" opacity=".17">
      ${Array.from({ length: 12 }, (_, i) => '<circle cx="1100" cy="92" r="' + (95 + i * 34) + '"/>').join('')}
    </g>
    <g transform="translate(1010 65) scale(1.75)" fill="none" stroke-linejoin="round" stroke-linecap="round">
      <path stroke="#fbf8ef" stroke-width="4" d="M32 10C23 4 13 3 3 5v39c10-2 20-1 29 5 9-6 19-7 29-5V5C51 3 41 4 32 10Z"/>
      <path stroke="#8fd9ca" stroke-width="5" d="m21 16-9 8 9 8m22-16 9 8-9 8"/>
      <path stroke="#ffad70" stroke-width="5" d="m35.6 15.5-7.2 20"/>
    </g>
    <path stroke="#ffad70" stroke-width="5" d="M78 102h62"/>
    <text x="164" y="113" font-size="33" fill="#ffb887">${escapeXml(label)}</text>
    ${lines.map((line, i) => `<text x="76" y="${330 + (i - (lines.length - 1) / 2) * size * 1.12 + size * .28}" font-size="${size}" fill="#fbf8ef">${escapeXml(line)}</text>`).join('')}
    <path stroke="#8fd9ca" stroke-opacity=".4" d="M78 510h1044"/>
    <text x="78" y="569" font-size="30" fill="#8fd9ca">fundamentalsofswe.com</text>
  </svg>`
  const renderer = new Resvg(svg, { font: { fontBuffers: [Buffer.from(font)] } })
  const image = renderer.render()
  try {
    // Nitro serializes its cache as JSON. Cache a string, then send bytes on every hit.
    return Buffer.from(image.asPng()).toString('base64')
  } finally {
    image.free()
    renderer.free()
  }
}, { name: 'shareCard', maxAge: 86400, getKey: event => getRouterParam(event, 'path') ?? '' })

export default defineEventHandler(async event => {
  const card = await renderCard(event)
  setHeader(event, 'Content-Type', 'image/png')
  setHeader(event, 'Cache-Control', 'public, max-age=3600, s-maxage=86400')
  return Buffer.from(card, 'base64')
})

import { queryCollection } from '@nuxt/content/server'
import { initWasm, Resvg } from '@resvg/resvg-wasm'
import type { H3Event } from 'h3'
import { workshops } from '../../../app/data/workshops'

let ready: Promise<void> | undefined

const pages = new Map([
  ['home', ['Nate Schutta & Dan Vega', 'Fundamentals of Software Engineering']],
  ['book', ['The book', 'Fundamentals of Software Engineering']],
  ['authors', ['Meet the authors', 'Nate Schutta & Dan Vega']],
  ['podcast', ['Nate Schutta & Dan Vega', 'The FOSE Podcast']],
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
  const path = match?.[1]
  if (!path) throw createError({ statusCode: 404 })
  const card = await resolveCard(event, path)
  if (!card?.[0] || !card[1]) throw createError({ statusCode: 404 })
  const label = card[0]
  const title = card[1].replace(/[\p{Extended_Pictographic}\p{Emoji_Modifier}\uFE0F\u200D]/gu, '').trim()
  ready ??= import('@resvg/resvg-wasm/index_bg.wasm?module').then(module => initWasm(module.default))
  await ready
  const font = await useStorage('assets:cards').getItemRaw('Lora_700Bold.ttf')
  const options = { font: { fontBuffers: [Buffer.from(font)] } }
  const book = path === 'home' || path === 'book'
  const editions = path === 'blog/korean-and-portuguese-editions'
  const podcast = path.split('/')[0] === 'podcast'
  const paper = path.split('/')[0] === 'blog' || path === 'resources'
  const ink = paper ? '#102e37' : '#fbf8ef'
  const accent = paper ? '#076963' : '#8fd9ca'
  const orange = paper ? '#ce501c' : '#ffad70'
  const width = editions ? 493 : book || podcast ? 672 : 1020
  const lines = book ? ['Fundamentals', 'of Software', 'Engineering']
    : editions ? ['Our book is now', 'available in Korean', 'and Portuguese']
    : wrap(title, podcast ? (title.length > 60 ? 24 : 18) : (title.length > 72 ? 30 : 24))

  // Measure the actual title in the bundled typeface. Long episode names must
  // stay clear of the illustration even when the title has unusually wide words.
  const measure = new Resvg(`<svg xmlns="http://www.w3.org/2000/svg" width="4000" height="200" font-family="Lora" font-weight="700">
    ${lines.map(line => `<text y="100" font-size="80">${escapeXml(line)}</text>`).join('')}
  </svg>`, options)
  const bounds = measure.getBBox()
  const size = Math.min(88, Math.floor(80 * width / (bounds?.width || width)), Math.floor(290 / lines.length))
  bounds?.free()
  measure.free()

  let art = ''
  if (book || editions) {
    const covers = editions
      ? [['editions:ko.jpg', 758, 247, 319, -7], ['editions:pt-br.jpg', 991, 241, 334, 6]] as const
      : [['cover:fose_cover_final.jpg', 943, 312, 409, 6]] as const
    for (const [file, x, w, h, angle] of covers) {
      const bytes = await useStorage('assets').getItemRaw(file)
      art += `<g transform="translate(${x} 270) rotate(${angle})">
        <rect x="${-w / 2 - 7}" y="${-h / 2 + 9}" width="${w}" height="${h}" fill="#03191e" opacity=".26"/>
        <image x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" xlink:href="data:image/jpeg;base64,${Buffer.from(bytes).toString('base64')}"/>
      </g>`
    }
  } else if (podcast) {
    art = `<g transform="translate(949 280)">
      <circle r="148" fill="#143f46" stroke="#8fd9ca" stroke-opacity=".4" stroke-width="2"/>
      <g fill="none" stroke="#fbf8ef" stroke-width="10" stroke-linecap="round">
        <rect x="-45" y="-98" width="90" height="142" rx="45" fill="#ffad70" stroke="#ffad70"/>
        <path d="M-77 -29v26a77 77 0 0 0 154 0v-26M0 76v31M-32 107h64"/>
        <path d="M-44 -47h24m-24 24h24m-24 24h24m40-48h24M20 -23h24M20 1h24" stroke="#143f46" stroke-width="8"/>
      </g>
    </g>`
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1200" height="630" font-family="Lora" font-weight="700">
    <rect width="1200" height="630" fill="${paper ? '#fbf8ef' : '#102e37'}"/>
    <g stroke="${accent}" fill="none" opacity=".16">
      ${Array.from({ length: 13 }, (_, i) => `<circle cx="${art ? 949 : 1135}" cy="${art ? 280 : 42}" r="${95 + i * 26}"/>`).join('')}
    </g>
    <g transform="translate(78 72) scale(1.17)" fill="none" stroke-linejoin="round" stroke-linecap="round">
      <path stroke="${ink}" stroke-width="4" d="M32 10C23 4 13 3 3 5v39c10-2 20-1 29 5 9-6 19-7 29-5V5C51 3 41 4 32 10Z"/>
      <path stroke="${accent}" stroke-width="5" d="m21 16-9 8 9 8m22-16 9 8-9 8"/>
      <path stroke="${orange}" stroke-width="5" d="m35.6 15.5-7.2 20"/>
    </g>
    <text x="178" y="114" font-size="32" fill="${paper ? accent : orange}">${escapeXml(label)}</text>
    ${lines.map((line, i) => `<text x="76" y="${318 + (i - (lines.length - 1) / 2) * size * 1.1 + size * .31}" font-size="${size}" fill="${ink}">${escapeXml(line)}</text>`).join('')}
    ${art}
    <path stroke="${accent}" stroke-opacity=".4" d="M78 510h1044"/>
    <text x="78" y="569" font-size="30" fill="${accent}">fundamentalsofswe.com</text>
    <path stroke="${orange}" stroke-width="6" d="M1040 559h82"/>
  </svg>`
  const renderer = new Resvg(svg, options)
  const image = renderer.render()
  try {
    // Nitro serializes its cache as JSON. Cache a string, then send bytes on every hit.
    return Buffer.from(image.asPng()).toString('base64')
  } finally {
    image.free()
    renderer.free()
  }
}, { name: 'socialCardsV2', maxAge: 86400, getKey: event => getRouterParam(event, 'path') ?? '' })

export default defineEventHandler(async event => {
  const card = await renderCard(event)
  setHeader(event, 'Content-Type', 'image/png')
  setHeader(event, 'Cache-Control', 'public, max-age=3600, s-maxage=86400')
  return Buffer.from(card, 'base64')
})

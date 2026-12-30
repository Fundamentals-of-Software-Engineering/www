// Run against a built server or a Netlify preview. No writes or analytics requests.
import assert from 'node:assert/strict'
import { XMLParser } from 'fast-xml-parser'

const origin = process.env.FOSE_URL || 'http://127.0.0.1:3000'
async function get(path, type, status = 200) {
  const response = await fetch(new URL(path, origin), { headers: { Accept: type } })
  assert.equal(response.status, status, path)
  assert.ok(response.headers.get('content-type')?.includes(type), path)
  if (process.env.CHECK_PREVIEW && type === 'text/html' && status === 200) {
    assert.match(response.headers.get('x-robots-tag') ?? '', /noindex/, path)
  }
  return response
}

const pages = {
  '/': 'Book',
  '/book': 'Book',
  '/authors': null,
  '/resources': null,
  '/speaking': 'Event',
  '/workshops/qcon-sf-2026': 'Event',
  '/podcast': 'PodcastSeries',
  '/podcast/hello-fundamentals': 'PodcastEpisode',
  '/blog': null,
  '/blog/one-pull-request-a-week': null
}
for (const [path, schema] of Object.entries(pages)) {
  const html = await (await get(path, 'text/html')).text()
  assert.match(html, /role="switch"/)
  assert.match(html, /<footer\b/)
  if (path === '/blog') {
    for (const slug of ['a-new-home-for-the-fundamentals', 'one-pull-request-a-week', 'hello-fundamentals-of-swe']) {
      assert.ok(html.includes('href="/blog/' + slug + '"'), 'Missing post ' + slug)
    }
  }
  if (schema) {
    const entries = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)]
      .flatMap(([, value]) => JSON.parse(value))
    assert.ok(entries.some(item => item['@type'] === schema), path + ' structured data')
  }
  const card = html.match(/property="og:image" content="([^"]+)"/)?.[1]
  assert.ok(card, path + ' share image')
  const png = Buffer.from(await (await get(new URL(card).pathname, 'image/png')).arrayBuffer())
  assert.equal(png.toString('ascii', 1, 4), 'PNG')
  assert.equal(png.readUInt32BE(16), 1200)
  assert.equal(png.readUInt32BE(20), 630)
  if (path === '/') {
    const cached = await get(new URL(card).pathname, 'image/png')
    assert.deepEqual(Buffer.from(await cached.arrayBuffer()), png)
  }
  console.log('OK', path)
}
const feed = await (await get('/blog/rss.xml', 'application/rss+xml')).text()
const channel = new XMLParser().parse(feed).rss.channel
assert.ok(channel.item.some(item => item.link.endsWith('/blog/one-pull-request-a-week')))
assert.match(await (await get('/missing-preview-page', 'text/html', 404)).text(), /Page not found/)
console.log('OK RSS and 404')

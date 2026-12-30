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
  '/blog/korean-and-portuguese-editions': null
}
for (const [path, schema] of Object.entries(pages)) {
  const html = await (await get(path, 'text/html')).text()
  assert.match(html, /role="switch"/)
  assert.match(html, /<footer\b/)
  const footer = html.match(/<footer\b[^>]*>(.*?)<\/footer>/s)?.[1] ?? ''
  assert.ok(footer.includes('href="https://pressworks.dev/templates/open-pages"'), path + ' theme link')
  if (path === '/blog/korean-and-portuguese-editions') {
    for (const cover of ['ko', 'pt-br']) {
      assert.ok(html.includes('src="/images/editions/' + cover + '.jpg"'), 'Missing cover ' + cover)
      await get('/images/editions/' + cover + '.jpg', 'image/jpeg')
    }
  }
  if (path === '/blog') {
    assert.ok(!html.includes('/blog/one-pull-request-a-week'))
    for (const slug of ['a-new-home-for-the-fundamentals', 'korean-and-portuguese-editions', 'hello-fundamentals-of-swe']) {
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
  assert.ok(html.includes('name="twitter:image" content="' + card + '"'))
  if (process.env.CHECK_PREVIEW && origin.endsWith('.netlify.app')) assert.equal(new URL(card).origin, origin)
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
assert.ok(!feed.includes('one-pull-request-a-week'))
const channel = new XMLParser().parse(feed).rss.channel
assert.ok(channel.item.some(item => item.link.endsWith('/blog/korean-and-portuguese-editions')))
assert.match(await (await get('/missing-preview-page', 'text/html', 404)).text(), /Page not found/)
console.log('OK RSS and 404')

const icon = await get('/favicon.svg', 'image/svg+xml')
assert.match(await icon.text(), /<svg/)
await get('/apple-touch-icon.png', 'image/png')
assert.equal((await fetch(origin + '/favicon.ico')).status, 200)
await get('/blog/one-pull-request-a-week', 'text/html', 404)
if (!process.env.CHECK_PREVIEW) {
  const canonical = 'https://fundamentalsofswe.com'
  const robots = await (await get('/robots.txt', 'text/plain')).text()
  assert.ok(robots.includes('Sitemap: ' + canonical + '/sitemap.xml'))
  const sitemap = await (await get('/sitemap.xml', 'xml')).text()
  const urls = new XMLParser().parse(sitemap).urlset.url.map(entry => entry.loc)
  assert.equal(urls.length, new Set(urls).size)
  assert.ok(urls.every(url => new URL(url).origin === canonical))
  assert.ok(!urls.includes(canonical + '/blog/one-pull-request-a-week'))
  for (const path of [...Object.keys(pages), '/speaking/fundamentals-in-the-age-of-ai']) {
    assert.ok(urls.includes(canonical + path), 'Missing from sitemap ' + path)
  }
  for (const url of urls) {
    const response = await get(new URL(url).pathname, 'text/html')
    assert.doesNotMatch(response.headers.get('x-robots-tag') || '', /noindex/i)
    assert.doesNotMatch(await response.text(), /<meta[^>]+name="robots"[^>]*noindex/i)
  }
  console.log('OK sitemap and indexing directives for', urls.length, 'pages')
}

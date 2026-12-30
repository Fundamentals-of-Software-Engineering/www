import { test } from 'node:test'
import assert from 'node:assert/strict'
import { parseFeed, showNotes, toEpisode } from '../server/lib/podcast.ts'

test('RSS keeps older published URLs and video IDs without API credentials', () => {
  const [ep] = parseFeed(`<rss xmlns:itunes="http://www.itunes.com/dtds/podcast-1.0.dtd"><channel>
    <item><title>E04 - Why Continuous Learning Is Your Secret Weapon in Software Engineering</title>
    <itunes:episode>4</itunes:episode><itunes:duration>1:02:03</itunes:duration>
    <pubDate>Thu, 08 Jan 2026 13:27:14 -0500</pubDate>
    <description><![CDATA[<p>Learning &amp; practice</p>]]></description>
    <enclosure url="https://example.org/episode.mp3" type="audio/mpeg"/></item>
  </channel></rss>`)
  assert.equal(ep.slug, 'new-year-new-skills-why-continuous-learning-is-your-secret-weapon-in-software-engineering')
  assert.equal(ep.videoId, '79_QA_rqcrQ')
  assert.equal(ep.duration, 3723)
  assert.equal(ep.formattedDate, 'January 8, 2026')
})

test('RSS discovers companion videos and ignores unrelated content links', () => {
  const feed = (extra = '') => parseFeed(`<rss xmlns:podcast="https://podcastindex.org/namespace/1.0" xmlns:itunes="http://www.itunes.com/dtds/podcast-1.0.dtd"><channel>
    <item><title>E52 - Testing</title><itunes:episode>52</itunes:episode>
    <pubDate>Thu, 08 Jan 2026 13:27:14 -0500</pubDate>
    <podcast:contentLink href="https://example.org/watch?v=01234567890">Resources</podcast:contentLink>
    ${extra}
    <enclosure url="https://example.org/episode.mp3" type="audio/mpeg"/></item>
  </channel></rss>`)[0]
  assert.equal(feed().videoId, null)
  assert.equal(feed('<podcast:contentLink href="https://www.youtube.com/watch?v=-E7FjX12dFw">Watch on YouTube</podcast:contentLink>').videoId, '-E7FjX12dFw')
})

test('new episodes respect Transistor metadata and keep their short title', () => {
  const ep = toEpisode({
    id: '42', slug: 'e42-design', title: 'E42 - Design', episodeNumber: 42,
    description: '<div>Design &amp; review</div>', publishedAt: '2026-01-01T12:30:00Z',
    duration: 123, audioUrl: 'https://example.org/42.mp3', videoUrl: 'https://youtu.be/AbcdEF-1234?t=1'
  })
  assert.equal(ep.slug, 'design')
  assert.equal(ep.shortTitle, 'Design')
  assert.equal(ep.videoId, 'AbcdEF-1234')
  assert.equal(ep.summary, 'Design & review')
})

test('split RSS and API chapter formats and retain the show notes', () => {
  for (const html of [
    '<p>Intro</p><p>Chapter Timestamps:</p><p>00:00 - Start</p><p>01:03:12 Later</p>',
    '<div>Intro<br><strong>YouTube Chapter Timestamps</strong><br>0:00 Start<br>1:03:12 Later</div>'
  ]) {
    const { chapters, description } = showNotes(html)
    assert.deepEqual(chapters, [{ time: 0, title: 'Start' }, { time: 3792, title: 'Later' }])
    assert.match(description, /Intro/)
    assert.doesNotMatch(description, /Timestamps|Later/)
  }
})

test('show notes keep safe links and ordinary mentions of timestamps', () => {
  const { description, chapters } = showNotes('<p>Use timestamps to navigate.</p><script>alert(1)</script><a href="https://example.org" onclick="alert(1)">Notes</a>')
  assert.equal(chapters.length, 0)
  assert.match(description, /timestamps to navigate/)
  assert.match(description, /href="https:\/\/example.org"/)
  assert.doesNotMatch(description, /script|onclick/)
})

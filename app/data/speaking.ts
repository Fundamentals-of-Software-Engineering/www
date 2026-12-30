import { workshops } from './workshops'

export const fundamentalsPath = '/speaking/fundamentals-in-the-age-of-ai'
export const featuredVideo = '_MMQt78D0AM'

export interface Appearance {
  path: string
  event: string
  city: string
  start: string
  end?: string
  format: 'Talk' | 'Keynote' | 'Workshop'
  speakers: 'Nate Schutta' | 'Dan Vega' | 'Nate Schutta & Dan Vega'
  eventUrl?: string
  videoId?: string
  slidesUrl?: string
  guide?: string
}

const both = 'Nate Schutta & Dan Vega'

// Dates use the local calendar at the conference. Use a range when only
// conference dates are available, instead of guessing a session time.
export const appearances: Appearance[] = [
  {
    path: fundamentalsPath, event: 'Jfokus', city: 'Stockholm, Sweden',
    start: '2027-02-08', end: '2027-02-10', format: 'Keynote', speakers: both,
    eventUrl: 'https://www.jfokus.se/'
  },
  {
    path: fundamentalsPath, event: 'DevNexus', city: 'Atlanta, GA',
    start: '2027-03-29', end: '2027-03-31', format: 'Keynote', speakers: both,
    eventUrl: 'https://devnexus.com/events/fundamentals-of-software-engineering-in-the-age-of-ai/'
  },
  {
    path: '/speaking/spring-cleaning', event: 'J-Fall', city: 'Ede, Netherlands',
    start: '2026-11-12', format: 'Talk', speakers: 'Dan Vega',
    slidesUrl: 'https://www.danvega.dev/speaking/j-fall-2026-spring-cleaning-boot-4#slides'
  },
  {
    path: fundamentalsPath, event: 'JavaOne', city: 'San Francisco, CA',
    start: '2026-03-18', format: 'Talk', speakers: both,
    slidesUrl: 'https://www.danvega.dev/speaking/javaone-2026-fundamentals-software-engineering-ai#slides'
  },
  {
    path: fundamentalsPath, event: 'DevNexus', city: 'Atlanta, GA',
    start: '2026-03-05', format: 'Talk', speakers: both, videoId: featuredVideo,
    slidesUrl: 'https://www.danvega.dev/speaking/devnexus-2026-fundamentals-software-engineering-ai#slides'
  },
  {
    path: fundamentalsPath, event: 'Dev2Next', city: 'Colorado Springs, CO',
    start: '2025-09-29', end: '2025-10-02', format: 'Keynote', speakers: both,
    eventUrl: 'https://agiledeveloper.com/dev2next2025/'
  },
  {
    path: '/speaking/thinking-architecturally', event: 'Devoxx Poland', city: 'Kraków, Poland',
    start: '2019-06-24', end: '2019-06-26', format: 'Talk', speakers: 'Nate Schutta',
    videoId: 'd5bNZX8tpiI'
  },
  ...workshops.map((w): Appearance => ({
    path: fundamentalsPath, event: w.event, city: w.city, format: w.format,
    start: w.date.toISOString().slice(0, 10), speakers: both, eventUrl: w.eventUrl,
    guide: '/workshops/' + w.slug, slidesUrl: w.slidesUrl
  }))
]

export const jointAppearances = appearances.filter(event => event.speakers === both)

const dates = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeZone: 'UTC' })
export function appearanceDate({ start, end }: Appearance) {
  return end ? dates.formatRange(new Date(start), new Date(end)) : dates.format(new Date(start))
}

export function schedule(today: string, events = appearances) {
  const sorted = [...events].sort((a, b) => a.start.localeCompare(b.start))
  return {
    upcoming: sorted.filter(e => (e.end ?? e.start) >= today),
    past: sorted.filter(e => (e.end ?? e.start) < today).reverse()
  }
}

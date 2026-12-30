import { authors } from '~/data/authors'
import type { Appearance } from '~/data/speaking'

export function useStructuredData(data: Record<string, unknown> | Record<string, unknown>[]) {
  const items = Array.isArray(data) ? data : [data]
  if (!items.length) return
  const json = items.map(item => ({ '@context': 'https://schema.org', ...item }))
  useHead({ script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify(json.length === 1 ? json[0] : json).replace(/</g, '\\u003c')
  }] })
}

const people = authors.map(({ name, website }) => ({ '@type': 'Person', name, url: website }))

export function useBookSchema() {
  const site = useRuntimeConfig().public.siteUrl
  useStructuredData({
    '@type': 'Book', name: 'Fundamentals of Software Engineering', author: people,
    publisher: { '@type': 'Organization', name: "O'Reilly Media" },
    isbn: '9781098143220', image: site + '/images/fose_cover_final.jpg', url: site + '/book',
    inLanguage: 'en', bookFormat: 'https://schema.org/EBook'
  })
}

export function useEventSchema(events: Appearance[], titles: { path: string, title: string }[]) {
  const site = useRuntimeConfig().public.siteUrl
  useStructuredData(events.map(e => ({
    '@type': 'Event', name: e.event + ' · ' + (titles.find(t => t.path === e.path)?.title ?? e.format),
    startDate: e.start, endDate: e.end ?? e.start, url: e.eventUrl || site + e.path,
    location: { '@type': 'Place', name: e.event, address: e.city },
    performer: people, image: site + '/share' + e.path + '.png'
  })))
}

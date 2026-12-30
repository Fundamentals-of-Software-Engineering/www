import { getStore } from '@netlify/blobs'
import { eventNames } from '#shared/events'

export default defineEventHandler(async event => {
  const name = getRouterParam(event, 'name')
  if (!useRuntimeConfig(event).public.countEvents || !eventNames.some(n => n === name)) {
    throw createError({ statusCode: 404 })
  }
  if (getHeader(event, 'x-fose-event') !== '1' || getHeader(event, 'sec-fetch-site') === 'cross-site') {
    throw createError({ statusCode: 403 })
  }
  const key = new Date().toISOString().slice(0, 10) + '/' + name
  const store = getStore({ name: 'fose-counts', consistency: 'strong' })
  // Only create fixed daily totals. Retry when two visitors click at once.
  for (let attempt = 0; attempt < 4; attempt++) {
    const item = await store.getWithMetadata(key, { type: 'json' })
    const result = await store.setJSON(key, (item?.data ?? 0) + 1,
      item ? { onlyIfMatch: item.etag } : { onlyIfNew: true })
    if (result.modified) return sendNoContent(event)
  }
  throw createError({ statusCode: 503 })
})

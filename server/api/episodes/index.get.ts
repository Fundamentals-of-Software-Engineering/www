export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const all = await podcastArchive(event)
  const page = Math.max(1, Math.floor(Number(query.page)) || 1)
  const perPage = Math.max(1, Math.floor(Number(query.perPage)) || all.length)
  const start = (page - 1) * perPage

  return {
    episodes: all.slice(start, start + perPage),
    meta: { currentPage: page, totalPages: Math.ceil(all.length / perPage), totalCount: all.length }
  }
})

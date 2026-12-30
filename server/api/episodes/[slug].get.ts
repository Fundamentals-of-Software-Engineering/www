export default defineEventHandler(async (event) => {
  const slug = getRouterParam(event, 'slug')
  const episode = (await podcastArchive(event)).find(item => item.slug === slug)
  if (!episode) throw createError({ statusCode: 404, statusMessage: 'Episode not found' })
  return episode
})

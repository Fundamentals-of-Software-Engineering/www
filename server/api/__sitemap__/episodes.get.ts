export default defineSitemapEventHandler(async event => {
  const episodes = await podcastArchive(event)
  return episodes.map(episode => ({ loc: '/podcast/' + episode.slug }))
})

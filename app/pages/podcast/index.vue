<script setup>
definePageMeta({ layout: 'podcast' })

const { data, error, status, refresh } = await useFetch('/api/episodes', {
  transform: ({ episodes }) => episodes.map(({ description, chapters, ...episode }) => episode)
})
const episodes = computed(() => [...(data.value || [])].sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt)))
const latest = computed(() => episodes.value[0])
const { ids } = useBookmarks()
const { history, save } = useListeningHistory()
const recent = computed(() => history.value.map(item => episodes.value.find(ep => ep.slug === item.id)).filter(Boolean).slice(0, 3))
const route = useRoute()
const router = useRouter()
const search = ref(String(route.query.q || ''))
const topic = ref(String(route.query.topic || ''))
const savedOnly = ref(route.query.saved === '1')
const topics = computed(() => [...new Set(episodes.value.map(ep => ep.topic))].sort())
const filtered = computed(() => {
  const query = search.value.trim().toLowerCase()
  return episodes.value.filter(ep =>
    (!savedOnly.value || ids.value.includes(ep.slug)) &&
    (!topic.value || topic.value === ep.topic) &&
    [ep.title, ep.summary, ep.topic, 'Episode ' + ep.episodeNumber].join(' ').toLowerCase().includes(query)
  )
})
watch([search, topic, savedOnly], () => router.replace({
  query: { q: search.value || undefined, topic: topic.value || undefined, saved: savedOnly.value ? '1' : undefined }
}))
function reset() {
  search.value = topic.value = ''
  savedOnly.value = false
}

const grid = ref(false)
onMounted(() => {
  try { grid.value = localStorage.getItem('fose:view') === 'grid' } catch { /* Use the default. */ }
})
function chooseView(view) {
  grid.value = view === 'Grid'
  try { localStorage.setItem('fose:view', view.toLowerCase()) } catch { /* Keep the in-memory setting. */ }
}

const title = 'FOSE Podcast | Fundamentals of Software Engineering'
const description = 'Watch or listen to Nate Schutta and Dan Vega on software architecture, working with AI, and growing as an engineer.'
const siteUrl = 'https://fundamentalsofswe.com'
useSeoMeta({
  title, description, ogTitle: title, ogDescription: description, ogImageAlt: title, twitterImageAlt: title,
  ogType: 'website'
})
useHead({
  link: [
    { rel: 'canonical', href: siteUrl + '/podcast' },
    { rel: 'alternate', type: 'application/rss+xml', title, href: 'https://feeds.transistor.fm/fundamentals-of-software-engineering' }
  ]
})
useStructuredData({
  '@type': 'PodcastSeries', name: 'FOSE Podcast', description, url: siteUrl + '/podcast',
  image: siteUrl + '/images/podcast_cover.png', webFeed: 'https://feeds.transistor.fm/fundamentals-of-software-engineering'
})
</script>

<template>
  <div>
    <header class="ink-grid bg-ink text-paper">
      <div class="site-width grid items-center gap-7 py-10 sm:py-14 lg:grid-cols-2 lg:gap-12 lg:py-16">
        <div class="intro-sequence">
          <NuxtLink to="/authors" class="inline-flex items-center gap-3 text-sm font-semibold hover:underline">
            <span class="flex -space-x-1.5">
              <NuxtImg src="/images/avatars/nateschutta.jpg" width="72" height="72" format="webp" alt="" class="size-9 rounded-full border-2 border-ink" />
              <NuxtImg src="/images/avatars/danvega.png" width="72" height="72" format="webp" alt="" class="size-9 rounded-full border-2 border-ink" />
            </span>
            With Nate Schutta &amp; Dan Vega
          </NuxtLink>
          <h1 class="editorial mt-4 text-[min(11.5vw,3.5rem)] lg:text-[min(5.75vw,4.8rem)]">FOSE Podcast<span class="text-[#ffac72]">.</span></h1>
          <p class="mt-5 max-w-md text-pretty text-lg leading-7 text-paper/85">
            Two engineers talk through the decisions behind the code, from changing a legacy system to choosing what to learn next.
          </p>
          <PodcastLinks class="mt-5" />
        </div>
        <article v-if="latest" aria-label="Latest episode" class="intro-feature rounded-2xl border border-paper/25 bg-[#163e46] px-4 py-4 sm:px-8 sm:py-7">
          <div class="flex items-center justify-between gap-2">
            <p class="kicker text-[#ffb887]">Latest episode<span class="max-[400px]:hidden">· E{{ latest.episodeNumber }}</span></p>
            <SaveEpisode :episode="latest" dark />
          </div>
          <h2 class="mt-2 text-balance text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
            <NuxtLink :to="'/podcast/' + latest.slug" class="hover:underline">{{ latest.shortTitle }}</NuxtLink>
          </h2>
          <Waveform class="my-4 h-14 w-full text-[#72caba]" />
          <div class="flex flex-wrap items-center gap-x-2 gap-y-2 text-sm sm:gap-x-5">
            <EpisodeAudio :episode="latest" featured />
            <YouTubeEmbed :episode="latest" dark />
            <NuxtLink :to="'/podcast/' + latest.slug" class="ml-auto font-bold hover:underline">Show notes <span class="max-[410px]:hidden">→</span></NuxtLink>
          </div>
        </article>
        <div v-else-if="error" role="alert" class="text-lg">
          <p>We couldn’t load the episodes. You can still listen in your podcast app.</p>
          <button class="mt-3 font-bold underline" @click="refresh()">Try again</button>
        </div>
        <p v-else>{{ status === 'pending' ? 'Loading episodes…' : 'No episodes published yet.' }}</p>
      </div>
    </header>

    <div v-if="episodes.length" class="site-width py-10 lg:py-14">
      <section v-if="recent.length" class="mb-10">
        <h2 class="editorial text-3xl">Continue listening</h2>
        <div class="mt-5 grid gap-4 md:grid-cols-3">
          <div v-for="ep in recent" :key="ep.slug" class="flex items-start gap-2 rounded-xl bg-tide/[.07] px-4 pt-4 pb-2">
            <div class="min-w-0 flex-1">
              <NuxtLink :to="'/podcast/' + ep.slug" class="block truncate font-bold hover:underline">{{ ep.shortTitle }}</NuxtLink>
              <EpisodeAudio :episode="ep" />
            </div>
            <button class="size-8 text-xl" :aria-label="'Remove ' + ep.shortTitle + ' from continue listening'" @click="save(ep.slug, 0)">×</button>
          </div>
        </div>
      </section>

      <section id="episodes" class="scroll-mt-28" aria-label="Episode archive">
        <div class="flex flex-wrap items-center justify-between gap-4">
          <div class="flex items-center gap-4 sm:gap-7">
            <h2 class="editorial text-3xl sm:text-4xl">Episodes</h2>
            <button type="button" :aria-pressed="savedOnly" class="flex items-center gap-2 rounded-full border border-ink/20 px-3 py-2 text-sm font-bold hover:border-tide aria-pressed:bg-tide aria-pressed:text-white" @click="savedOnly = !savedOnly">
              <svg class="size-4" viewBox="0 0 24 24" :fill="savedOnly ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M5 3h14v18l-7-5-7 5z" stroke-linejoin="round"/>
              </svg>
              Saved ({{ ids.length }})
            </button>
          </div>
          <div class="flex w-full flex-wrap gap-3 lg:w-auto">
            <label class="relative w-full sm:w-auto sm:flex-1 lg:w-64">
              <svg class="absolute left-4 top-3 size-5 text-ink/60" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>
              </svg>
              <input v-model="search" aria-label="Search episodes" type="search" placeholder="Search episodes" class="h-11 w-full rounded-lg border border-ink/20 bg-white/60 pl-12 pr-3 placeholder:text-ink/60" />
            </label>
            <select v-model="topic" aria-label="Filter by topic" class="h-11 min-w-0 flex-1 rounded-lg border border-ink/20 bg-white/60 px-3 sm:flex-none">
              <option value="">All topics</option>
              <option v-for="t in topics" :key="t">{{ t }}</option>
            </select>
            <div class="inline-flex rounded-lg border border-ink/20 p-1" role="group" aria-label="Episode view">
              <button v-for="view in ['List', 'Grid']" :key="view" :aria-pressed="grid === (view === 'Grid')" :aria-label="view + ' view'"
                class="grid w-10 place-items-center rounded-md text-ink/70 hover:text-tide aria-pressed:bg-tide aria-pressed:text-white" @click="chooseView(view)">
                <svg viewBox="0 0 18 18" class="size-4" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                  <path v-if="view === 'List'" d="M1 3h2m2 0h12M1 9h2m2 0h12M1 15h2m2 0h12"/>
                  <path v-else d="M2 2h5v5H2zM11 2h5v5h-5zM2 11h5v5H2zM11 11h5v5h-5z"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
        <p class="mb-4 mt-3 text-sm text-ink/70" aria-live="polite">
          {{ filtered.length }} {{ filtered.length === 1 ? 'episode' : 'episodes' }}
          <button v-if="topic || search || savedOnly" class="ml-3 font-bold text-tide hover:underline" @click="reset">Clear filters</button>
        </p>
        <p v-if="!filtered.length" class="border-t border-ink/15 py-12 text-center">
          {{ savedOnly && !ids.length ? 'Choose Save on an episode to keep it here on this device.' : 'No episodes match those filters.' }}
        </p>
        <ul :class="grid ? 'grid gap-5 sm:grid-cols-2 lg:grid-cols-3' : 'divide-y divide-ink/15 border-y border-ink/15'">
          <li v-for="ep in filtered" :key="ep.slug">
            <article :class="grid ? 'flex h-full flex-col rounded-xl border border-ink/15 bg-white/40 p-6' : 'grid gap-x-6 gap-y-3 py-7 sm:grid-cols-[4rem_1fr] lg:grid-cols-[5rem_1fr_16rem] lg:items-center'">
              <div v-if="grid && ep.videoId" class="-mx-3 -mt-3 mb-5">
                <YouTubeEmbed :episode="ep" poster />
              </div>
              <span class="font-mono font-bold text-tide" :class="grid ? 'mb-3' : 'text-sm sm:self-start sm:pt-1 sm:text-xl'">E{{ String(ep.episodeNumber).padStart(2, '0') }}</span>
              <div :class="{ 'flex-1': grid }">
                <h3 class="text-balance text-xl font-bold leading-tight tracking-tight hover:text-tide lg:text-2xl">
                  <NuxtLink :to="'/podcast/' + ep.slug">{{ ep.shortTitle }}</NuxtLink>
                </h3>
                <p class="mt-2 max-w-[74ch] leading-6 text-ink/75">{{ ep.summary }}</p>
                <p class="mt-3 text-sm text-ink/70">
                  <time :datetime="ep.publishedAt">{{ ep.formattedDate }}</time>
                  · {{ Math.round(ep.duration / 60) }} min · {{ ep.topic }}
                </p>
              </div>
              <div class="flex flex-wrap items-center gap-x-5" :class="grid ? 'mt-4' : 'sm:col-start-2 lg:col-start-3 lg:justify-end'">
                <EpisodeAudio :episode="ep" />
                <YouTubeEmbed v-if="!grid" :episode="ep" />
                <SaveEpisode :episode="ep" />
              </div>
            </article>
          </li>
        </ul>
      </section>
    </div>
  </div>
</template>

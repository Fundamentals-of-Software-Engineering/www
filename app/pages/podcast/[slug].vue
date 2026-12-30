<script setup>
import { useAudioStore } from '~/stores/audio'

definePageMeta({ layout: 'podcast' })
const route = useRoute()
const player = useAudioStore()
const { data: episode, error } = await useFetch('/api/episodes/' + encodeURIComponent(route.params.slug))
if (!episode.value) {
  const missing = error.value?.statusCode === 404
  throw createError({ statusCode: missing ? 404 : 503, statusMessage: missing ? 'Episode not found' : 'Episode temporarily unavailable' })
}
const url = 'https://fundamentalsofswe.com/podcast/' + episode.value.slug
const title = episode.value.shortTitle + ' | FOSE Podcast'
useSeoMeta({
  title, description: episode.value.summary, ogTitle: title, ogDescription: episode.value.summary,
  ogImageAlt: title, twitterImageAlt: title, ogType: 'article',
  articlePublishedTime: episode.value.publishedAt
})
useHead({ link: [{ rel: 'canonical', href: url }] })
const ep = episode.value
useStructuredData({
  '@type': 'PodcastEpisode', name: ep.shortTitle, description: ep.summary,
  url, datePublished: ep.publishedAt, episodeNumber: ep.episodeNumber, duration: 'PT' + Math.round(ep.duration) + 'S',
  associatedMedia: { '@type': 'AudioObject', contentUrl: ep.audioUrl },
  partOfSeries: { '@type': 'PodcastSeries', name: 'FOSE Podcast', url: 'https://fundamentalsofswe.com/podcast' }
})
</script>

<template>
  <article v-if="episode">
    <header class="bg-ink text-paper">
      <div class="site-width grid items-center gap-8 py-10 sm:py-14 lg:gap-14" :class="{ 'lg:grid-cols-[1.2fr_1fr]': episode.videoId }">
        <div class="intro-sequence">
          <NuxtLink to="/podcast" class="inline-block font-bold text-orange-300 hover:underline">← All episodes</NuxtLink>
          <p class="mt-8 text-sm font-semibold text-paper/80">
            Episode {{ episode.episodeNumber }} · <time :datetime="episode.publishedAt">{{ episode.formattedDate }}</time> · {{ episode.topic }}
          </p>
          <h1 class="editorial mt-4 max-w-4xl text-balance text-4xl sm:text-5xl lg:text-6xl">{{ episode.shortTitle }}</h1>
          <p class="mt-5 max-w-2xl text-pretty text-lg leading-7 text-paper/85">{{ episode.summary }}</p>
          <div class="mt-6 flex flex-wrap items-center gap-6">
            <EpisodeAudio :episode="episode" featured />
            <SaveEpisode :episode="episode" dark />
          </div>
        </div>
        <div v-if="episode.videoId" class="intro-feature">
          <YouTubeEmbed :episode="episode" poster />
        </div>
      </div>
    </header>
    <div class="site-width grid items-start gap-10 py-12 lg:gap-16" :class="{ 'lg:grid-cols-[1fr_22rem]': episode.chapters.length }">
      <div class="min-w-0 max-w-3xl">
        <h2 class="editorial text-4xl">Show notes</h2>
        <div class="prose mt-6 max-w-none break-words text-ink/85 prose-a:text-tide prose-strong:text-ink" v-html="episode.description" />
      </div>
      <aside v-if="episode.chapters.length" class="rounded-xl border border-ink/15 bg-white/40 px-5 py-6 max-lg:order-first">
        <details :open="true">
          <summary class="cursor-pointer text-xl font-bold">Chapters</summary>
          <ol class="mt-4 max-h-[26rem] divide-y divide-ink/10 overflow-y-auto">
            <li v-for="chapter in episode.chapters" :key="chapter.time">
              <button class="flex w-full gap-3 py-3 pr-2 text-left text-sm hover:text-tide hover:underline" @click="player.play(episode, chapter.time)">
                <span class="font-mono font-bold text-tide">{{ audioTime(chapter.time) }}</span>
                {{ chapter.title }}
              </button>
            </li>
          </ol>
        </details>
      </aside>
    </div>
  </article>
</template>

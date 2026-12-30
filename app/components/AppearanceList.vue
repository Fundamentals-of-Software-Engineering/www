<script setup lang="ts">
import { appearanceDate, type Appearance } from '~/data/speaking'

defineProps<{
  events: Appearance[]
  upcoming?: boolean
  topics?: { path: string, title: string }[]
}>()
</script>

<template>
  <ul class="divide-y divide-ink/15 border-y border-ink/15">
    <li v-for="event in events" :key="event.start + event.event + event.path + event.format"
      class="grid items-center gap-2 py-5 text-sm md:grid-cols-[11rem_1fr_auto] md:gap-6 lg:py-6">
      <div>
        <p class="font-bold text-tide">{{ appearanceDate(event) }}</p>
        <p class="mt-1 text-ink/75">{{ event.city }}</p>
      </div>
      <div>
        <p :class="upcoming ? 'text-2xl' : 'text-lg'" class="font-bold tracking-tight">{{ event.event }} <span class="ml-1 text-sm font-medium tracking-normal text-ink/75">· {{ event.format }}</span></p>
        <NuxtLink v-if="topics" :to="event.path" class="mt-1 block font-bold text-tide hover:underline">
          {{ topics.find(t => t.path === event.path)?.title }} →
        </NuxtLink>
        <p v-if="upcoming" class="mt-1 text-ink/75">{{ event.speakers }}</p>
      </div>
      <div class="flex flex-wrap items-center gap-x-5 gap-y-1 font-bold text-tide">
        <a v-if="upcoming && event.eventUrl" :href="event.eventUrl" class="action-link">Conference site ↗</a>
        <template v-else>
          <YouTubeEmbed v-if="event.videoId" :episode="{ videoId: event.videoId, shortTitle: event.event + ' ' + event.start.slice(0, 4) + ' with ' + event.speakers }" />
          <a v-if="event.slidesUrl" :href="event.slidesUrl" class="py-2 hover:underline">{{ event.slidesUrl.endsWith('.pdf') ? 'Slides (PDF) ↓' : 'Slides ↗' }}</a>
          <NuxtLink v-if="event.guide" :to="event.format === 'Workshop' ? event.guide + '#labs' : event.guide" class="py-2 hover:underline">
            {{ event.format === 'Workshop' ? 'Labs' : 'Keynote' }} →
          </NuxtLink>
          <a v-else-if="event.eventUrl" :href="event.eventUrl" class="py-2 hover:underline">Program ↗</a>
        </template>
      </div>
    </li>
  </ul>
</template>

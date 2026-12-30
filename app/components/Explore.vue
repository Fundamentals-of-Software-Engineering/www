<template>
  <nav aria-label="Beyond the book" class="bg-ink text-paper">
    <div class="intro-sequence site-width grid divide-y divide-paper/20 py-3 md:grid-cols-3 md:divide-x md:divide-y-0 md:py-10" style="--intro-start: 320ms">
      <NuxtLink
        v-for="item in features"
        :key="item.path"
        :to="item.path"
        class="group flex gap-4 py-6 first:pl-0 last:pr-0 md:flex-col md:px-6 md:py-0 lg:flex-row xl:gap-5 xl:px-10"
      >
        <svg viewBox="0 0 32 32" class="mt-1 size-9 shrink-0 text-[#ffad70]" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path :d="item.icon" />
        </svg>
        <div>
          <h2 class="flex items-center gap-3 text-2xl font-bold tracking-tight">
            {{ item.title }}
            <svg viewBox="0 0 24 24" class="size-5 transition-transform motion-safe:group-hover:translate-x-1" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M3 12h18m-7-7 7 7-7 7" />
            </svg>
          </h2>
          <p class="mt-1.5 leading-6 text-paper/80">{{ item.description }}</p>
        </div>
      </NuxtLink>
    </div>
  </nav>
</template>

<script setup>
import { appearanceDate } from '~/data/speaking'

const nextEvent = useSpeaking().upcoming[0]

const features = [
  {
    title: 'Podcast',
    path: '/podcast',
    description: 'Hear Nate and Dan talk through burnout, AI, and life on a team.',
    icon: 'M11 8a5 5 0 0 1 10 0v7a5 5 0 0 1-10 0ZM6 14v1a10 10 0 0 0 20 0v-1M16 25v5m-5 0h10M11 10h3m-3 4h3'
  },
  {
    title: 'Speaking',
    path: '/speaking',
    description: nextEvent
      ? 'Up next at ' + nextEvent.event + ' in ' + nextEvent.city + ' · ' + appearanceDate(nextEvent)
      : 'Watch our talks, browse slides, and try the workshop labs.',
    icon: 'M6 24V7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v17M2 24h28l-2 3H4ZM13 11l-4 4 4 4m6-8 4 4-4 4'
  },
  {
    title: 'Blog',
    path: '/blog',
    description: 'Read our latest articles on engineering and life on a software team.',
    icon: 'M16 5H6a2 2 0 0 0-2 2v19a2 2 0 0 0 2 2h19a2 2 0 0 0 2-2V16M25 3l4 4-14 14-6 2 2-6ZM22 6l4 4'
  }
]
</script>

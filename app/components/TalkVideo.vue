<script setup lang="ts">
import type { Appearance } from '~/data/speaking'
import { authors } from '~/data/authors'

const props = defineProps<{ appearance: Appearance, title: string }>()
const speakers = computed(() => authors.filter(author => props.appearance.speakers.includes(author.name.split(' ').at(-1)!)))
</script>

<template>
  <YouTubeEmbed poster dark :episode="{ videoId: appearance.videoId, shortTitle: title }">
    <template #poster>
      <span class="absolute inset-0 flex flex-col items-center justify-center gap-[9%] overflow-hidden bg-[#16464c]">
        <svg class="pointer-events-none absolute inset-0 size-full" viewBox="0 0 560 315" aria-hidden="true" fill="none" stroke="#8fd9ca" stroke-opacity=".25">
          <circle v-for="i in 12" :key="i" cx="280" cy="132" :r="78 + i * 24" />
          <path d="M0 132h560" />
        </svg>
        <span class="relative flex w-full items-center justify-center gap-[5%]">
          <span v-for="person in speakers" :key="person.slug" class="relative w-[27%]">
            <img :src="person.image" alt="" class="aspect-square w-full rounded-full border-[3px] border-paper object-cover shadow-lg" />
          </span>
        </span>
        <span class="relative inline-flex items-center gap-2 rounded-full bg-[#ffad70] px-4 py-2 text-sm font-bold text-ink transition-colors group-hover:bg-paper sm:px-6 sm:py-3 sm:text-base">
          <svg class="size-4" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 1l12 7-12 7z" fill="currentColor" /></svg>
          Watch the talk
        </span>
      </span>
    </template>
  </YouTubeEmbed>
</template>

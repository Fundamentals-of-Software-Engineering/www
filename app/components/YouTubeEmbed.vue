<script setup>
import { useAudioStore } from '~/stores/audio'

defineProps({
  episode: { type: Object, required: true },
  poster: Boolean,
  dark: Boolean
})

const player = useAudioStore()
const dialog = ref(null)
const watching = ref(false)
const thumbnailFailed = ref(false)

async function watchVideo() {
  player.pause()
  watching.value = true
  await nextTick()
  dialog.value?.showModal()
}
</script>

<template>
  <button
    v-if="episode.videoId"
    type="button"
    aria-haspopup="dialog"
    :aria-label="($slots.poster ? 'Watch the talk ' : 'Watch ') + episode.shortTitle"
    :class="poster
      ? 'group relative block aspect-video w-full overflow-hidden rounded-xl bg-ink ring-1 ring-white/20'
      : ['inline-flex min-h-10 items-center text-sm font-bold hover:underline', dark ? 'text-paper' : 'text-tide']"
    @click="watchVideo"
  >
    <slot v-if="poster && $slots.poster" name="poster" />
    <img v-else-if="poster && !thumbnailFailed" :src="`https://i.ytimg.com/vi/${episode.videoId}/hqdefault.jpg`"
      alt="" loading="lazy" class="absolute inset-0 size-full object-cover"
      @error="thumbnailFailed = true" />
    <span v-if="!poster || !$slots.poster" class="flex items-center gap-1.5" :class="{ 'absolute bottom-[2%] left-1/2 -translate-x-1/2 rounded-full bg-ink px-2.5 py-1 text-xs font-bold text-paper transition-colors group-hover:bg-tide': poster }">
      <svg class="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
        <rect x="2" y="5" width="20" height="14" rx="4"/>
        <path d="M10 9l5 3-5 3z" stroke-linejoin="round" fill="currentColor" />
      </svg>
      Watch
    </span>
  </button>
  <dialog v-if="watching" ref="dialog" :aria-label="episode.shortTitle"
    class="episode-video m-auto w-[min(94vw,64rem)] max-w-none rounded-2xl bg-ink text-paper shadow-2xl backdrop:bg-black/75"
    @click.self="dialog.close()" @close="watching = false">
    <div class="flex items-center gap-3 py-2 pl-5 pr-2">
      <h2 class="flex-1 truncate font-bold">{{ episode.shortTitle }}</h2>
      <button type="button" class="grid size-11 place-items-center rounded-full hover:bg-paper/10" aria-label="Close video" autofocus @click="dialog.close()">
        <svg class="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path d="M5 5l14 14M19 5 5 19" />
        </svg>
      </button>
    </div>
    <iframe
      class="aspect-video max-h-[calc(90dvh-7rem)] w-full bg-black"
      :src="`https://www.youtube-nocookie.com/embed/${episode.videoId}?autoplay=1&playsinline=1`"
      :title="episode.shortTitle"
      allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
      allowfullscreen
    />
    <div class="px-5 py-3 text-right text-sm">
      <a :href="`https://www.youtube.com/watch?v=${episode.videoId}`" target="_blank" rel="noopener noreferrer" class="font-bold hover:underline">Open on YouTube ↗</a>
    </div>
  </dialog>
</template>

<style scoped>
:global(html:has(.episode-video[open])) { overflow: hidden; }
</style>

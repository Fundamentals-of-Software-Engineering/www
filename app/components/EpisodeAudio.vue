<script setup>
import { useAudioStore } from '~/stores/audio'

const props = defineProps({ episode: { type: Object, required: true }, featured: Boolean })
const player = useAudioStore()
const playing = computed(() => player.state.track?.slug === props.episode.slug && player.state.playing)
const position = computed(() => player.progress(props.episode))
const action = computed(() => playing.value ? 'Pause' : position.value ? 'Resume' : 'Play')
</script>

<template>
  <button
    v-if="episode.audioUrl" type="button"
    class="inline-flex min-h-10 items-center justify-center gap-2 whitespace-nowrap font-bold transition-colors"
    :class="featured ? 'rounded-full bg-[#ffac72] px-3 py-3 sm:px-5 text-ink hover:bg-paper' : 'text-sm text-tide hover:underline'"
    @click="player.toggle(episode)"
  >
    <PauseIcon v-if="playing" class="size-3 fill-current" />
    <PlayIcon v-else class="size-3 fill-current" />
    {{ action }}
    <span v-if="featured || (position && !playing)" class="border-l border-current/30 pl-2 text-sm tabular-nums" :class="{ 'max-[385px]:hidden': featured }">
      {{ audioTime(position || episode.duration) }}
    </span>
    <span class="sr-only">{{ episode.shortTitle }}</span>
  </button>
</template>

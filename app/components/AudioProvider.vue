<script setup>
import { useAudioStore } from '~/stores/audio'

const player = useAudioStore()
onMounted(() => window.addEventListener('pagehide', player.record))
onBeforeUnmount(() => {
  window.removeEventListener('pagehide', player.record)
  player.close()
})
</script>

<template>
  <div>
    <slot />
    <AudioPlayer />
  </div>
</template>

<script setup>
// Use the same decorative pattern on the server and client.
const peaks = Array.from({ length: 90 }, (_, i) => {
  const envelope = Math.abs(Math.sin(i * .144) * Math.cos(i * .06))
  return 3 + Math.round((10 + 44 * envelope) * (.48 + .52 * Math.abs(Math.sin(i * 5.17))))
})
</script>

<template>
  <svg aria-hidden="true" viewBox="0 0 450 60" preserveAspectRatio="none" fill="currentColor">
    <rect v-for="(h, i) in peaks" :key="i" :x="i * 5" :y="30 - h / 2" width="2.8" :height="h" rx="1.4" />
  </svg>
</template>

<style scoped>
@media screen and (prefers-reduced-motion: no-preference) {
  svg {
    animation: waveform-in 620ms ease-out 300ms backwards;
  }

  @keyframes waveform-in {
    from { clip-path: inset(0 100% 0 0); }
    to { clip-path: inset(0); }
  }
}
</style>

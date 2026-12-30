<script setup lang="ts">
const dark = ref(false)
const ready = ref(false)

function apply(enabled: boolean) {
  dark.value = enabled
  document.documentElement.dataset.theme = enabled ? 'dark' : 'light'
}

function toggle() {
  apply(!dark.value)
  try { localStorage.setItem('fose:theme', dark.value ? 'dark' : 'light') } catch { /* Session only. */ }
}

function sync(event: StorageEvent) {
  if (event.key === 'fose:theme') apply(event.newValue === 'dark')
}
onMounted(() => {
  apply(document.documentElement.dataset.theme === 'dark')
  ready.value = true
  window.addEventListener('storage', sync)
})
onBeforeUnmount(() => window.removeEventListener('storage', sync))
</script>

<template>
  <button type="button" role="switch" :disabled="!ready" aria-label="Dark mode" :aria-checked="dark"
    :title="dark ? 'Switch to light mode' : 'Switch to dark mode'"
    class="group flex h-11 shrink-0 items-center rounded-full" @click="toggle">
    <span class="flex h-7 w-[3.25rem] items-center rounded-full bg-ink/15 px-0.5 ring-1 ring-inset ring-ink/20 group-hover:ring-tide">
      <span class="grid size-6 place-items-center rounded-full bg-tide text-paper shadow-sm motion-safe:transition-transform"
        :class="{ 'translate-x-6': dark }">
        <svg viewBox="0 0 24 24" class="size-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path v-if="dark" d="M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z" />
          <g v-else>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4" />
          </g>
        </svg>
      </span>
    </span>
  </button>
</template>

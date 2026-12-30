<script setup lang="ts">
import type { NuxtError } from '#app'
const props = defineProps<{ error: NuxtError }>()
const missing = props.error.statusCode === 404
const title = missing ? 'Page not found' : 'Something went wrong'
useSeoMeta({ title: title + ' | FOSE', robots: 'noindex' })
</script>

<template>
  <div class="bg-paper text-ink">
    <MainNavigation />
    <main id="main-content" tabindex="-1" class="site-width flex min-h-[58vh] flex-col justify-center py-16">
      <p class="kicker">Error {{ error.statusCode }}</p>
      <h1 class="editorial mt-6 text-5xl sm:text-7xl">{{ title }}<span class="text-tangerine">.</span></h1>
      <p class="mt-5 text-xl">{{ missing ? 'Check the address or start with one of these pages.' : 'Please try loading this page again.' }}</p>
      <div class="mt-8 flex flex-wrap gap-3">
        <a href="/" class="action-link action-primary">Back home →</a>
        <template v-if="missing">
          <a href="/book#chapters" class="action-link">Chapter guide</a>
          <a href="/podcast" class="action-link">Podcast</a>
          <a href="/resources" class="action-link">Resources</a>
        </template>
        <button v-else class="action-link" type="button" @click="reloadNuxtApp({ force: true })">Try again</button>
      </div>
    </main>
    <Footer />
  </div>
</template>

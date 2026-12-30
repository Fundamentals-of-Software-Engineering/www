<template>
  <AudioProvider>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </AudioProvider>
</template>

<script setup>
const route = useRoute()
const site = useRuntimeConfig().public.siteUrl
const card = computed(() => site + '/share' + (route.path.replace(/\/$/, '') || '/home') + '.png')
useSeoMeta({
  ogImage: card, ogImageWidth: 1200, ogImageHeight: 630, ogImageType: 'image/png',
  twitterCard: 'summary_large_image', twitterImage: card
})
useHead({ link: [{ rel: 'alternate', type: 'application/rss+xml', title: 'FOSE Blog', href: site + '/blog/rss.xml' }] })

onMounted(() => {
  useWebVitals()
})
</script>

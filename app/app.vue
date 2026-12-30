<template>
  <AudioProvider>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </AudioProvider>
</template>

<script setup>
const route = useRoute()
const { siteUrl: site, shareOrigin } = useRuntimeConfig().public
const page = computed(() => route.path.replace(/\/$/, ''))
const card = computed(() => shareOrigin + '/share' + (page.value || '/home') + '.png')
useSeoMeta({
  ogSiteName: 'Fundamentals of Software Engineering', ogLocale: 'en_US',
  ogUrl: () => shareOrigin + page.value,
  ogImage: card, ogImageWidth: 1200, ogImageHeight: 630, ogImageType: 'image/png',
  twitterCard: 'summary_large_image', twitterImage: card
})
useHead({ link: [{ rel: 'alternate', type: 'application/rss+xml', title: 'FOSE Blog', href: site + '/blog/rss.xml' }] })

onMounted(() => {
  useWebVitals()
})
</script>

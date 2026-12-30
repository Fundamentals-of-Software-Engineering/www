<script setup lang="ts">
import { chapters } from '~/data/book'

const path = '/speaking/' + useRoute().params.slug
const { data } = await useAsyncData(path, () => queryCollection('speaking').path(path).first())
const talk = data.value
if (!talk) throw createError({ statusCode: 404, statusMessage: 'Talk not found' })

const schedule = useSpeaking()
const upcoming = schedule.upcoming.filter(e => e.path === path)
const past = schedule.past.filter(e => e.path === path)
const recording = past.find(e => e.videoId)
const speakers = [...new Set([...upcoming, ...past].map(e => e.speakers))].join(' · ')
const related = chapters.filter(chapter => talk.chapters.includes(chapter.number))
const url = 'https://fundamentalsofswe.com' + path
useSeoMeta({
  title: talk.title + ' | Speaking', description: talk.description, ogTitle: talk.title,
  ogDescription: talk.description, ogImageAlt: talk.title, twitterImageAlt: talk.title, ogType: 'website'
})
useHead({ link: [{ rel: 'canonical', href: url }] })
</script>

<template>
  <div class="bg-paper text-ink">
    <main id="main-content" tabindex="-1">
      <header class="ink-grid bg-ink text-paper">
        <div class="site-width grid items-center gap-8 py-10 lg:gap-14 lg:py-16" :class="{ 'lg:grid-cols-2': recording }">
          <div class="intro-sequence max-w-4xl">
            <NuxtLink to="/speaking" class="font-bold text-[#ffb887] hover:underline">← Speaking</NuxtLink>
            <h1 class="editorial mt-7 text-balance text-[min(10vw,3.75rem)]">{{ talk.title }}<span class="text-[#ffad70]">.</span></h1>
            <NuxtLink to="/authors" class="mt-6 inline-block font-bold hover:underline">{{ speakers }}</NuxtLink>
          </div>
          <div v-if="recording" class="intro-feature">
            <TalkVideo :appearance="recording" :title="talk.title" />
            <p class="kicker mt-4 text-[#ffb887]">{{ recording.event }} {{ recording.start.slice(0,4) }}</p>
          </div>
        </div>
      </header>
      <div class="site-width space-y-12 py-12 lg:space-y-16 lg:py-16">
        <div class="grid items-start gap-8 lg:grid-cols-[2fr_1fr] lg:gap-16">
          <section>
            <h2 class="editorial text-4xl">About the talk</h2>
            <p class="my-5 text-xl font-semibold">{{ talk.description }}</p>
            <ContentRenderer :value="talk" class="prose max-w-prose text-ink/85 prose-a:text-tide sm:prose-lg" />
          </section>
          <aside class="rounded-xl border border-ink/15 bg-tide/[.05] p-6">
            <h2 class="kicker">In the book</h2>
            <NuxtLink v-for="chapter in related" :key="chapter.label" :to="'/book#chapter-' + chapter.label"
              class="mt-5 flex gap-3 font-bold hover:text-tide"><span class="font-mono text-tide">{{ chapter.label }}</span>{{ chapter.title }} →</NuxtLink>
          </aside>
        </div>
        <section v-if="upcoming.length">
          <h2 class="editorial mb-6 text-4xl">Upcoming appearances</h2>
          <AppearanceList :events="upcoming" upcoming />
        </section>
        <section v-if="past.length">
          <h2 class="editorial mb-6 text-4xl">Past appearances</h2>
          <AppearanceList :events="past" />
        </section>
      </div>
      <SpeakerInvite />
    </main>
    <Footer />
  </div>
</template>

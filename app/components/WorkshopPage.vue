<script setup lang="ts">
import { workshops, workshopDate } from '~/data/workshops'

const props = defineProps<{ slug: string }>()
const workshop = workshops.find(item => item.slug === props.slug)
if (!workshop) throw createError({ statusCode: 404, statusMessage: 'Event not found' })

const hasLabs = workshop.format === 'Workshop'
const now = useState('workshops-now', () => Date.now())
const upcoming = workshop.date.getTime() >= now.value
const event = workshop.event + ' ' + workshop.date.getUTCFullYear()
const title = event + ' | ' + workshop.title
const url = 'https://fundamentalsofswe.com/workshops/' + props.slug
useSeoMeta({
  title, description: workshop.description, ogTitle: title, ogDescription: workshop.description,
  ogImageAlt: title, twitterImageAlt: title, ogType: 'website'
})
useHead({ link: [{ rel: 'canonical', href: url }] })
useStructuredData({
  '@type': 'Event', name: event + ' · ' + workshop.title, url,
  startDate: workshop.time ? workshop.date.toISOString() : workshop.date.toISOString().slice(0, 10),
  location: { '@type': 'Place', name: workshop.venue, address: workshop.address },
  description: workshop.description
})
</script>

<template>
  <div class="bg-paper text-ink">
    <main id="main-content" tabindex="-1">
      <header class="ink-grid bg-ink text-paper">
        <div class="site-width grid items-center gap-9 py-10 sm:py-14 lg:grid-cols-[1fr_20rem] lg:gap-12 lg:py-16">
          <div class="intro-sequence">
            <NuxtLink to="/workshops" class="inline-block font-bold text-[#ffb887] hover:underline">← All workshops</NuxtLink>
            <p class="kicker mt-8 text-[#8fd9ca]">{{ workshop.format }} · {{ event }}</p>
            <h1 class="editorial mt-4 text-balance text-[min(9.8vw,3.25rem)] lg:text-[min(4.8vw,4rem)]">
              {{ workshop.title }}<span class="text-[#ffad70]">.</span>
            </h1>
            <p v-if="workshop.tagline" class="mt-5 font-serif text-2xl italic">{{ workshop.tagline }}</p>
            <NuxtLink to="/authors" class="mt-5 inline-block font-semibold text-paper/85 hover:underline">
              Nathaniel Schutta &amp; Dan Vega
            </NuxtLink>
          </div>
          <div class="intro-feature rounded-2xl border border-paper/25 bg-[#163e46] p-5 sm:p-7">
            <time :datetime="workshop.date.toISOString()" class="text-xl font-bold">{{ workshopDate(workshop.date) }}</time>
            <p v-if="workshop.time" class="mt-1 text-sm text-paper/80">
              {{ workshop.time }}<span v-if="workshop.duration"> · {{ workshop.duration }}</span>
            </p>
            <p class="mt-4 font-bold">{{ workshop.venue }}</p>
            <p class="mt-1 text-sm leading-6 text-paper/80">{{ workshop.address }}</p>
            <div class="mt-5 flex flex-wrap items-center gap-4 text-sm font-bold">
              <a v-if="upcoming && workshop.eventUrl" :href="workshop.eventUrl" class="text-[#ffb887] hover:underline">
                {{ hasLabs ? 'Register' : 'Event website' }} ↗
              </a>
              <a v-if="hasLabs" class="rounded-lg bg-[#ffad70] px-4 py-3 text-ink hover:bg-paper" href="#labs">Explore labs ↓</a>
              <a v-if="workshop.slidesUrl" :href="workshop.slidesUrl" :download="slug + '-slides.pdf'"
                :class="hasLabs ? 'hover:underline' : 'rounded-lg bg-[#ffad70] px-4 py-3 text-ink hover:bg-paper'">Slides (PDF) ↓</a>
              <a v-if="workshop.hasSetup" href="#before-the-workshop" class="hover:underline">Setup ↓</a>
            </div>
          </div>
        </div>
      </header>
      <div class="site-width grid items-start gap-8 py-10 sm:py-14 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16">
        <nav aria-label="On this page" class="lg:sticky lg:top-28">
          <p class="kicker">On this page</p>
          <div class="mt-4 flex flex-wrap gap-x-6 gap-y-3 font-bold text-tide lg:flex-col lg:gap-y-4">
            <a href="#overview" class="hover:underline">Overview</a>
            <a href="#takeaways" class="hover:underline">{{ hasLabs ? 'What you’ll learn' : 'Key ideas' }}</a>
            <a v-if="hasLabs" href="#prerequisites" class="hover:underline">Prerequisites</a>
            <a v-if="workshop.hasSetup" href="#before-the-workshop" class="hover:underline">Setup</a>
            <a v-if="hasLabs" href="#labs" class="hover:underline">Labs</a>
            <a href="#resources" class="hover:underline">Resources</a>
          </div>
        </nav>
        <div class="workshop-body min-w-0">
          <slot :workshop="workshop" />
        </div>
      </div>
      <div class="border-t border-ink/15 bg-tide/[.055] py-10">
        <div class="site-width flex flex-wrap items-center justify-between gap-5">
          <NuxtLink to="/workshops" class="font-bold text-tide hover:underline">← All workshops</NuxtLink>
          <NuxtLink to="/speaking/fundamentals-in-the-age-of-ai" class="font-bold text-tide hover:underline">Watch the talk →</NuxtLink>
          <NuxtLink to="/book#chapters" class="action-link">Explore the chapter guide →</NuxtLink>
        </div>
      </div>
    </main>
    <Footer />
  </div>
</template>

<style scoped>
.workshop-body {
  overflow-wrap: anywhere;
}
.workshop-body :deep(section) {
  scroll-margin-top: 7rem;
}
.workshop-body :deep(section + section) {
  @apply mt-12 border-t border-ink/20 pt-10;
}
</style>

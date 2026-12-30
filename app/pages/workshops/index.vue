<script setup lang="ts">
import { workshops } from '~/data/workshops'

const title = 'Workshops | Fundamentals of Software Engineering'
const description = 'Practice reading code, testing changes, and reviewing AI-generated code with labs and slides from Nate Schutta and Dan Vega’s workshops and talks.'
const url = 'https://fundamentalsofswe.com/workshops'
useSeoMeta({
  title, description, ogTitle: title, ogDescription: description, ogImageAlt: title, twitterImageAlt: title, ogType: 'website'
})
useHead({ link: [{ rel: 'canonical', href: url }] })

const now = useState('workshops-now', () => Date.now())
const upcoming = workshops.filter(w => w.date.getTime() >= now.value).sort((a, b) => +a.date - +b.date)
const past = workshops.filter(w => w.date.getTime() < now.value).sort((a, b) => +b.date - +a.date)
const filters = [
  { label: 'All', events: past },
  { label: 'Labs', events: past.filter(w => w.format === 'Workshop') },
  { label: 'Slides', events: past.filter(w => w.slidesUrl) }
]
const selected = ref(0)
const archive = computed(() => filters[selected.value]!.events)
</script>

<template>
  <div class="bg-paper text-ink">
    <main id="main-content" tabindex="-1">
      <header class="ink-grid bg-ink text-paper">
        <div class="site-width grid items-center gap-8 py-10 sm:py-14 lg:grid-cols-2 lg:gap-14 lg:py-16">
          <div class="intro-sequence">
            <NuxtLink to="/authors" class="kicker w-fit text-[#ffb887] hover:underline">Nate Schutta &amp; Dan Vega</NuxtLink>
            <h1 class="editorial mt-5 text-[min(13.5vw,5rem)]">Workshops<span class="text-[#ffad70]">.</span></h1>
            <p class="mt-5 max-w-lg text-pretty text-lg leading-8 text-paper/85 lg:text-xl">
              How do you review code you didn’t write? Try a quick code review, then explore the labs and slides from our workshops on software engineering in the age of AI.
            </p>
            <div class="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4 font-bold">
              <a v-if="upcoming.length" href="#upcoming" class="text-[#ffb887] hover:underline">Upcoming events ↓</a>
              <a v-if="past.length" href="#archive" class="text-[#8fd9ca] hover:underline">Browse the archive ↓</a>
              <NuxtLink to="/speaking" class="hover:underline">All talks →</NuxtLink>
              <a href="https://github.com/Fundamentals-of-Software-Engineering/workshop" class="hover:underline">Labs on GitHub ↗</a>
            </div>
          </div>
          <WorkshopExercise />
        </div>
      </header>

      <div class="site-width py-12 lg:py-16">
        <section v-if="upcoming.length" id="upcoming" class="mb-12 scroll-mt-28" aria-labelledby="upcoming-title">
          <h2 id="upcoming-title" class="editorial mb-7 text-4xl lg:text-5xl">Upcoming events</h2>
          <WorkshopList :events="upcoming" upcoming />
        </section>

        <section v-if="past.length" id="archive" class="scroll-mt-28" aria-labelledby="archive-title">
          <div class="mb-7 flex flex-wrap items-center justify-between gap-5">
            <h2 id="archive-title" class="editorial text-4xl lg:text-5xl">Event archive</h2>
            <div class="flex gap-2" role="group" aria-label="Filter past events by resource">
              <button v-for="(filter, index) in filters" :key="filter.label" type="button"
                :aria-pressed="selected === index" @click="selected = index"
                class="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/20 px-3 text-sm font-bold hover:border-tide aria-pressed:border-tide aria-pressed:bg-tide aria-pressed:text-white sm:px-5">
                {{ filter.label }} <span class="font-mono text-xs">{{ filter.events.length }}</span>
              </button>
            </div>
          </div>
          <span class="sr-only" aria-live="polite">{{ archive.length }} events shown</span>
          <WorkshopList v-if="archive.length" :events="archive" />
          <p v-else>No events have these materials yet.</p>
        </section>
        <p v-if="!workshops.length">No workshops are scheduled yet.</p>
      </div>
    </main>
    <Footer />
  </div>
</template>

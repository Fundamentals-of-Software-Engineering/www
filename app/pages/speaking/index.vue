<script setup lang="ts">
import { featuredVideo, jointAppearances } from '~/data/speaking'

const { data: topics } = await useAsyncData('speaking-titles', () =>
  queryCollection('speaking').select('path', 'title').all()
)
const { upcoming, past } = useSpeaking(jointAppearances)
const feature = past.find(e => e.videoId === featuredVideo)
const featuredTalk = topics.value?.find(t => t.path === feature?.path)

const url = 'https://fundamentalsofswe.com/speaking'
const title = 'Speaking | Fundamentals of Software Engineering'
const description = 'Find Nate Schutta and Dan Vega’s upcoming conferences, watch their talks, and explore slides and workshop labs.'
useSeoMeta({
  title, description, ogTitle: title, ogDescription: description, ogImageAlt: title, twitterImageAlt: title, ogType: 'website'
})
useHead({ link: [{ rel: 'canonical', href: url }] })
useEventSchema(upcoming, topics.value ?? [])
</script>

<template>
  <div class="bg-paper text-ink">
    <main id="main-content" tabindex="-1">
      <header class="ink-grid bg-ink text-paper">
        <div class="site-width grid items-center gap-9 py-10 sm:py-14 lg:grid-cols-2 lg:gap-16 lg:py-16">
          <div class="intro-sequence">
            <NuxtLink to="/authors" class="kicker w-fit text-[#ffb887] hover:underline">Nate Schutta &amp; Dan Vega</NuxtLink>
            <h1 class="editorial mt-5 text-[min(16vw,5.5rem)]">Speaking<span class="text-[#ffad70]">.</span></h1>
            <p class="mt-5 max-w-lg text-pretty text-lg leading-8 text-paper/85 lg:text-xl">Join us at a conference, catch a talk you missed, or take a workshop back to your team.</p>
            <div class="mt-8 flex flex-wrap items-center gap-x-4 gap-y-4 text-sm font-bold sm:gap-x-6 sm:text-base">
              <a v-if="past.length" href="#past" class="rounded-lg bg-[#ffad70] px-3 py-3 text-ink sm:px-5 hover:bg-paper">Past appearances ↓</a>
              <NuxtLink to="/workshops" class="text-[#8fd9ca] hover:underline">Workshops →</NuxtLink>
              <a href="#invite" class="hover:underline">Invite us ↓</a>
            </div>
          </div>
          <div v-if="feature && featuredTalk" class="intro-feature min-w-0">
            <TalkVideo :appearance="feature" :title="featuredTalk.title" />
            <div class="mt-4 flex items-center justify-between gap-4 text-sm font-bold">
              <p class="kicker text-[#ffb887]">{{ feature.event }} {{ feature.start.slice(0, 4) }}</p>
              <a v-if="feature.slidesUrl" :href="feature.slidesUrl" class="hover:underline">Slides ↗</a>
            </div>
            <NuxtLink :to="featuredTalk.path" class="mt-2 block text-balance text-xl font-bold leading-tight hover:underline">{{ featuredTalk.title }} →</NuxtLink>
          </div>
        </div>
      </header>

      <section v-if="upcoming.length" id="upcoming" class="site-width scroll-mt-20 py-12 lg:py-16">
        <h2 class="editorial mb-7 text-4xl lg:text-5xl">Where to find us<span class="text-tide">.</span></h2>
        <AppearanceList :events="upcoming" :topics="topics ?? []" upcoming />
      </section>

      <section v-if="past.length" id="past" class="scroll-mt-20 border-t border-ink/15 bg-tide/[.045] py-12 lg:py-16">
        <div class="site-width">
          <h2 class="editorial mb-7 text-4xl lg:text-5xl">Past appearances<span class="text-tide">.</span></h2>
          <AppearanceList :events="past" />
        </div>
      </section>
      <SpeakerInvite />
    </main>
    <Footer />
  </div>
</template>

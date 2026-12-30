<script setup lang="ts">
import { chapters, oreillyUrl, readingPaths, repoUrl } from '~/data/book'

const route = useRoute()
const current = computed(() => readingPaths.find(path => path.id === route.query.path) ?? readingPaths[0]!)
const selection = computed(() => chapters.filter(chapter => current.value.numbers.includes(chapter.number)))

// A URL fragment is available only in the browser. Resolve it after hydration
// so a chapter linked from the homepage opens in the correct place.
function openLinkedChapter() {
  if (!route.hash.startsWith('#chapter-')) return
  const target = document.getElementById(route.hash.slice(1))
  if (target instanceof HTMLDetailsElement) {
    target.open = true
    target.scrollIntoView()
  }
}
onMounted(openLinkedChapter)
watch(() => route.hash, openLinkedChapter, { flush: 'post' })

const url = 'https://fundamentalsofswe.com/book'
const title = 'Fundamentals of Software Engineering | Chapter Guide'
const description = 'Explore all 15 chapters of the O’Reilly book by Nathaniel Schutta and Dan Vega. Find exercises, reading paths, chapter resources, and podcast episodes.'
useSeoMeta({
  title, description, ogImageAlt: title, twitterImageAlt: title, ogTitle: title, ogDescription: description, ogType: 'book'
})
useHead({ link: [{ rel: 'canonical', href: url }] })
useBookSchema()
</script>

<template>
  <div class="bg-paper text-ink">
    <main id="main-content" tabindex="-1">
      <header class="site-width grid items-center gap-y-8 py-10 md:grid-cols-[36%_1fr] md:gap-x-[7%] md:py-16 lg:py-20">
        <div class="intro-sequence">
          <p class="kicker max-[370px]:gap-2 max-[370px]:text-[.65rem] max-[370px]:tracking-wider">O’Reilly Media <span aria-hidden="true">·</span> November 2025</p>
          <h1 class="editorial mt-5 text-balance text-[min(10.2vw,4rem)] md:text-[min(5.1vw,4.25rem)]">
            Fundamentals <em class="font-normal text-tide">of</em> Software Engineering<span class="text-tangerine">.</span>
          </h1>
          <p class="mt-3 font-serif text-2xl italic text-tide lg:text-3xl">From Coder to Engineer</p>
          <NuxtLink to="/authors" class="mt-5 inline-block font-bold hover:text-tide hover:underline">
            Nathaniel Schutta &amp; Dan Vega
          </NuxtLink>
          <p class="mt-5 max-w-xl text-pretty text-lg leading-8 text-ink/80">
            Your first ticket is a bug in a service you’ve never touched. Where do you start?
            Nate and Dan walk through how to read the code, test a fix, explain your decisions,
            and get the change into production.
          </p>
          <BookLinks class="mt-7" />
          <div class="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-bold text-tide">
            <a href="#chapters" class="hover:underline">Chapter guide ↓</a>
            <NuxtLink to="/blog/korean-and-portuguese-editions#editions" class="hover:underline">Korean and Portuguese editions →</NuxtLink>
            <NuxtLink to="/#testimonials" class="hover:underline">Read reviews →</NuxtLink>
          </div>
        </div>
        <div class="book-art intro-feature relative isolate grid place-items-center overflow-hidden rounded-2xl bg-ink md:col-start-1 md:row-start-1">
          <img src="/images/fose_cover_final.jpg" width="458" height="600" fetchpriority="high"
            alt="The O’Reilly cover of Fundamentals of Software Engineering" class="w-[68%] shadow-[-8px_14px_26px_#061d24aa]" />
          <p class="absolute bottom-[6%] font-mono text-xs uppercase tracking-widest text-paper">15 chapters · 404 pages</p>
        </div>
      </header>

      <section id="chapters" aria-labelledby="chapter-heading" class="scroll-mt-16 border-t border-ink/15 bg-white/40 py-12 lg:scroll-mt-20 lg:py-20">
        <div class="site-width grid items-start gap-8 lg:grid-cols-[19rem_1fr] lg:gap-16 xl:gap-24">
          <div class="lg:sticky lg:top-28">
            <h2 id="chapter-heading" class="editorial text-4xl xl:text-[2.7rem]">Chapter guide</h2>
            <p class="mt-4 text-pretty leading-7 text-ink/75">Follow the book in order or pick a reading path for the work in front of you.</p>
            <nav class="mt-6 flex flex-wrap gap-2 lg:flex-col" aria-label="Reading paths">
              <NuxtLink v-for="path in readingPaths" :key="path.id"
                :to="{ path: '/book', query: path.id === 'all' ? {} : { path: path.id }, hash: '#chapters' }"
                :aria-current="current.id === path.id ? 'true' : 'false'"
                class="flex min-h-11 items-center justify-between gap-3 rounded-lg border px-3 py-2 text-sm font-bold lg:px-4 lg:py-3 lg:text-base"
                :class="current.id === path.id ? 'border-tide bg-tide text-white' : 'border-ink/15 hover:border-tide hover:text-tide'">
                {{ path.title }} <span class="font-mono text-xs">{{ path.numbers.length }}</span>
              </NuxtLink>
            </nav>
          </div>
          <div :key="current.id">
            <details v-for="(chapter, index) in selection" :id="'chapter-' + chapter.label" :key="chapter.label"
              :open="index === 0" class="group scroll-mt-24 border-t border-ink/20 last:border-b">
              <summary class="flex cursor-pointer list-none items-center gap-3 py-5 font-bold hover:text-tide sm:gap-5 sm:py-6 [&::-webkit-details-marker]:hidden">
                <span class="font-mono text-sm text-tide sm:text-lg">{{ chapter.label }}</span>
                <span class="text-lg leading-tight tracking-tight sm:text-2xl">{{ chapter.title }}</span>
                <svg viewBox="0 0 20 20" class="ml-auto size-5 shrink-0 text-tide" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <path d="M2 10h16" /><path d="M10 2v16" class="group-open:hidden" />
                </svg>
              </summary>
              <div class="max-w-2xl pb-7 sm:ml-10">
                <p class="text-pretty font-serif text-xl leading-snug sm:text-2xl">{{ chapter.question }}</p>
                <p class="mt-4 leading-7 text-ink/80"><strong class="text-ink">Try it.</strong> {{ chapter.exercise }}</p>
                <div class="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm font-bold text-tide">
                  <a :href="oreillyUrl + 'ch' + chapter.label + '.html'" class="hover:underline">Read on O’Reilly ↗</a>
                  <a :href="repoUrl + '/tree/main/CH_' + chapter.label" class="hover:underline">Chapter on GitHub ↗</a>
                </div>
                <NuxtLink v-if="chapter.episode" :to="'/podcast/' + chapter.episode.slug"
                  class="mt-5 flex items-center gap-3 rounded-lg bg-tide/[.06] p-4 text-sm font-bold hover:bg-tide/10">
                  <svg viewBox="0 0 24 24" class="size-6 shrink-0 text-tide" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
                    <path d="M3 15v-3a9 9 0 0 1 18 0v3M3 15a2 2 0 0 1 2-2h2v8H5a2 2 0 0 1-2-2zm18 0a2 2 0 0 0-2-2h-2v8h2a2 2 0 0 0 2-2z" />
                  </svg>
                  <span><span class="block text-xs font-medium text-tide">On the podcast</span>{{ chapter.episode.title }}</span>
                  <span class="ml-auto text-lg text-tide" aria-hidden="true">→</span>
                </NuxtLink>
              </div>
            </details>
          </div>
        </div>
      </section>
      <section class="bg-ink py-12 text-paper">
        <div class="site-width flex flex-wrap items-center justify-between gap-6">
          <h2 class="editorial text-3xl sm:text-4xl">Book resources</h2>
          <div class="flex flex-wrap gap-x-8 gap-y-4 font-bold">
            <NuxtLink to="/resources" class="hover:underline">Reading and tools →</NuxtLink>
            <a :href="repoUrl" class="hover:underline">Companion repository ↗</a>
            <a href="https://www.oreilly.com/catalog/0636920814221/errata" class="hover:underline">Errata ↗</a>
            <NuxtLink to="/blog/hello-fundamentals-of-swe" class="hover:underline">Why we wrote it →</NuxtLink>
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </div>
</template>

<style scoped>
.book-art {
  aspect-ratio: 4 / 5;
  padding-bottom: 6%;
  background-image: linear-gradient(#cde5df10 1px, transparent 1px), linear-gradient(90deg, #cde5df10 1px, transparent 1px);
  background-size: 28px 28px;
}
.book-art::before {
  content: '';
  position: absolute;
  z-index: -1;
  width: 92%;
  aspect-ratio: 1;
  border-radius: 50%;
  border: 1px dashed #84c8be88;
  box-shadow: 0 0 0 2rem #84c8be09, 0 0 0 4rem #84c8be08;
}
@media (max-width: 767px) {
  .book-art { width: min(100%, 20rem); margin-inline: auto; }
}
</style>

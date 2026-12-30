<script setup>
import { authors } from '~/data/authors'

const title = 'Meet the authors | Fundamentals of Software Engineering'
const description = 'Meet Nathaniel Schutta and Dan Vega, the authors of Fundamentals of Software Engineering and cohosts of the FOSE Podcast.'
const url = 'https://fundamentalsofswe.com/authors'

useSeoMeta({
  title, description, ogTitle: title, ogDescription: description,
  ogImageAlt: title, twitterImageAlt: title, ogType: 'website', twitterTitle: title,
  twitterDescription: description
})
useHead({ link: [{ rel: 'canonical', href: url }] })
</script>

<template>
  <div class="bg-paper text-ink">
    <main id="main-content" tabindex="-1">
      <header class="authors-hero bg-ink text-paper">
        <div class="intro-sequence site-width pt-12 pb-24 text-center sm:pt-16 lg:pt-20 lg:pb-32">
          <h1 class="editorial text-balance text-[min(10.7vw,4.75rem)]">
            Meet <em class="font-normal text-[#8fd9ca]">the</em> authors<span class="text-[#ffad70]">.</span>
          </h1>
          <p class="mx-auto mt-5 max-w-2xl text-balance text-lg leading-7 text-paper/85 lg:text-xl lg:leading-8">
            Nate Schutta and Dan Vega wrote <NuxtLink to="/book" class="font-bold text-paper hover:underline">Fundamentals of Software Engineering</NuxtLink>
            and host the <NuxtLink to="/podcast" class="font-bold text-paper hover:underline">FOSE Podcast</NuxtLink>.
          </p>
        </div>
      </header>

      <div class="site-width relative -mt-12 grid gap-y-10 pb-12 md:grid-cols-2 md:gap-x-12 md:gap-y-0 lg:-mt-16 lg:gap-x-20 lg:pb-16">
        <article v-for="author in authors" :id="author.slug" :key="author.slug" :aria-labelledby="author.slug + '-name'"
          class="intro-feature min-w-0 scroll-mt-28 md:row-span-3 md:grid md:grid-rows-subgrid max-md:last:border-t max-md:last:border-ink/20 max-md:last:pt-10">
          <div class="flex flex-col items-start gap-5 xl:flex-row xl:items-end xl:gap-7">
            <NuxtImg :src="author.image" alt="" width="320" height="320" format="webp"
              class="size-32 shrink-0 rounded-full bg-paper object-cover ring-[6px] ring-paper lg:size-40" />
            <div class="xl:pt-20">
              <p class="kicker text-[.65rem] sm:text-xs">{{ author.role }}</p>
              <h2 :id="author.slug + '-name'" class="editorial mt-3 text-4xl lg:text-[min(2.9vw,2.5rem)]">{{ author.name }}</h2>
            </div>
          </div>
          <div class="mt-6 space-y-4 text-pretty text-lg leading-8 text-ink/85">
            <p v-for="paragraph in author.bio" :key="paragraph">{{ paragraph }}</p>
          </div>
          <div class="mt-6 border-t border-ink/20 pt-4">
            <a :href="author.website" target="_blank" rel="noopener noreferrer"
              class="inline-flex min-h-10 items-center gap-2 text-lg font-bold text-tide hover:underline">
              {{ author.website.replace(/^https?:\/\/(www\.)?/, '') }} <span aria-hidden="true">↗</span>
            </a>
            <AuthorLinks :author="author" />
          </div>
        </article>
      </div>

      <aside class="border-t border-ink/10 bg-tide/[.055] py-12 lg:py-16" aria-labelledby="story-heading">
        <div class="site-width flex flex-col items-start justify-between gap-7 lg:flex-row lg:items-center">
          <div class="max-w-2xl">
            <h2 id="story-heading" class="kicker">Why we wrote the book</h2>
            <blockquote class="mt-5 text-pretty font-serif text-2xl leading-snug tracking-tight sm:text-3xl">
              “We wrote this book because we wish someone had handed it to us early in our careers.”
            </blockquote>
            <NuxtLink to="/blog/hello-fundamentals-of-swe" class="mt-4 inline-block font-bold text-tide hover:underline">
              Read Dan’s introduction <span aria-hidden="true">→</span>
            </NuxtLink>
          </div>
          <div class="flex flex-wrap gap-3 lg:shrink-0 max-sm:[&>a]:grow max-sm:[&>a]:px-3 max-sm:[&>a]:text-sm">
            <NuxtLink class="action-link action-primary" to="/book">Explore the book</NuxtLink>
            <NuxtLink class="action-link" to="/podcast/hello-fundamentals">Episode 1 <span aria-hidden="true">→</span></NuxtLink>
          </div>
        </div>
      </aside>
    </main>
    <Footer />
  </div>
</template>

<style scoped>
.authors-hero {
  background-image: radial-gradient(ellipse at center, #102e37 15%, transparent 85%),
    linear-gradient(#9cdaca12 1px, transparent 1px), linear-gradient(90deg, #9cdaca12 1px, transparent 1px);
  background-size: auto, 32px 32px, 32px 32px;
}
</style>

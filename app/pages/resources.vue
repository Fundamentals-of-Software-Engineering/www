<script setup lang="ts">
import { chapters } from '~/data/book'
import { collections } from '~/data/resources'

const title = 'Resources | Fundamentals of Software Engineering'
const description = 'Books, tools, articles, and hands-on labs to explore alongside each part of Fundamentals of Software Engineering.'
const url = 'https://fundamentalsofswe.com/resources'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description, ogImageAlt: title, twitterImageAlt: title, ogType: 'website' })
useHead({ link: [{ rel: 'canonical', href: url }] })
</script>

<template>
  <div class="bg-paper text-ink">
    <main id="main-content" tabindex="-1">
      <header class="ink-grid bg-ink text-paper">
        <div class="site-width grid items-center gap-9 py-12 lg:grid-cols-[1.3fr_1fr] lg:gap-16 lg:py-16">
          <div class="intro-sequence">
            <NuxtLink to="/book#chapters" class="kicker w-fit text-[#ffb887] hover:underline">Beyond the book</NuxtLink>
            <h1 class="editorial mt-5 text-[min(14vw,5.5rem)]">Resources<span class="text-[#ffad70]">.</span></h1>
            <p class="mt-5 max-w-lg text-pretty text-xl leading-8 text-paper/85">Go deeper on a chapter, try a lab, or find a starting point for your next team discussion.</p>
          </div>
          <nav aria-label="Resource topics" class="intro-feature divide-y divide-paper/20 border-y border-paper/20">
            <a v-for="(group, i) in collections" :key="group.id" :href="'#' + group.id" class="flex items-center gap-4 py-4 font-bold hover:text-[#8fd9ca] sm:text-lg">
              <span class="font-mono text-sm text-[#ffb887]">0{{ i + 1 }}</span>{{ group.title }}<span aria-hidden="true" class="ml-auto">↓</span>
            </a>
          </nav>
        </div>
      </header>
      <div class="site-width divide-y divide-ink/20">
        <section v-for="(group, i) in collections" :id="group.id" :key="group.id"
          class="grid scroll-mt-20 items-start gap-7 py-10 lg:grid-cols-[1fr_1.8fr] lg:gap-20 lg:py-16">
          <div class="lg:sticky lg:top-28">
            <p class="kicker">Topic 0{{ i + 1 }}</p>
            <h2 class="editorial my-5 text-balance text-4xl lg:text-[2.7rem]">{{ group.title }}</h2>
            <NuxtLink v-for="ch in chapters.filter(c => group.chapters.includes(c.number))" :key="ch.label"
              :to="'/book#chapter-' + ch.label" class="flex gap-3 py-1.5 text-sm font-bold text-tide hover:underline">
              <span class="font-mono">{{ ch.label }}</span>{{ ch.title }} →
            </NuxtLink>
          </div>
          <ul class="divide-y divide-ink/15">
            <li v-for="item in group.items" :key="item.href" class="py-5 first:pt-0 last:pb-0">
              <NuxtLink data-resource :to="item.href" class="group block">
                <span class="text-sm font-bold text-tide">{{ item.source }}</span>
                <h3 class="mt-1 flex justify-between gap-4 text-balance text-2xl font-bold leading-tight tracking-tight group-hover:text-tide">
                  {{ item.title }} <span aria-hidden="true" class="text-tide">{{ item.href.startsWith('/') ? '→' : '↗' }}</span>
                </h3>
                <p class="mt-2 max-w-prose text-pretty leading-7 text-ink/80">{{ item.note }}</p>
              </NuxtLink>
            </li>
          </ul>
        </section>
      </div>
    </main>
    <Footer />
  </div>
</template>

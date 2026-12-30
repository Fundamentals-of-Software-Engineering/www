<script setup lang="ts">
const { data: posts } = await useBlogPosts()
const latest = posts.value?.[0]
const url = 'https://fundamentalsofswe.com/blog'
const title = 'Blog | Fundamentals of Software Engineering'
const description = 'Notes from Nate Schutta and Dan Vega on reading code, working on a team, and writing Fundamentals of Software Engineering.'
useSeoMeta({
  title, description, ogTitle: title, ogDescription: description, ogImageAlt: title, twitterImageAlt: title, ogType: 'website'
})
useHead({ link: [{ rel: 'canonical', href: url }] })
</script>

<template>
  <div class="bg-paper text-ink">
    <main id="main-content" tabindex="-1">
      <header class="ink-grid bg-ink text-paper">
        <div class="site-width grid items-center gap-10 py-12 lg:grid-cols-[.85fr_1.15fr] lg:gap-20 lg:py-20">
          <div class="intro-sequence">
            <NuxtLink class="kicker w-fit text-[#ffb887] hover:underline" to="/authors">Nate Schutta &amp; Dan Vega</NuxtLink>
            <h1 class="editorial mt-5 text-[min(17vw,5.5rem)] lg:text-[min(7.25vw,5.5rem)]">The blog<span class="text-[#ffad70]">.</span></h1>
            <p class="mt-5 max-w-md text-pretty text-xl leading-8 text-paper/85">Notes on the code we read, the teams we work with, and what we’re learning along the way.</p>
          </div>
          <article v-if="latest" class="intro-feature theme-surface rounded-2xl bg-paper p-6 text-ink shadow-lg sm:p-9">
            <p class="kicker">Latest post</p>
            <h2 class="editorial mt-5 text-balance text-3xl sm:text-[2.55rem] sm:leading-[1.1]">
              <NuxtLink :to="latest.path" class="hover:text-tide">{{ latest.title }}</NuxtLink>
            </h2>
            <p class="mt-4 text-pretty text-lg leading-7 text-ink/80">{{ latest.description }}</p>
            <div class="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-ink/15 pt-5">
              <BlogByline :post="latest" />
              <NuxtLink :to="latest.path" class="font-bold text-tide hover:underline">Read post →</NuxtLink>
            </div>
          </article>
        </div>
      </header>
      <section v-if="posts && posts.length > 1" class="site-width py-12 lg:py-16">
        <div class="mb-7 flex flex-wrap items-baseline justify-between gap-4">
          <h2 class="editorial text-4xl lg:text-5xl">More from the blog<span class="text-tide">.</span></h2>
          <a href="/blog/rss.xml" class="inline-flex items-center gap-2 font-bold text-tide hover:underline">
            <svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
              <circle cx="5" cy="19" r="1.5" fill="currentColor"/><path d="M4 11a9 9 0 0 1 9 9M4 5a15 15 0 0 1 15 15"/>
            </svg>
            RSS feed
          </a>
        </div>
        <div class="grid gap-x-14 md:grid-cols-2">
          <BlogCard v-for="post in posts.slice(1)" :key="post.path" :post="post" />
        </div>
      </section>
    </main>
    <Footer />
  </div>
</template>

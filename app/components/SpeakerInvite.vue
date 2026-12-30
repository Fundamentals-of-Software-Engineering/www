<script setup>
import { authors } from '~/data/authors'
</script>

<template>
  <section id="invite" class="ink-grid scroll-mt-20 bg-ink py-12 text-paper lg:py-16">
    <div class="site-width flex flex-wrap items-center gap-7 lg:gap-10">
      <NuxtLink to="/authors" aria-label="Meet Nate and Dan" class="flex -space-x-4">
        <img v-for="author in authors" :key="author.slug" :src="author.image" alt="" width="96" height="96" loading="lazy"
          class="size-20 rounded-full border-4 border-ink object-cover lg:size-24" />
      </NuxtLink>
      <div class="max-w-xl">
        <h2 class="editorial text-4xl">Invite us to speak<span class="text-[#ffad70]">.</span></h2>
        <p class="mt-3 text-lg text-paper/85">Tell us about your audience, dates, and location. We give keynotes, conference talks, and hands-on workshops.</p>
      </div>
      <a href="mailto:hello@fundamentalsofswe.com?subject=Speaking%20invitation" class="rounded-lg bg-[#ffad70] px-5 py-3 font-bold text-ink hover:bg-paper xl:ml-auto">Email Nate &amp; Dan ↗</a>
    </div>
  </section>
</template>

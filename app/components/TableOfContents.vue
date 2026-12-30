<template>
  <section id="table-of-contents" class="scroll-mt-28" aria-label="Table of contents">
    <details
      v-for="(group, index) in groups"
      :key="group.title"
      class="group border-t border-ink/20 last:border-b"
    >
      <summary class="flex cursor-pointer list-none items-center gap-3 py-5 text-lg font-bold hover:text-tide lg:text-xl [&::-webkit-details-marker]:hidden">
        <span class="font-mono text-sm text-tide">0{{ index + 1 }}</span>
        {{ group.title }}
        <svg viewBox="0 0 20 20" class="ml-auto size-5 shrink-0" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path d="M2 10h16" /><path d="M10 2v16" class="group-open:hidden" />
        </svg>
      </summary>
      <ul class="mb-5 ml-7 space-y-1 text-ink/80">
        <li v-for="chapter in group.chapters" :key="chapter.label">
          <NuxtLink :to="`/book#chapter-${chapter.label}`" class="inline-block py-1 hover:text-tide hover:underline">
            {{ chapter.title }}
          </NuxtLink>
        </li>
      </ul>
    </details>
  </section>
</template>

<script setup>
import { chapters } from '~/data/book'

const groups = [
  { title: 'Core Skills', chapters: chapters.slice(0, 3) },
  { title: 'Technical Practices', chapters: chapters.slice(3, 6) },
  { title: 'Application Development', chapters: chapters.slice(6, 10) },
  { title: 'Professional Development', chapters: chapters.slice(10) }
]
</script>

<script setup lang="ts">
defineProps<{
  id: string
  author: { name: string; role: string; image: string }
  excerpt: string
}>()
</script>

<template>
  <figure :id="id" class="scroll-mt-28 border-t border-paper/25 pt-6">
    <details class="group peer">
      <summary class="flex cursor-pointer list-none items-center gap-4 rounded-lg focus-visible:outline-offset-4 lg:gap-5 [&::-webkit-details-marker]:hidden">
        <NuxtImg :src="author.image" alt="" class="size-16 shrink-0 rounded-full object-cover lg:size-20"
          width="160" height="160" format="webp" loading="lazy" />
        <span class="flex-1">
          <strong class="block text-xl leading-tight tracking-tight lg:text-2xl">{{ author.name }}</strong>
          <span class="mt-1 block text-sm leading-5 text-paper/75">{{ author.role }}</span>
        </span>
        <span class="grid size-10 shrink-0 place-items-center rounded-full border border-paper/30 text-[#ffad70] transition-colors group-hover:border-[#ffad70] group-open:border-[#ffad70]">
          <span class="sr-only">Full review</span>
          <svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M4 12h16" />
            <path class="group-open:hidden" d="M12 4v16" />
          </svg>
        </span>
      </summary>
      <blockquote class="mt-5 text-lg leading-8 text-paper/95">
        <slot />
      </blockquote>
    </details>
    <blockquote class="mt-5 text-pretty font-serif text-2xl leading-snug tracking-tight peer-open:hidden lg:text-[1.7rem]">
      <span class="text-[#ffad70]">“</span>{{ excerpt }}<span class="text-[#ffad70]">”</span>
    </blockquote>
  </figure>
</template>

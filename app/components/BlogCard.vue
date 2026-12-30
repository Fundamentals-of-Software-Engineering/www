<script setup>
defineProps({ post: { type: Object, required: true } })
</script>

<template>
  <article class="flex flex-col border-t border-ink/15 py-7 lg:py-9">
    <p class="kicker">{{ post.category || 'From the authors' }}</p>
    <h3 class="mt-4 text-balance text-2xl font-bold tracking-tight sm:text-3xl">
      <NuxtLink :to="post.path" class="hover:text-tide">{{ post.title }} <span class="text-tide">→</span></NuxtLink>
    </h3>
    <p class="mt-3 max-w-prose flex-1 text-pretty leading-7 text-ink/80">{{ post.description }}</p>
    <BlogByline :post="post" class="mt-5" />
  </article>
</template>

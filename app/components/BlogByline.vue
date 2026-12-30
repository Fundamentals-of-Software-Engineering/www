<script setup>
import { getAuthorBySlug } from '~/data/authors'

const props = defineProps({ post: { type: Object, required: true } })
const author = computed(() => getAuthorBySlug(props.post.author))
const dates = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' })
</script>

<template>
  <div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
    <NuxtLink v-if="author" to="/authors" class="inline-flex items-center gap-2 font-bold hover:underline">
      <img :src="author.image" class="size-9 rounded-full object-cover" alt="" width="36" height="36" />
      {{ author.name }}
    </NuxtLink>
    <time class="opacity-80" :datetime="post.publishedAt">{{ dates.format(new Date(post.publishedAt)) }}</time>
  </div>
</template>

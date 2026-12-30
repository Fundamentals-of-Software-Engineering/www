<script setup lang="ts">
import { workshopDate, type Workshop } from '~/data/workshops'

defineProps<{ events: Workshop[]; upcoming?: boolean }>()
</script>

<template>
  <ul class="divide-y divide-ink/15 border-y border-ink/15">
    <li v-for="event in events" :key="event.slug">
      <article class="grid items-start gap-x-6 gap-y-3 py-7 md:grid-cols-[10rem_1fr] lg:grid-cols-[11rem_1fr_auto] lg:gap-x-10 lg:py-9">
        <div class="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm md:block md:pt-1">
          <time :datetime="event.date.toISOString()" class="font-bold text-tide md:text-base">{{ workshopDate(event.date) }}</time>
          <p class="text-ink/75 md:mt-1">{{ event.city }}</p>
          <p v-if="upcoming" class="text-ink/75 md:mt-1">{{ event.time }}</p>
        </div>
        <div>
          <h3 class="text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
            <NuxtLink :to="'/workshops/' + event.slug" class="group hover:text-tide">
              {{ event.event }}<span class="sr-only"> {{ event.date.getUTCFullYear() }}</span>
              <span aria-hidden="true" class="ml-2 inline-block text-tide motion-safe:transition-transform motion-safe:group-hover:translate-x-1">→</span>
            </NuxtLink>
          </h3>
          <p class="mt-2 text-sm font-bold text-tide">
            {{ event.format }}<span v-if="event.duration"> · {{ event.duration }}</span>
          </p>
          <p class="mt-2 max-w-2xl text-pretty leading-7 text-ink/80">{{ event.description }}</p>
          <p v-if="upcoming" class="mt-2 font-semibold">{{ event.venue }}</p>
        </div>
        <div class="flex flex-wrap items-center gap-3 md:col-start-2 lg:col-start-3 lg:self-center lg:justify-end">
          <NuxtLink v-if="upcoming" :to="'/workshops/' + event.slug" class="action-link action-primary">Event details →</NuxtLink>
          <template v-else>
            <NuxtLink v-if="event.format === 'Workshop'" :to="'/workshops/' + event.slug + '#labs'" class="resource-link">
              <svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M7 7l-5 5 5 5m10-10 5 5-5 5M14 4l-4 16"/>
              </svg>
              Labs<span class="sr-only"> for {{ event.event }} {{ event.date.getUTCFullYear() }}</span>
            </NuxtLink>
            <a v-if="event.slidesUrl" :href="event.slidesUrl" :download="event.slug + '-slides.pdf'" class="resource-link">
              <svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>
              </svg>
              Slides<span class="sr-only"> for {{ event.event }} {{ event.date.getUTCFullYear() }} (PDF)</span>
            </a>
          </template>
        </div>
      </article>
    </li>
  </ul>
</template>

<style scoped>
.resource-link {
  @apply inline-flex min-h-11 items-center gap-2 rounded-lg border border-tide/35 px-4 text-sm font-bold text-tide transition-colors hover:border-tide hover:bg-tide/10;
}
</style>

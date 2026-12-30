<script setup>
import { oreillyUrl } from '~/data/book'

const oreillyReviews = [
  {
    date: 'April 19, 2026',
    excerpt: 'Each topic is explained with a good balance between a high-level overview and deeper detail.'
  },
  {
    date: 'December 18, 2025',
    excerpt: '…a grounded look at the entire software development lifecycle…'
  }
]

const reviews = [
  {
    author: 'Simon Verhoeven',
    source: 'Itenium',
    url: 'https://itenium.be/blog/productivity/fundamentals-of-software-engineering-from-code-to-engineer/',
    excerpt: 'The book acts as a comprehensive map of the territory, ensuring they understand what they need to investigate next.'
  },
  {
    author: 'Ali Shakiba',
    source: 'Goodreads',
    url: 'https://www.goodreads.com/review/show/8202705632',
    excerpt: 'What truly sets it apart is its emphasis on the "evergreen" skills that are often missing from academic programmes.'
  },
  {
    author: 'Kenta Takeuchi',
    source: 'bmf-tech',
    url: 'https://bmf-tech.com/posts/fundamentals-of-software-engineering/',
    excerpt: 'It suits people about to start working in the field, and it also helps experienced engineers take stock of their own fundamentals.'
  }
]
</script>

<template>
  <section id="reader-reviews" class="scroll-mt-20 bg-ink/[.035] py-14" aria-labelledby="reviews-title">
    <div class="site-width">
      <h2 id="reviews-title" class="editorial text-3xl sm:text-4xl">Reader reviews</h2>
      <div class="mt-8 grid gap-8 md:grid-cols-2 lg:gap-14">
        <figure v-for="review in oreillyReviews" :key="review.date" class="flex flex-col border-t border-ink/20 pt-5">
          <StarRating class="text-tide" role="img" aria-label="5 out of 5 stars" />
          <blockquote class="mt-3 flex-1 text-lg leading-7">“{{ review.excerpt }}”</blockquote>
          <figcaption class="mt-4 flex flex-wrap gap-x-3 text-sm">
            <a :href="oreillyUrl" class="font-bold text-tide hover:underline" :aria-label="`View O’Reilly reader reviews, including ${review.date} (sign-in required)`">
              O’Reilly reader <span aria-hidden="true">↗</span>
            </a>
            <span class="text-ink/75">{{ review.date }}</span>
          </figcaption>
        </figure>
      </div>
      <div class="mt-8 grid gap-8 md:grid-cols-3 lg:gap-14">
        <figure v-for="review in reviews" :key="review.url" class="flex flex-col border-t border-ink/20 pt-5">
          <blockquote class="flex-1 leading-7">“{{ review.excerpt }}”</blockquote>
          <figcaption class="mt-4 text-sm">
            <strong>{{ review.author }}</strong>
            <a :href="review.url" class="ml-2 font-bold text-tide hover:underline" :aria-label="`Read ${review.author}’s review on ${review.source}`">
              {{ review.source }} <span aria-hidden="true">↗</span>
            </a>
          </figcaption>
        </figure>
      </div>
      <div class="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm font-bold text-tide">
        <a href="https://www.amazon.com/dp/109814323X#customerReviews" class="hover:underline">Reviews on Amazon ↗</a>
        <a :href="oreillyUrl" class="hover:underline">Book on O’Reilly ↗</a>
        <a class="hover:underline" href="mailto:hello@fundamentalsofswe.com">Share your review →</a>
      </div>
    </div>
  </section>
</template>

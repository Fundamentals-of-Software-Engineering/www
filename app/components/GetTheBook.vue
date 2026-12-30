<template>
  <section id="get-the-book" class="site-width grid scroll-mt-16 gap-10 py-16 md:grid-cols-2 lg:gap-20 lg:py-24">
    <div>
      <p class="kicker">O’Reilly Media</p>
      <h2 class="editorial mt-5 text-4xl lg:text-5xl">Inside the book</h2>
      <p class="mt-5 max-w-lg text-lg leading-8 text-ink/80">
        What do you look for when reviewing a pull request? How do you change code you didn’t write?
        Nate and Dan walk through the decisions you’ll face from your first commit to your first production release.
      </p>
      <BookLinks class="mt-7" />
      <NuxtLink to="/book" class="mt-5 inline-flex items-center gap-2 font-bold text-tide hover:underline">
        Explore all 15 chapters <span aria-hidden="true">→</span>
      </NuxtLink>
    </div>
    <TableOfContents />
  </section>
</template>

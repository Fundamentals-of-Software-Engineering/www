<template>
  <div class="bg-paper text-ink">
    <main id="main-content" tabindex="-1">
      <Hero />
      <Explore />
      <GetTheBook />
      <section id="testimonials" class="scroll-mt-20 bg-ink py-14 text-paper lg:py-20" aria-labelledby="reviewers-title">
        <div class="site-width">
          <h2 id="reviewers-title" class="editorial text-balance text-4xl lg:text-5xl">From the book’s reviewers<span class="text-[#ffad70]">.</span></h2>
          <div class="mt-10 grid items-start gap-x-12 gap-y-10 md:grid-cols-2 lg:gap-x-20 lg:gap-y-14">
            <Testimonial
              id="testimonial-from-neal-ford"
              excerpt="Shockingly, no book exists which provides a holistic overview of what software engineering really entails in the modern world...until now."
              :author="{
                name: 'Neal Ford',
                role: 'Distinguished engineer at Thoughtworks',
                image: '/images/avatars/neal_ford.jpg'
              }"
            >
              <p>
                "Shockingly, no book exists which provides a holistic overview of what software engineering really entails in
                the modern world...until now. Filling a void that in hindsight seems huge, this book provides an outstanding
                overview of the many facets of software engineering, told from a practitioner's standpoint. Like other books in
                the Foundations series, this one is an invaluable guide for both new engineers and experienced ones to backfill
                parts of the ecosystem they haven't touched (or didn't know about). Highly recommended."
              </p>
            </Testimonial>
            <Testimonial
              id="testimonial-from-venkat-subramaniam"
              excerpt="In this book, Dan and Nate teach quickly the essentials that years of formal education often fail to touch on."
              :author="{
                name: 'Dr. Venkat Subramaniam',
                role: 'Award-winning author and founder, Agile Developer, Inc.',
                image: '/images/avatars/venkatsubramaniam.jpg'
              }"
            >
              <p>
                "In this book, Dan and Nate teach quickly the essentials that years of formal education often fail to touch on.
                Their decades of experience shine through these pages, as they distil tactfully many dos and don'ts for
                professional developers."
              </p>
            </Testimonial>
            <Testimonial
              id="testimonial-from-christopher-judd"
              excerpt="There has never been a more important time for a book like this."
              :author="{ name: 'Christopher M. Judd', role: 'President of Judd Solutions', image: '/images/avatars/chris-judd.jpg' }"
            >
              <p>
                "There has never been a more important time for a book like this. As early talent navigates the disruption of AI in the job market and the strain remote work places on traditional apprenticeships, this book offers the wisdom and guidance needed to grow, adapt, and succeed."
              </p>
            </Testimonial>
            <Testimonial
              id="testimonial-from-raju-gandhi"
              excerpt="Fear not, because Nate and Dan have crafted the map that you've been looking for."
              :author="{
                name: 'Raju Gandhi',
                role: 'Software craftsman, technophile, and teacher; author of Head First Software Architecture, Head First Git, and JavaScript Next',
                image: '/images/avatars/raju_gandhi.jpeg'
              }"
            >
              <p class="mb-4">
                "Every professional faces the uncertainty of "unknown unknowns". How does one even prepare when they don't know what to expect? How does one traverse unfamiliar terrain without having so much as a map?
              </p>
              <p class="mb-4">
                The journey towards software engineering, the deliberate act of moving away from being a "programmer" to an "engineer" has for a long time, presented a similar conundrum. You are challenged with a tsunami of buzzwords, left navigating the choppy waters of an ever-changing landscape, and are confronted with the rising tide of AI's influence in the workplace. It can be a daunting and overwhelming journey, both for newcomers and seasoned veterans alike.
              </p>
              <p>
                Fear not, because Nate and Dan have crafted the map that you've been looking for. This book lays out the fundamentals needed to transform your mindset into that of an engineer. This book isn't about technologies—it's about the skills that will equip you to not just survive, but thrive in today's tempestuous enterprise."
              </p>
            </Testimonial>
          </div>
        </div>
      </section>
      <Testimonials />
    </main>
    <Footer />
  </div>
</template>

<script setup>
const siteUrl = 'https://fundamentalsofswe.com'
const title = 'Fundamentals of Software Engineering | Book, Podcast & Speaking'
const description = 'Explore Nate Schutta and Dan Vega’s O’Reilly book, listen to the FOSE podcast, and try hands-on software engineering labs.'

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogImageAlt: title, twitterImageAlt: title,
  ogType: 'website',
  twitterTitle: 'Fundamentals of Software Engineering',
  twitterDescription: description
})

useHead({
  link: [
    { rel: 'canonical', href: siteUrl },
    { rel: 'preload', as: 'image', href: '/images/fose_cover_final.jpg', fetchpriority: 'high' }
  ]
})
useBookSchema()
</script>

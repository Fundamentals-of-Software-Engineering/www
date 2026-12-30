<script setup>
import { oreillyUrl } from '~/data/book'

const keyIdeas = [
  'The fundamentals didn\'t change. The ratio did. Writing code is now cheap. Owning code is still expensive.',
  'We have leveraged new abstractions before, from punch cards to high-level languages. Every one of them gave us more software, not less.',
  'Writing code was always the smallest part of the job. The role expanded. It did not disappear.',
  'When writing code gets cheap, the bottleneck moves to deciding, specifying, reviewing, and running.',
  'Scope, stakes, and scale decide how much scrutiny code needs. Same tools, different stakes.',
  'You can\'t review what you can\'t read. The skill AI erodes first is debugging.',
  'The reps rule: write it once yourself, then hand it off. Know one level of abstraction below the one you use.',
  'Done means it has a test, the tests pass, you saw it work, and you said what you checked and what you didn\'t.',
  'You are responsible for your career. No one can do it for you, and you can\'t stop learning.'
]
</script>

<template>
  <WorkshopPage slug="porto-tech-hub-2026" v-slot="{ workshop }">
    <!-- Abstract -->
    <section id="overview">
      <div class="max-w-3xl">
        <h2 class="editorial text-3xl sm:text-4xl">
          About the keynote
        </h2>
        <div class="prose prose-slate mt-6 text-base leading-7 text-slate-700">
          <p>Do the fundamentals still matter? We have the tools now. They plan. They write. They test. They ship. So do we still need to understand the code? Do we even need to read it?</p>
          <p>We have been here before. Punch cards gave way to assembly, then to high-level languages, then to frameworks and the cloud. Every new abstraction made building software easier, and every one of them gave us more software, not less. The house is still a house. The carpenter is still a carpenter.</p>
          <p>Writing code was never the whole job. It was always the smallest part. Requirements, design, testing, review, deployment, security, and communication were always there too. When writing code gets cheap, the bottleneck moves to deciding what to build, specifying it, reviewing it, and running it.</p>
          <p>That is where the fundamentals come back in. You can't review what you can't read. The skill AI erodes first is debugging. So you still need to learn this. Write it once yourself, then hand it off. Know one level of abstraction below the one you use. Let tests, not diagrams or specs, be the gate.</p>
          <p>Writing code is now cheap. Owning code is still expensive. Owning code is the craft, and the craft isn't going away.</p>
        </div>
      </div>
    </section>

    <!-- Key ideas -->
    <section id="takeaways">
      <div class="max-w-3xl">
        <h2 class="editorial text-3xl sm:text-4xl">
          Key ideas
        </h2>
        <ul class="mt-8 space-y-4">
          <li v-for="idea in keyIdeas" :key="idea" class="flex gap-4">
            <div class="flex-shrink-0">
              <svg class="h-6 w-6 text-tide" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p class="text-base leading-7 text-slate-700">{{ idea }}</p>
          </li>
        </ul>
      </div>
    </section>

    <!-- Resources -->
    <section id="resources">
      <div class="max-w-3xl">
        <h2 class="editorial text-3xl sm:text-4xl">
          Resources
        </h2>
        <p class="mt-4 text-base leading-7 text-slate-700">
          The slides from the keynote, plus a few places to keep going:
        </p>

        <div class="mt-8 space-y-4">
          <a
            :href="workshop.slidesUrl"
            class="flex items-center gap-4 rounded-xl border border-ink/15 bg-white p-6 transition-all duration-200 hover:border-tide hover:shadow-md"
          >
            <div class="flex-shrink-0">
              <svg class="h-8 w-8 text-tide" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
            </div>
            <div class="flex-1">
              <h3 class="text-base font-semibold text-slate-900">Keynote Slides (PDF)</h3>
              <p class="mt-1 text-sm text-slate-600">189 slides, 28 MB</p>
            </div>
            <svg class="h-5 w-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </a>

          <a
            :href="oreillyUrl"
            class="flex items-center gap-4 rounded-xl border border-ink/15 bg-white p-6 transition-all duration-200 hover:border-tide hover:shadow-md"
          >
            <div class="flex-shrink-0">
              <svg class="h-8 w-8 text-tide" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <div class="flex-1">
              <h3 class="text-base font-semibold text-slate-900">Fundamentals of Software Engineering Book</h3>
            </div>
            <svg class="h-5 w-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </a>

          <a
            href="https://github.com/Fundamentals-of-Software-Engineering"
            class="flex items-center gap-4 rounded-xl border border-ink/15 bg-white p-6 transition-all duration-200 hover:border-tide hover:shadow-md"
          >
            <div class="flex-shrink-0">
              <svg class="h-8 w-8 text-tide" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div class="flex-1">
              <h3 class="text-base font-semibold text-slate-900">Fundamentals of Software Engineering GitHub Organization</h3>
            </div>
            <svg class="h-5 w-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </a>

          <a
            :href="workshop.eventUrl"
            class="flex items-center gap-4 rounded-xl border border-ink/15 bg-white p-6 transition-all duration-200 hover:border-tide hover:shadow-md"
          >
            <div class="flex-shrink-0">
              <svg class="h-8 w-8 text-tide" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div class="flex-1">
              <h3 class="text-base font-semibold text-slate-900">Porto Tech Hub Conference 2026</h3>
            </div>
            <svg class="h-5 w-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  </WorkshopPage>
</template>

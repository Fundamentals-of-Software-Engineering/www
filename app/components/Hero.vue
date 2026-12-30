<template>
  <section id="introduction" class="overflow-hidden bg-paper">
    <div class="site-width grid items-center gap-y-7 py-12 md:grid-cols-[53%_47%] md:py-16 lg:py-20">
      <div class="intro-sequence relative z-10">
        <p class="kicker">From coder to engineer</p>
        <h1 class="editorial mt-5">
          Fundamentals<br />
          <em class="mr-[.08em] font-normal text-tide">of</em> Software<br />
          Engineering<span class="text-tangerine">.</span>
        </h1>
        <p class="mt-6 max-w-[29rem] text-pretty text-lg leading-relaxed text-ink/80 lg:text-xl">
          Learn to read unfamiliar code, test your changes, and design software your team can maintain.
        </p>
        <NuxtLink to="/authors" id="author" class="mt-5 inline-flex scroll-mt-24 items-center gap-3 font-semibold hover:text-tide">
          <span class="flex -space-x-2">
            <NuxtImg v-for="author in authors" :key="author.slug" :src="author.image" alt="" width="80" height="80" format="webp" class="size-10 rounded-full border-2 border-paper object-cover" />
          </span>
          Nate Schutta <span class="-mx-1.5 font-normal italic text-tide">&amp;</span> Dan Vega
        </NuxtLink>
        <div class="mt-7 flex flex-wrap gap-3 max-sm:gap-2">
          <a href="#get-the-book" class="action-link action-primary">
            <svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true">
              <path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14" />
            </svg>
            Get the book
          </a>
          <NuxtLink to="/podcast" class="action-link" aria-label="Listen to the podcast">
            <svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true">
              <path d="M3 15v-3a9 9 0 0 1 18 0v3M3 15a2 2 0 0 1 2-2h2v8H5a2 2 0 0 1-2-2zm18 0a2 2 0 0 0-2-2h-2v8h2a2 2 0 0 0 2-2z" />
            </svg>
            <span>Listen<span class="max-sm:hidden"> to the podcast</span></span>
          </NuxtLink>
        </div>
      </div>
      <div class="drawing relative mx-auto grid w-full max-w-lg place-items-center">
        <svg class="absolute w-[125%] max-w-none" viewBox="0 0 600 560" fill="none" aria-hidden="true">
          <circle cx="300" cy="280" r="222" fill="#cde5df" />
          <g stroke="#14706b" stroke-opacity=".46" stroke-width=".8">
            <circle cx="300" cy="280" r="245" stroke-dasharray="4 6"/>
            <path d="M45 70H555M45 490H555M68 46V514M532 46V514" stroke-dasharray="4 5"/>
          </g>
          <path stroke="#076963" stroke-width="2" d="M60 70h16m-8-8v16M524 70h16m-8-8v16M60 490h16m-8-8v16M524 490h16m-8-8v16"/>
        </svg>
        <a href="#get-the-book" class="intro-feature cover relative block w-[65%]" aria-label="Get Fundamentals of Software Engineering">
          <img src="/images/fose_cover_final.jpg" alt="Fundamentals of Software Engineering by Nathaniel Schutta and Dan Vega, published by O’Reilly" width="458" height="600" fetchpriority="high" />
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
import { authors } from '~/data/authors'
</script>

<style scoped>
h1 {
  font-size: min(11.9vw, 5.35rem);
  line-height: 1.02;
}

.drawing {
  aspect-ratio: 1;
}

.drawing::before {
  content: '';
  position: absolute;
  inset: -28%;
  background-image: linear-gradient(#07696319 1px, transparent 1px), linear-gradient(90deg, #07696319 1px, transparent 1px);
  background-size: 32px 32px;
  mask-image: radial-gradient(ellipse, black 20%, transparent 70%);
}

.cover {
  transform: rotate(7deg) skewY(-1deg);
  box-shadow: -2px 2px 3px #102e3740, -8px 12px 10px #102e3730, -16px 28px 36px #102e373b;
}

.cover::before {
  content: '';
  position: absolute;
  inset: 0 auto 0 -4%;
  width: 4.2%;
  transform-origin: right;
  transform: skewY(-37deg);
  background: linear-gradient(90deg, #8e9998, #b9bfbd 70%, #e8e8e8);
  border-radius: 3px 0 0 3px;
}

.cover::after {
  content: '';
  position: absolute;
  inset: 100% 0 -2.35%;
  transform-origin: top;
  transform: skewX(-53deg);
  background: repeating-linear-gradient(#dad7cc 0 1px, #f6f4e9 1px 2px);
  border-bottom: 1px solid #c2c2c2;
}

@media screen and (prefers-reduced-motion: no-preference) {
  .drawing > svg {
    animation: frame-in 720ms var(--entrance-ease) 60ms backwards;
  }

  .cover {
    transition: rotate 350ms var(--entrance-ease), translate 350ms var(--entrance-ease);
  }

  @keyframes frame-in {
    from { scale: .85; opacity: .25; }
  }

  @media (hover: hover) {
    .cover:hover {
      rotate: -3deg;
      translate: 0 -5px;
    }
  }
}

@media (min-width: 768px) {
  h1 { font-size: min(6.25vw, 5.35rem); }
}
@media (max-width: 1023px) {
  .action-link { padding-inline: .75rem; font-size: .875rem; gap: .45rem; }
}
@media (max-width: 639px) {
  .action-link { flex: auto; }
}
</style>

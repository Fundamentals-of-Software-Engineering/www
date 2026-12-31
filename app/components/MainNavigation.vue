<template>
  <a href="#main-content" class="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-lg focus:bg-paper focus:p-3 focus:text-ink">Skip to content</a>
  <header class="sticky top-0 z-50 border-b border-ink/15 bg-paper text-ink" @keydown.esc="closeMenu">
    <div class="site-width flex h-16 items-center justify-between lg:h-20">
      <NuxtLink to="/" aria-label="Fundamentals of Software Engineering home" class="mr-auto shrink-0" @click="open = false">
        <picture>
          <!-- The collapsed menu frees up room for the full name on smaller screens. -->
          <source media="(440px <= width < 768px), (min-width: 1024px)" srcset="/images/fose-logo-full.svg?v=3" width="319" height="54" />
          <img src="/images/fose-logo.svg?v=3" alt="Fundamentals of Software Engineering" width="184" height="54" class="h-9 w-auto lg:h-11" />
        </picture>
      </NuxtLink>
      <ThemeSwitch class="md:order-last md:ml-5 lg:ml-8" />
      <button
        ref="toggle"
        type="button"
        class="flex size-11 items-center justify-center md:hidden"
        aria-controls="main-nav"
        :aria-expanded="open"
        :aria-label="open ? 'Close navigation' : 'Open navigation'"
        @click="open = !open"
      >
        <svg viewBox="0 0 24 24" class="size-6" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path :d="open ? 'M4 4l16 16M4 20 20 4' : 'M1 5h22M1 12h22M1 19h22'" />
        </svg>
      </button>
      <nav
        id="main-nav"
        aria-label="Main"
        class="items-center md:contents max-md:absolute max-md:inset-x-0 max-md:top-full max-md:max-h-[calc(100dvh-100%)] max-md:overflow-y-auto max-md:border-y max-md:border-ink/15 max-md:bg-paper max-md:px-6 max-md:py-4 max-md:shadow-lg"
        :class="{ hidden: !open }"
      >
        <div class="flex flex-col font-bold md:flex-row md:gap-4 md:max-[840px]:text-sm lg:gap-5 xl:gap-8">
          <NuxtLink
            v-for="item in navigation"
            :key="item.href"
            :to="item.href"
            class="py-2 transition-colors hover:text-tide"
            :class="{ 'text-tide underline decoration-2 underline-offset-8': isActive(item.href) }"
            @click="open = false"
          >
            {{ item.name }}
          </NuxtLink>
        </div>
      </nav>
    </div>
  </header>
</template>

<script setup>
import ThemeSwitch from './ThemeSwitch.vue'

const route = useRoute()
const open = ref(false)
const toggle = ref(null)
function closeMenu() {
  if (!open.value) return
  open.value = false
  toggle.value.focus()
}

function isActive(href) {
  if (href === '/') return route.path === '/'
  if (href === '/speaking' && route.path.startsWith('/workshops')) return true
  return route.path === href || route.path.startsWith(href + '/')
}

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'Book', href: '/book' },
  { name: 'Podcast', href: '/podcast' },
  { name: 'Speaking', href: '/speaking' },
  { name: 'Resources', href: '/resources' },
  { name: 'Blog', href: '/blog' },
  { name: 'Authors', href: '/authors' }
]
</script>

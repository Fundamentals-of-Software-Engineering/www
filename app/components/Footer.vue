<script setup>
const sections = [
  { title: 'Explore', links: [
    ['The book', '/book'], ['Podcast', '/podcast'], ['Speaking', '/speaking'],
    ['Workshops', '/workshops'], ['Resources', '/resources']
  ] },
  { title: 'Listen', links: [
    ['Apple Podcasts', 'https://podcasts.apple.com/podcast/fundamentals-of-software-engineering/id1860072717'],
    ['Spotify', 'https://open.spotify.com/show/3XJSOx797dOhJd0a97IZ7L'],
    ['YouTube', 'https://www.youtube.com/@FundamentalsofSWE/videos'],
    ['Pocket Casts', 'https://pca.st/itunes/1860072717'],
    ['Podcast RSS', 'https://feeds.transistor.fm/fundamentals-of-software-engineering']
  ] },
  { title: 'Connect', links: [
    ['Meet the authors', '/authors'], ['Invite us to speak', '/speaking#invite'],
    ['Blog', '/blog'], ['Blog RSS', '/blog/rss.xml'], ['Contact us', 'mailto:hello@fundamentalsofswe.com']
  ] }
]
</script>

<template>
  <footer class="bg-ink text-paper">
    <div class="site-width border-t border-paper/20">
      <div class="grid grid-cols-2 gap-x-5 gap-y-9 py-12 sm:grid-cols-3 lg:grid-cols-[2fr_1fr_1fr_1fr] lg:gap-10 lg:py-16">
        <div class="col-span-full lg:col-span-1">
          <NuxtLink to="/" aria-label="Fundamentals of Software Engineering home" class="inline-block">
            <img src="/images/fose-logo-full.svg?v=3" width="319" height="54" alt="Fundamentals of Software Engineering"
              class="w-64 max-w-full [color-scheme:dark]" />
          </NuxtLink>
          <p class="mt-4 max-w-xs leading-6 text-paper/80">A book, a podcast, and hands-on workshops by Nate Schutta and Dan Vega.</p>
          <SocialLinks />
        </div>
        <nav v-for="group in sections" :key="group.title" :aria-label="'Footer ' + group.title">
          <p class="mb-4 font-mono text-xs font-bold uppercase tracking-[.14em] text-[#ffb887]">{{ group.title }}</p>
          <ul class="space-y-2">
            <li v-for="[label, href] in group.links" :key="href">
              <NuxtLink :to="href" :external="href.endsWith('.xml')" class="inline-block py-0.5 font-semibold text-paper/90 hover:text-[#8fd9ca] hover:underline">{{ label }}</NuxtLink>
            </li>
          </ul>
        </nav>
      </div>
      <div class="flex flex-wrap items-center justify-between gap-4 border-t border-paper/20 py-6 text-sm text-paper/80">
        <p>© {{ new Date().getFullYear() }} Fundamentals of Software Engineering</p>
        <div class="flex flex-wrap items-center gap-x-6 gap-y-2">
          <a href="https://pressworks.dev/templates/open-pages" class="py-0.5 hover:text-[#8fd9ca]">
            <span class="font-semibold underline underline-offset-4">Open Pages</span> by Pressworks
          </a>
          <a href="#top" class="font-bold hover:text-paper">Back to top ↑</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { getAuthorBySlug } from '~/data/authors'

const path = useRoute().path.replace(/\/$/, '')
const [{ data }, { data: posts }] = await Promise.all([
  useAsyncData(path, () => queryCollection('blog').where('published', '=', true).path(path).first()),
  useBlogPosts()
])
const post = data.value
if (!post) throw createError({ statusCode: 404, statusMessage: 'Blog post not found' })
const more = posts.value?.filter(p => p.path !== path).slice(0, 2)
const url = 'https://fundamentalsofswe.com' + path

useSeoMeta({
  title: post.title + ' | FOSE Blog', description: post.description, ogTitle: post.title,
  ogDescription: post.description, ogImageAlt: post.title, twitterImageAlt: post.title, ogType: 'article',
  articlePublishedTime: post.publishedAt, articleAuthor: getAuthorBySlug(post.author)?.name
})
useHead({ link: [{ rel: 'canonical', href: url }] })
</script>

<template>
  <div class="bg-paper text-ink">
    <main id="main-content" tabindex="-1">
      <article>
        <header class="ink-grid bg-ink text-paper">
          <div class="intro-sequence site-width max-w-[46rem] py-10 lg:py-16">
            <NuxtLink to="/blog" class="font-bold text-[#ffb887] hover:underline">← All posts</NuxtLink>
            <h1 class="editorial mt-7 text-balance text-[min(11vw,4rem)]">{{ post.title }}</h1>
            <p class="mt-5 text-pretty text-lg leading-8 text-paper/85 sm:text-xl">{{ post.description }}</p>
            <BlogByline :post="post" class="mt-7" />
          </div>
        </header>
        <div class="site-width max-w-[46rem] py-10 sm:py-14">
          <ContentRenderer :value="post" class="prose prose-lg max-w-none break-words text-ink prose-headings:scroll-mt-28 prose-headings:text-balance prose-headings:font-serif prose-headings:tracking-tight prose-headings:text-ink prose-a:text-tide prose-a:underline-offset-4 hover:prose-a:text-ink prose-strong:text-ink prose-pre:bg-ink prose-blockquote:border-tide prose-img:rounded-xl" />
        </div>
      </article>
      <section v-if="more?.length" class="border-t border-ink/15 bg-tide/[.045] py-12">
        <div class="site-width">
          <h2 class="editorial mb-7 text-4xl">Keep reading<span class="text-tide">.</span></h2>
          <div class="grid gap-x-14 md:grid-cols-2">
            <BlogCard v-for="item in more" :key="item.path" :post="item" />
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </div>
</template>

<style scoped>
.prose :deep(:is(h2, h3, h4) a) {
  color: inherit;
  font-weight: inherit;
  text-decoration: none;
}
.prose :deep(:is(h2, h3, h4) a:hover) {
  text-decoration: underline;
}
</style>

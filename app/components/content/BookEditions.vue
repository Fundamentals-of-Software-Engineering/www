<script setup lang="ts">
const editions = [
  {
    language: 'Korean', lang: 'ko', title: '다시, 소프트웨어 엔지니어',
    publisher: '책만', translator: '박성철', isbn: '9791124309070',
    image: '/images/editions/ko.jpg', width: 929, height: 1200,
    href: 'https://www.yes24.com/product/goods/189674360', link: 'View on YES24'
  },
  {
    language: 'Brazilian Portuguese', lang: 'pt-BR', title: 'Fundamentos da Engenharia de Software',
    publisher: 'Novatec Editora', translator: 'Cláudio José Adas', isbn: '9788575229828',
    image: '/images/editions/pt-br.jpg', width: 292, height: 404,
    href: 'https://novatec.com.br/livros/fundamentos-engenharia-de-software', link: 'View at Novatec'
  }
]
</script>

<template>
  <div id="editions" class="not-prose my-10 grid scroll-mt-28 gap-9 sm:grid-cols-2 sm:gap-6">
    <section v-for="edition in editions" :key="edition.lang" class="flex flex-col">
      <a :href="edition.href" class="group grid place-items-center rounded-xl border border-ink/15 bg-tide/[.07] py-7">
        <img :src="edition.image" :width="edition.width" :height="edition.height"
          :alt="edition.language + ' cover of ' + edition.title"
          class="h-72 w-auto max-w-[88%] object-contain shadow-lg motion-safe:transition-transform motion-safe:group-hover:-translate-y-1" />
      </a>
      <p class="kicker mb-3 mt-6">{{ edition.language }}</p>
      <h2 class="mb-4 text-balance text-2xl font-bold leading-tight text-ink" :lang="edition.lang">{{ edition.title }}</h2>
      <div class="mt-auto text-base leading-7 text-ink/85">
        <p>Translated by <span :lang="edition.lang">{{ edition.translator }}</span></p>
        <p><span :lang="edition.lang">{{ edition.publisher }}</span> · 2026</p>
        <p>Print ISBN {{ edition.isbn }}</p>
        <a :href="edition.href" class="mt-4 inline-block font-bold text-tide hover:underline">{{ edition.link }} ↗</a>
      </div>
    </section>
  </div>
</template>

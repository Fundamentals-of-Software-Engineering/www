import { amazonUrl, oreillyUrl } from '~/data/book'

export default defineNuxtPlugin(() => {
  if (!useRuntimeConfig().public.countEvents) return
  document.addEventListener('click', event => {
    const link = event.target instanceof Element && event.target.closest('a')
    if (!link) return
    if (link.href === amazonUrl) countEvent('book-amazon')
    else if (link.href === oreillyUrl && !link.closest('#reader-reviews')) countEvent('book-oreilly')
    else if (link.pathname.endsWith('.pdf')) countEvent('slides-download')
    else if (link.pathname.startsWith('/workshops/') && link.hash === '#labs') countEvent('labs-open')
    else if (link.hasAttribute('data-resource')) countEvent('resource-open')
  })
})

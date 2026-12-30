<script setup>
import { amazonUrl, oreillyUrl } from '~/data/book'
</script>

<template>
  <div class="flex flex-wrap gap-3">
    <a :href="oreillyUrl" class="action-link action-primary">
      Read on O’Reilly <span aria-hidden="true">↗</span>
    </a>
    <a :href="amazonUrl" class="action-link">
      Buy on Amazon <span aria-hidden="true">↗</span>
    </a>
  </div>
</template>

<style scoped>
@media (max-width: 900px) {
  .action-link {
    flex: 1 0 auto;
    gap: .375rem;
    padding-inline: .75rem;
    font-size: .875rem;
  }
}
</style>

<script setup lang="ts">
const approved = ref<boolean | null>(null)
</script>

<template>
  <section aria-labelledby="exercise-question" class="intro-feature overflow-hidden rounded-2xl border border-paper/25 bg-[#163e46]">
    <div class="flex items-center justify-between border-b border-paper/15 px-4 py-3 sm:px-6">
      <p class="kicker text-[#ffb887]">Code review</p>
      <span class="font-mono text-xs text-paper/75">Shipping.java</span>
    </div>
    <div class="p-4 sm:p-6">
      <h2 id="exercise-question" class="text-balance text-xl font-bold leading-snug tracking-tight sm:text-2xl">
        Orders of $50 or more ship free. Would you approve this change?
      </h2>
      <pre class="my-5 overflow-x-auto rounded-lg bg-[#09232b] px-3 py-4 text-[clamp(.7rem,3.3vw,1rem)] leading-7 sm:px-5"><code><span class="text-[#ffb887]">boolean</span> freeShipping(<span class="text-[#ffb887]">int</span> cents) {
  <span class="text-[#ffb887]">return</span> cents &gt; <span class="text-[#8fd9ca]">5000</span>;
}</code></pre>
      <div class="flex flex-wrap gap-3" role="group" aria-labelledby="exercise-question">
        <button v-for="choice in [true, false]" :key="String(choice)" type="button"
          :aria-pressed="approved === choice" @click="approved = choice"
          class="min-h-11 rounded-full border border-paper/40 px-3 text-sm font-bold hover:border-paper aria-pressed:border-[#ffad70] aria-pressed:bg-[#ffad70] aria-pressed:text-ink sm:px-5">
          {{ choice ? 'Approve' : 'Request changes' }}
        </button>
      </div>
      <div aria-live="polite">
        <p v-if="approved !== null" class="mt-5 leading-7">
          <strong class="text-[#8fd9ca]">{{ approved ? 'Check the boundary.' : 'Good catch.' }}</strong>
          A $50 order still pays for shipping. Use <code>cents &gt;= 5000</code> and test $49.99, $50, and $50.01.
        </p>
      </div>
    </div>
  </section>
</template>

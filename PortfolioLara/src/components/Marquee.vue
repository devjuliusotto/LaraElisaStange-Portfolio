<script setup lang="ts">
defineProps<{
  items?: string[]
  speed?: number
  dark?: boolean
}>()
</script>

<template>
  <div class="marquee-root" :class="{ 'is-dark': dark }">
    <div class="marquee-track">
      <span v-for="(item, i) in (items ?? defaultItems)" :key="`a-${i}`" class="marquee-item">
        {{ item }}<span class="marquee-dot">·</span>
      </span>
      <!-- Duplicate for seamless loop -->
      <span v-for="(item, i) in (items ?? defaultItems)" :key="`b-${i}`" class="marquee-item" aria-hidden="true">
        {{ item }}<span class="marquee-dot">·</span>
      </span>
    </div>
  </div>
</template>

<script lang="ts">
const defaultItems = [
  'Receitas Autorais',
  'Fichas Técnicas',
  'Pesquisa Culinária',
  'Hospitalidade',
  'Desenvolvimento de Cardápios',
  'Gastronomia com Propósito',
  'Criação Sensorial',
  'Mestrado em Hotelaria',
]
</script>

<style scoped>
.marquee-root {
  overflow: hidden;
  background: var(--c-brown);
  padding-block: 0.9rem;
  border-top: 1px solid rgba(230, 213, 195, 0.12);
  border-bottom: 1px solid rgba(230, 213, 195, 0.12);
}
.marquee-root.is-dark {
  background: var(--c-dark-green);
}

.marquee-track {
  display: flex;
  width: max-content;
  animation: marquee-scroll 32s linear infinite;
}
.marquee-track:hover { animation-play-state: paused; }

.marquee-item {
  font-family: var(--f-label);
  font-size: 0.68rem;
  font-weight: 400;
  text-transform: uppercase;
  letter-spacing: 0.2em;
  color: var(--c-beige);
  white-space: nowrap;
  padding-inline: 0.6rem;
  display: flex;
  align-items: center;
  gap: 1rem;
}
.marquee-root.is-dark .marquee-item { color: var(--c-sage-light); }

.marquee-dot {
  color: var(--c-terracotta);
  margin-left: 1rem;
  font-size: 0.9rem;
}
.marquee-root.is-dark .marquee-dot { color: var(--c-olive-vivid); }

@keyframes marquee-scroll {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}
</style>

<script setup lang="ts">
import { ref, computed } from 'vue'
import FadeIn from '../components/FadeIn.vue'
import { downloads, downloadCategories } from '../data/downloads'

const activeCategory = ref('Todos')

const filtered = computed(() =>
  activeCategory.value === 'Todos'
    ? downloads
    : downloads.filter(d => d.category === activeCategory.value)
)
</script>

<template>
  <div class="downloads-page">
    <section class="downloads-hero section-pad">
      <div class="container section-intro">
        <FadeIn>
          <div>
            <span class="section-kicker">Biblioteca</span>
            <h1 class="t-h1">Materiais técnicos para baixar e consultar.</h1>
          </div>
        </FadeIn>
        <FadeIn :delay="120">
          <p class="t-body section-lead">
            Fichas técnicas, receitas em PDF, manuais e documentos de pesquisa organizados
            como um acervo profissional, não como uma lista pesada.
          </p>
        </FadeIn>
      </div>
    </section>

    <section class="section-pad downloads-content">
      <div class="container downloads-layout">
        <aside class="download-filters">
          <FadeIn>
            <span class="t-label filters-title">Categorias</span>
            <button
              v-for="cat in downloadCategories"
              :key="cat"
              class="filter-btn"
              :class="{ 'is-active': activeCategory === cat }"
              @click="activeCategory = cat"
            >
              {{ cat }}
            </button>
          </FadeIn>
        </aside>

        <div class="download-list">
          <FadeIn v-for="(item, i) in filtered" :key="item.id" :delay="i * 60">
            <article class="download-card">
              <div>
                <div class="download-meta">
                  <span class="t-label">{{ item.category }}</span>
                  <span class="t-label">{{ item.format }}</span>
                </div>
                <h2>{{ item.title }}</h2>
                <p>{{ item.description }}</p>
              </div>
              <a :href="item.file" class="btn btn-download" download>Baixar</a>
            </article>
          </FadeIn>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.downloads-page {
  background: var(--c-off-white);
}

.downloads-hero {
  background: var(--c-brown);
}

.downloads-hero .section-kicker {
  color: var(--c-beige);
}

.downloads-hero h1 {
  color: var(--c-off-white);
}

.downloads-hero .section-lead {
  color: rgba(230, 213, 195, 0.75);
}

.downloads-content {
  background: var(--c-off-white);
}

.downloads-layout {
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr);
  gap: clamp(2rem, 5vw, 5rem);
  align-items: start;
}

.download-filters {
  position: sticky;
  top: calc(var(--header-h) + 2rem);
}

.filters-title {
  display: block;
  color: var(--c-olive-brown);
  margin-bottom: 1rem;
}

.filter-btn {
  width: 100%;
  text-align: left;
  color: var(--c-olive-brown);
  padding: 0.65rem 0;
  border-bottom: var(--border-subtle);
  font-size: 0.92rem;
  transition: color 0.25s var(--ease-p);
}

.filter-btn:hover,
.filter-btn.is-active {
  color: var(--c-terracotta);
}

.download-list {
  border-top: var(--border-light);
}

.download-card {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 2rem;
  align-items: center;
  padding-block: 1.65rem;
  border-bottom: var(--border-subtle);
}

.download-meta {
  display: flex;
  gap: 1rem;
  color: var(--c-olive-brown);
  margin-bottom: 0.55rem;
}

.download-meta span:first-child {
  color: var(--c-terracotta);
}

.download-card h2 {
  font-family: var(--f-heading);
  font-size: clamp(1.25rem, 2vw, 1.7rem);
  font-weight: 400;
  color: var(--c-brown);
  margin-bottom: 0.4rem;
}

.download-card p {
  color: var(--c-olive-brown);
  font-size: 0.92rem;
  line-height: 1.65;
}

@media (max-width: 760px) {
  .downloads-layout {
    grid-template-columns: 1fr;
  }

  .download-filters {
    position: static;
  }

  .download-card {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
}
</style>

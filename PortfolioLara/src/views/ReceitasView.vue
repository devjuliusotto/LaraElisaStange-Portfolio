<script setup lang="ts">
import { ref, computed } from 'vue'
import FadeIn from '../components/FadeIn.vue'
import { recipes } from '../data/recipes'

const allTags = ['Todas', ...new Set(recipes.flatMap(r => r.tags))]
const activeTag = ref('Todas')

const filtered = computed(() =>
  activeTag.value === 'Todas'
    ? recipes
    : recipes.filter(r => r.tags.includes(activeTag.value))
)
</script>

<template>
  <div class="recipes-page">
    <section class="recipes-hero section-pad">
      <div class="container section-intro">
        <FadeIn>
          <div>
            <span class="section-kicker">Receitas e criações</span>
            <h1 class="t-h1">Um acervo visual de preparações autorais.</h1>
          </div>
        </FadeIn>
        <FadeIn :delay="120">
          <p class="t-body section-lead">
            Receitas com foco em técnica, sazonalidade, documentação e apresentação.
            Uma galeria para perceber estilo antes de entrar nos detalhes.
          </p>
        </FadeIn>
      </div>
    </section>

    <section class="filter-section">
      <div class="container filter-bar">
        <button
          v-for="tag in allTags"
          :key="tag"
          class="filter-btn t-label"
          :class="{ 'is-active': activeTag === tag }"
          @click="activeTag = tag"
        >
          {{ tag }}
        </button>
      </div>
    </section>

    <section class="section-pad recipes-content">
      <div class="container">
        <div class="recipes-grid">
          <FadeIn v-for="(recipe, i) in filtered" :key="recipe.id" :delay="(i % 3) * 80">
            <article class="recipe-card" :class="{ 'is-featured': i === 0 }">
              <div class="recipe-img img-wrap">
                <img :src="recipe.image" :alt="recipe.name" class="img-cover" />
              </div>
              <div class="recipe-body">
                <span class="t-label">{{ recipe.tags[0] }}</span>
                <h2>{{ recipe.name }}</h2>
                <p>{{ recipe.concept }}</p>
                <a v-if="recipe.downloadUrl" :href="recipe.downloadUrl" class="btn btn-text" download>
                  PDF da receita
                </a>
              </div>
            </article>
          </FadeIn>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.recipes-page {
  background: var(--c-white-soft);
}

.recipes-hero,
.filter-section {
  background: var(--c-sage-light);
}

.filter-section {
  border-block: 1px solid rgba(79, 81, 48, 0.12);
}

.filter-bar {
  display: flex;
  gap: 0.75rem;
  overflow-x: auto;
  padding-block: 1rem;
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.filter-bar::-webkit-scrollbar {
  display: none;
}

.filter-btn {
  color: var(--c-olive-brown);
  padding: 0.45rem 0.85rem;
  border: 1px solid transparent;
  white-space: nowrap;
}

.filter-btn:hover,
.filter-btn.is-active {
  color: var(--c-dark-green);
  border-color: rgba(79, 81, 48, 0.22);
  background: rgba(247, 245, 242, 0.45);
}

.recipes-content {
  background: var(--c-white-soft);
}

.recipes-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(1.5rem, 3.5vw, 3rem);
  align-items: start;
}

.recipe-card {
  display: grid;
  gap: 1rem;
}

.recipe-card.is-featured {
  grid-column: span 2;
}

.recipe-img {
  aspect-ratio: 4 / 5;
}

.recipe-card.is-featured .recipe-img {
  aspect-ratio: 16 / 10;
}

.recipe-body {
  max-width: 620px;
}

.recipe-body span {
  color: var(--c-terracotta);
  display: block;
  margin-bottom: 0.6rem;
}

.recipe-body h2 {
  font-family: var(--f-heading);
  font-size: clamp(1.45rem, 2.5vw, 2.3rem);
  font-weight: 400;
  line-height: 1.12;
  color: var(--c-brown);
  margin-bottom: 0.6rem;
}

.recipe-body p {
  color: var(--c-olive-brown);
  font-size: 0.93rem;
  line-height: 1.7;
  margin-bottom: 0.9rem;
}

@media (max-width: 900px) {
  .recipes-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .recipes-grid,
  .recipe-card.is-featured {
    grid-template-columns: 1fr;
    grid-column: auto;
  }
}
</style>

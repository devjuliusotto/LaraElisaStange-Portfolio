<script setup lang="ts">
import { ref, computed } from 'vue'
import FadeIn from '../components/FadeIn.vue'
import { projects } from '../data/projects'

const categories = ['Todos', ...new Set(projects.map(p => p.category))]
const activeCategory = ref('Todos')

const filtered = computed(() =>
  activeCategory.value === 'Todos'
    ? projects
    : projects.filter(p => p.category === activeCategory.value)
)
</script>

<template>
  <div class="projects-page">
    <section class="projects-hero section-pad">
      <div class="container section-intro">
        <FadeIn>
          <div>
            <span class="section-kicker">Portfólio</span>
            <h1 class="t-h1">Projetos culinários, técnicos e editoriais.</h1>
          </div>
        </FadeIn>
        <FadeIn :delay="120">
          <p class="t-body section-lead">
            Uma seleção de trabalhos que conectam criação de receitas, fichas técnicas,
            cardápios, pesquisa e ferramentas para cozinha.
          </p>
        </FadeIn>
      </div>
    </section>

    <section class="filter-section">
      <div class="container filter-bar">
        <button
          v-for="cat in categories"
          :key="cat"
          class="filter-btn t-label"
          :class="{ 'is-active': activeCategory === cat }"
          @click="activeCategory = cat"
        >
          {{ cat }}
        </button>
      </div>
    </section>

    <section class="section-pad project-list-section">
      <div class="container">
        <div class="projects-grid">
          <FadeIn v-for="(project, i) in filtered" :key="project.id" :delay="i * 70">
            <RouterLink :to="`/projetos/${project.id}`" class="project-card">
              <div class="project-img img-wrap">
                <img :src="project.coverImage" :alt="project.title" class="img-cover" />
              </div>
              <div class="project-info">
                <div class="project-meta">
                  <span class="t-label">{{ project.category }}</span>
                  <span class="t-label">{{ project.year }}</span>
                </div>
                <h2>{{ project.title }}</h2>
                <p>{{ project.description }}</p>
              </div>
            </RouterLink>
          </FadeIn>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.projects-page {
  background: var(--c-white-soft);
}

.projects-hero {
  background: var(--c-off-white);
}

.filter-section {
  background: var(--c-off-white);
  border-block: var(--border-subtle);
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
  padding: 0.45rem 0.85rem;
  color: var(--c-olive-brown);
  border: 1px solid transparent;
  white-space: nowrap;
  transition: all 0.25s var(--ease-p);
}

.filter-btn:hover,
.filter-btn.is-active {
  color: var(--c-brown);
  border-color: rgba(90, 62, 43, 0.2);
  background: var(--c-white-soft);
}

.project-list-section {
  background: var(--c-white-soft);
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(2rem, 5vw, 4.5rem) clamp(1.5rem, 4vw, 3rem);
}

.project-card {
  display: block;
}

.project-img {
  aspect-ratio: 16 / 11;
  margin-bottom: 1.25rem;
}

.project-info {
  border-top: var(--border-subtle);
  padding-top: 1rem;
}

.project-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 0.65rem;
  color: var(--c-olive-brown);
}

.project-meta span:first-child {
  color: var(--c-terracotta);
}

.project-info h2 {
  font-family: var(--f-heading);
  font-size: clamp(1.5rem, 2.6vw, 2.35rem);
  font-weight: 400;
  line-height: 1.12;
  color: var(--c-brown);
  margin-bottom: 0.7rem;
}

.project-info p {
  color: var(--c-olive-brown);
  font-size: 0.94rem;
  line-height: 1.72;
}

@media (max-width: 760px) {
  .projects-grid {
    grid-template-columns: 1fr;
  }
}
</style>

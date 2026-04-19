<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import FadeIn from '../components/FadeIn.vue'
import { projects } from '../data/projects'

const route = useRoute()
const project = computed(() => projects.find(p => p.id === route.params.id))
const otherProjects = computed(() => projects.filter(p => p.id !== route.params.id).slice(0, 2))
</script>

<template>
  <div v-if="project">
    <!-- Hero do Projeto -->
    <section class="project-hero">
      <div class="project-hero-img">
        <img :src="project.coverImage" :alt="project.title" class="img-cover" />
        <div class="project-hero-overlay"></div>
      </div>
      <div class="container project-hero-content">
        <FadeIn>
          <p class="section-label" style="color: rgba(247,245,242,0.7);">{{ project.category }}</p>
          <h1 class="project-hero-title">{{ project.title }}</h1>
          <p class="project-hero-sub">{{ project.subtitle }}</p>
          <div class="project-hero-tags">
            <span v-for="tag in project.tags" :key="tag" class="tag" style="color: rgba(247,245,242,0.85); border-color: rgba(247,245,242,0.3);">{{ tag }}</span>
          </div>
        </FadeIn>
      </div>
    </section>

    <!-- Descrição geral -->
    <section class="section-pad" style="background: var(--c-off-white);">
      <div class="container-sm">
        <FadeIn>
          <div class="project-meta">
            <div class="meta-item">
              <p class="t-label" style="color: var(--c-olive-brown);">Categoria</p>
              <p class="meta-value">{{ project.category }}</p>
            </div>
            <div class="meta-item">
              <p class="t-label" style="color: var(--c-olive-brown);">Ano</p>
              <p class="meta-value">{{ project.year }}</p>
            </div>
          </div>
        </FadeIn>
        <FadeIn :delay="120">
          <p class="t-body project-description">{{ project.description }}</p>
        </FadeIn>
      </div>
    </section>

    <!-- Case Study Blocks -->
    <section class="section-pad" style="background: var(--c-beige);">
      <div class="container-sm">
        <div class="case-blocks">
          <FadeIn>
            <div class="case-block">
              <p class="section-label">Contexto</p>
              <p class="t-body">{{ project.context }}</p>
            </div>
          </FadeIn>
          <FadeIn :delay="120">
            <div class="case-block">
              <p class="section-label">Desafio</p>
              <p class="t-body">{{ project.challenge }}</p>
            </div>
          </FadeIn>
          <FadeIn :delay="240">
            <div class="case-block">
              <p class="section-label">Solução desenvolvida</p>
              <p class="t-body">{{ project.solution }}</p>
            </div>
          </FadeIn>
          <FadeIn :delay="360">
            <div class="case-block" style="border-left: 2px solid var(--c-terracotta); padding-left: 1.5rem;">
              <p class="section-label">Resultados</p>
              <p class="t-body">{{ project.results }}</p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>

    <!-- Galeria -->
    <section v-if="project.gallery?.length" class="section-pad" style="background: var(--c-white-soft);">
      <div class="container">
        <FadeIn>
          <p class="section-label">Galeria visual</p>
        </FadeIn>
        <div class="project-gallery">
          <FadeIn v-for="(img, i) in project.gallery" :key="i" :delay="i * 100">
            <div class="gallery-img img-wrap">
              <img :src="img" :alt="`${project.title} — imagem ${i + 1}`" class="img-cover" />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>

    <!-- Downloads -->
    <section v-if="project.downloads?.length" class="section-pad" style="background: var(--c-sage-light);">
      <div class="container-sm">
        <FadeIn>
          <p class="section-label">Materiais relacionados</p>
          <h2 class="t-h3" style="margin-bottom: 2rem;">Arquivos para download</h2>
        </FadeIn>
        <div class="project-downloads">
          <FadeIn v-for="(dl, i) in project.downloads" :key="i" :delay="i * 80">
            <div class="dl-item">
              <div class="dl-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                  <polyline points="14 2 14 8 20 8"/>
                  <line x1="12" y1="18" x2="12" y2="12"/>
                  <polyline points="9 15 12 18 15 15"/>
                </svg>
              </div>
              <p class="dl-label">{{ dl.label }}</p>
              <a :href="dl.file" class="btn btn-download" download>
                PDF
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 16V4M8 12l4 4 4-4M4 20h16"/></svg>
              </a>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>

    <!-- Navegação entre projetos -->
    <section class="section-pad" style="background: var(--c-off-white);">
      <div class="container">
        <FadeIn>
          <p class="section-label">Outros projetos</p>
        </FadeIn>
        <div class="other-projects">
          <FadeIn v-for="(op, i) in otherProjects" :key="op.id" :delay="i * 120">
            <RouterLink :to="`/projetos/${op.id}`" class="other-project-card">
              <div class="other-project-img img-wrap">
                <img :src="op.coverImage" :alt="op.title" class="img-cover" />
              </div>
              <p class="t-label other-cat" style="color: var(--c-terracotta);">{{ op.category }}</p>
              <h3 class="t-h3 other-title">{{ op.title }}</h3>
            </RouterLink>
          </FadeIn>
        </div>
        <div style="margin-top: 3rem; text-align: center;">
          <RouterLink to="/projetos" class="btn btn-outline">Ver todos os projetos</RouterLink>
        </div>
      </div>
    </section>
  </div>

  <!-- Projeto não encontrado -->
  <div v-else class="not-found section-pad-lg">
    <div class="container-sm" style="text-align: center;">
      <p class="t-h2">Projeto não encontrado.</p>
      <RouterLink to="/projetos" class="btn btn-outline" style="margin-top: 2rem; display: inline-flex;">Ver todos os projetos</RouterLink>
    </div>
  </div>
</template>

<style scoped>
.project-hero {
  position: relative;
  height: clamp(420px, 65vh, 680px);
  display: flex;
  align-items: flex-end;
}
.project-hero-img {
  position: absolute;
  inset: 0;
}
.project-hero-img img { width: 100%; height: 100%; object-fit: cover; }
.project-hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(90, 62, 43, 0.75) 0%, rgba(90, 62, 43, 0.1) 60%);
}
.project-hero-content {
  position: relative;
  z-index: 1;
  padding-bottom: clamp(3rem, 6vw, 5rem);
}
.project-hero-title {
  font-family: var(--f-heading);
  font-size: clamp(2.5rem, 5vw, 4.5rem);
  font-weight: 300;
  color: var(--c-off-white);
  line-height: 1.1;
  letter-spacing: -0.02em;
  margin-bottom: 0.75rem;
}
.project-hero-sub {
  font-size: 1rem;
  font-weight: 300;
  color: rgba(247, 245, 242, 0.8);
  margin-bottom: 1.25rem;
}
.project-hero-tags { display: flex; flex-wrap: wrap; gap: 0.5rem; }

.project-meta {
  display: flex;
  gap: 3rem;
  padding-bottom: 2rem;
  margin-bottom: 2rem;
  border-bottom: var(--border-subtle);
}
.meta-item {}
.meta-value {
  font-size: 1rem;
  font-weight: 400;
  color: var(--c-brown);
  margin-top: 0.3rem;
}
.project-description {
  font-size: 1.1rem;
  line-height: 1.8;
  color: var(--c-olive-brown);
}

.case-blocks { display: flex; flex-direction: column; gap: 3rem; }
.case-block {}

.project-gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 1.5rem;
  margin-top: 2rem;
}
.gallery-img { aspect-ratio: 16/10; border-radius: 2px; }

.project-downloads { display: flex; flex-direction: column; gap: 0; }
.dl-item {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 1.25rem;
  padding-block: 1.25rem;
  border-bottom: var(--border-subtle);
}
.dl-icon { color: var(--c-terracotta); flex-shrink: 0; }
.dl-label { font-size: 0.9rem; font-weight: 400; color: var(--c-brown); }

.other-projects {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: clamp(2rem, 4vw, 4rem);
  margin-top: 2rem;
}
.other-project-card { display: block; }
.other-project-img { aspect-ratio: 16/10; margin-bottom: 1rem; border-radius: 2px; }
.other-cat { margin-bottom: 0.4rem; }
.other-title { color: var(--c-brown); }

@media (max-width: 640px) {
  .other-projects { grid-template-columns: 1fr; }
  .project-meta { flex-direction: column; gap: 1.5rem; }
}
</style>

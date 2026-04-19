<script setup lang="ts">
import FadeIn from '../components/FadeIn.vue'
import { projects } from '../data/projects'
import { recipes } from '../data/recipes'
import { downloads } from '../data/downloads'
import laraPhoto from '../img/cozinheiro.png'

const featuredProjects = projects.slice(0, 3)
const featuredRecipes = recipes.filter(recipe => recipe.featured).slice(0, 3)
const featuredDownloads = downloads.slice(0, 3)
</script>

<template>
  <div class="home-page">
    <section class="hero-stage">
      <div class="container hero-inner">
        <FadeIn>
          <div class="hero-copy">
            <p class="hero-kicker">Portfólio gastronômico</p>
            <h1 class="hero-title">
              Lara Elisa
              <span>Stange</span>
            </h1>
            <p class="hero-sub">
              Gastrônoma que transforma técnica, pesquisa e hospitalidade em receitas,
              fichas e projetos culinários com identidade.
            </p>
            <div class="hero-actions">
              <RouterLink to="/projetos" class="ticket-btn">Ver projetos</RouterLink>
              <RouterLink to="/downloads" class="ghost-btn">Biblioteca</RouterLink>
            </div>
          </div>
        </FadeIn>

        <FadeIn :delay="1400">
          <div class="hero-collage">
            <div class="photo-blob">
              <img :src="laraPhoto" alt="Lara Elisa Stange" />
            </div>
            <!-- <div class="hero-note note-top">
              <span>01</span>
              <strong>Receitas autorais</strong>
            </div> -->
            <!-- <div class="hero-note note-bottom">
              <span>02</span>
              <strong>Fichas técnicas</strong>
            </div> -->
          </div>
        </FadeIn>
      </div>

      <a href="#projetos-home" class="scroll-cue" aria-label="Descer para projetos">
        <span>Swipe down</span>
        <i></i>
      </a>
    </section>

    <section id="projetos-home" class="projects-section">
      <div class="container">
        <FadeIn>
          <div class="loud-heading">
            <p class="block-kicker">Projetos em destaque</p>
            <h2>Escolha por onde começar</h2>
          </div>
        </FadeIn>

        <div class="project-stack">
          <FadeIn v-for="(project, index) in featuredProjects" :key="project.id" :delay="index * 90">
            <RouterLink :to="`/projetos/${project.id}`" class="project-line">
              <span class="project-index">0{{ index + 1 }}</span>
              <div class="project-thumb img-wrap">
                <img :src="project.coverImage" :alt="project.title" class="img-cover" />
              </div>
              <div class="project-text">
                <p>{{ project.category }}</p>
                <h3>{{ project.title }}</h3>
                <span>{{ project.subtitle }}</span>
              </div>
            </RouterLink>
          </FadeIn>
        </div>
      </div>
    </section>

    <section class="recipe-section">
      <div class="container recipe-grid">
        <FadeIn>
          <div class="recipe-copy">
            <p class="block-kicker">Galeria</p>
            <h2>Pratos, processos e composições para abrir o apetite.</h2>
            <RouterLink to="/receitas" class="ghost-btn light">Ver receitas</RouterLink>
          </div>
        </FadeIn>

        <div class="recipe-cards">
          <FadeIn v-for="(recipe, index) in featuredRecipes" :key="recipe.id" :delay="index * 70">
            <RouterLink to="/receitas" class="recipe-card">
              <img :src="recipe.image" :alt="recipe.name" class="img-cover" />
              <strong>{{ recipe.name }}</strong>
            </RouterLink>
          </FadeIn>
        </div>
      </div>
    </section>

    <section class="downloads-section">
      <div class="container downloads-panel">
        <FadeIn>
          <div class="downloads-title">
            <p class="block-kicker">Biblioteca técnica</p>
            <h2>PDFs, fichas e materiais para colocar a cozinha no papel.</h2>
          </div>
        </FadeIn>

        <div class="downloads-list">
          <FadeIn v-for="(item, index) in featuredDownloads" :key="item.id" :delay="index * 60">
            <RouterLink to="/downloads" class="download-pill">
              <span>{{ item.category }}</span>
              <strong>{{ item.title }}</strong>
            </RouterLink>
          </FadeIn>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home-page {
  background: #f4eedc;
  color: #392616;
  overflow: hidden;
}

.hero-stage {
  min-height: calc(100vh - var(--header-h));
  background:
    radial-gradient(circle at 86% 24%, rgba(198, 93, 58, 0.25), transparent 24%),
    radial-gradient(circle at 14% 78%, rgba(158, 166, 68, 0.32), transparent 28%),
    #efe2bc;
  position: relative;
}

.hero-inner {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(380px, 0.95fr);
  gap: clamp(2rem, 5vw, 5rem);
  align-items: center;
  min-height: calc(100vh - var(--header-h));
}

.hero-copy {
  position: relative;
  z-index: 3;
  padding-block: clamp(3rem, 7vw, 6rem);
}

.hero-kicker,
.block-kicker {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  margin-bottom: 1rem;
  font-family: var(--f-label);
  font-size: 0.76rem;
  text-transform: uppercase;
  letter-spacing: 0.16em;
  color: #c65d3a;
}

.hero-kicker::before,
.block-kicker::before {
  content: '';
  width: 2.2rem;
  height: 2px;
  background: currentColor;
}

.hero-title {
  max-width: 860px;
  font-family: var(--f-body);
  font-size: clamp(4.8rem, 11vw, 12.4rem);
  font-weight: 900;
  line-height: 0.78;
  letter-spacing: -0.08em;
  text-transform: uppercase;
  color: #412815;
  margin-bottom: 1.6rem;
}

.hero-title span {
  display: block;
  color: #6b7c4a;
}

.hero-sub {
  max-width: 590px;
  font-size: clamp(1.05rem, 1.45vw, 1.28rem);
  line-height: 1.55;
  color: rgba(57, 38, 22, 0.74);
  margin-bottom: 2.1rem;
}

.hero-actions {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.ticket-btn,
.ghost-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  padding: 0.85rem 1.35rem;
  border-radius: 999px;
  font-family: var(--f-label);
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  transition: transform 0.28s var(--ease-p), background 0.28s var(--ease-p);
}

.ticket-btn {
  background: #c65d3a;
  color: #fff8ec;
  box-shadow: 0 12px 0 rgba(57, 38, 22, 0.13);
}

.ticket-btn:hover,
.ghost-btn:hover {
  transform: translateY(-3px) rotate(-1deg);
}

.ghost-btn {
  color: #392616;
  border: 2px solid rgba(57, 38, 22, 0.22);
  background: rgba(255, 248, 236, 0.42);
}

.ghost-btn.light {
  color: #fff8ec;
  border-color: rgba(255, 248, 236, 0.38);
}

.hero-collage {
  min-height: clamp(520px, 70vh, 760px);
  position: relative;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}

.photo-blob {
  position: relative;
  width: min(48vw, 640px);
  min-height: clamp(500px, 70vh, 740px);
  display: flex;
  align-items: flex-end;
  justify-content: center;
}

.photo-blob::before {
  content: '';
  position: absolute;
  inset: 12% 1% 6%;
  border-radius: 42% 58% 46% 54%;
  background: #dfe0c8;
  border: 3px solid rgba(57, 38, 22, 0.14);
  transform: rotate(4deg);
}

.photo-blob::after {
  content: '';
  position: absolute;
  width: 80%;
  height: 38%;
  bottom: 3%;
  border-radius: 50%;
  background: rgba(57, 38, 22, 0.24);
  filter: blur(34px);
}

.photo-blob img {
  position: relative;
  z-index: 2;
  max-height: clamp(520px, 78vh, 760px);
  object-fit: contain;
  filter: drop-shadow(0 24px 34px rgba(57, 38, 22, 0.26));
}

.hero-note {
  position: absolute;
  z-index: 4;
  width: min(214px, 42vw);
  padding: 1rem;
  background: #fff8ec;
  border: 2px solid rgba(57, 38, 22, 0.16);
  box-shadow: 0 16px 0 rgba(57, 38, 22, 0.1);
  transform: rotate(-5deg);
}

.hero-note span {
  display: block;
  font-family: var(--f-label);
  color: #c65d3a;
  margin-bottom: 0.45rem;
}

.hero-note strong {
  display: block;
  font-size: 1.1rem;
  line-height: 1.05;
  text-transform: uppercase;
}

.note-top { right: 2%; top: 18%; }
.note-bottom {
  left: 0;
  bottom: 18%;
  transform: rotate(4deg);
  background: #9ea644;
  color: #fff8ec;
}
.note-bottom span { color: #fff8ec; }

.scroll-cue {
  position: absolute;
  left: 50%;
  bottom: 1.5rem;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.45rem;
  font-family: var(--f-label);
  font-size: 0.66rem;
  text-transform: uppercase;
  letter-spacing: 0.16em;
  color: rgba(57, 38, 22, 0.68);
}

.scroll-cue i {
  width: 1px;
  height: 42px;
  background: currentColor;
}

.projects-section,
.downloads-section {
  padding-block: clamp(5rem, 9vw, 8rem);
  background: #f8f1d4;
}

.loud-heading {
  margin-bottom: clamp(2.5rem, 5vw, 4rem);
}

.loud-heading h2,
.recipe-copy h2,
.downloads-title h2 {
  font-family: var(--f-body);
  font-weight: 900;
  line-height: 0.92;
  letter-spacing: -0.055em;
  text-transform: uppercase;
}

.loud-heading h2 {
  max-width: 980px;
  font-size: clamp(3.4rem, 8vw, 8.5rem);
  color: #392616;
}

.project-stack { display: grid; gap: 1rem; }

.project-line {
  display: grid;
  grid-template-columns: 76px minmax(160px, 260px) 1fr;
  gap: clamp(1rem, 3vw, 2rem);
  align-items: center;
  padding: 1rem;
  background: #fff8ec;
  border: 2px solid rgba(57, 38, 22, 0.14);
  transition: transform 0.28s var(--ease-p), box-shadow 0.28s var(--ease-p);
}

.project-line:hover {
  transform: translateX(10px);
  box-shadow: -10px 10px 0 rgba(198, 93, 58, 0.18);
}

.project-index {
  font-family: var(--f-body);
  font-size: clamp(2.4rem, 5vw, 4.8rem);
  font-weight: 900;
  line-height: 0.85;
  color: #c65d3a;
}

.project-thumb { aspect-ratio: 16 / 10; }

.project-text p {
  font-family: var(--f-label);
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.16em;
  color: #6b7c4a;
  margin-bottom: 0.35rem;
}

.project-text h3 {
  font-family: var(--f-body);
  font-size: clamp(1.6rem, 3.6vw, 3.6rem);
  font-weight: 900;
  letter-spacing: -0.05em;
  line-height: 0.95;
  text-transform: uppercase;
  color: #392616;
}

.project-text span {
  display: block;
  max-width: 620px;
  color: rgba(57, 38, 22, 0.64);
  margin-top: 0.65rem;
}

.recipe-section {
  background: #c65d3a;
  color: #fff8ec;
}

.recipe-grid {
  display: grid;
  grid-template-columns: minmax(0, 0.65fr) minmax(360px, 1fr);
  gap: clamp(2rem, 6vw, 5rem);
  align-items: center;
  padding-block: clamp(5rem, 9vw, 8rem);
}

.recipe-copy h2 {
  font-size: clamp(3rem, 6.5vw, 7.2rem);
  margin-bottom: 1.8rem;
}

.recipe-cards {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
}

.recipe-card {
  position: relative;
  min-height: 300px;
  overflow: hidden;
  border: 3px solid rgba(255, 248, 236, 0.24);
}

.recipe-card::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(57, 38, 22, 0.76), transparent 62%);
}

.recipe-card strong {
  position: absolute;
  z-index: 2;
  left: 1rem;
  right: 1rem;
  bottom: 1rem;
  font-size: 1.05rem;
  line-height: 1.1;
  text-transform: uppercase;
}

.downloads-panel {
  display: grid;
  grid-template-columns: minmax(0, 0.75fr) minmax(320px, 0.85fr);
  gap: clamp(2rem, 6vw, 5rem);
}

.downloads-title h2 {
  font-size: clamp(2.9rem, 6vw, 6.6rem);
  color: #4f5130;
}

.downloads-list { display: grid; gap: 0.8rem; }

.download-pill {
  display: grid;
  gap: 0.45rem;
  padding: 1rem 1.2rem;
  border-radius: 999px;
  background: #fff8ec;
  border: 2px solid rgba(57, 38, 22, 0.12);
}

.download-pill span {
  font-family: var(--f-label);
  font-size: 0.68rem;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: #c65d3a;
}

.download-pill strong {
  font-size: 0.95rem;
  line-height: 1.25;
}

@media (max-width: 980px) {
  .hero-inner,
  .recipe-grid,
  .downloads-panel {
    grid-template-columns: 1fr;
  }

  .hero-collage { min-height: 520px; }
  .photo-blob { width: min(90vw, 560px); }
  .project-line { grid-template-columns: 64px 160px 1fr; }
}

@media (max-width: 720px) {
  .hero-stage { min-height: auto; }
  .hero-title { font-size: clamp(4.2rem, 20vw, 7rem); }
  .hero-collage { min-height: 430px; }
  .photo-blob { min-height: 420px; }
  .photo-blob img { max-height: 455px; }
  .hero-note { width: 150px; }
  .project-line { grid-template-columns: 1fr; }
  .project-thumb { order: -1; }
  .recipe-cards { grid-template-columns: 1fr; }
}
</style>

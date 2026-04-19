<script setup lang="ts">
import FadeIn from '../components/FadeIn.vue'
import laraPhoto from '../img/cozinheiro.png'

const pillars = [
  'Desenvolvimento de receitas',
  'Fichas técnicas e padronização',
  'Cardápios autorais',
  'Pesquisa em hospitalidade',
]

const timeline = [
  {
    year: '2022-2024',
    title: 'Mestrado em Turismo e Hotelaria',
    description: 'Pesquisa sobre alimentação, pertencimento e experiências de hospitalidade.',
  },
  {
    year: '2018-2021',
    title: 'Formação em Gastronomia',
    description: 'Base técnica, cultural e operacional para criação culinária e gestão de cozinha.',
  },
  {
    year: 'Atual',
    title: 'Projetos culinários e materiais técnicos',
    description: 'Receitas, fichas, cardápios e acervos organizados para uso profissional.',
  },
]
</script>

<template>
  <div class="about-page">
    <section class="about-hero section-pad">
      <div class="container about-hero-grid">
        <FadeIn>
          <div>
            <span class="section-kicker">Sobre</span>
            <h1 class="t-display">Lara Elisa Stange</h1>
            <p class="about-lead">
              Gastrônoma com olhar de pesquisadora e prática orientada por cuidado,
              técnica e hospitalidade.
            </p>
          </div>
        </FadeIn>
        <FadeIn :delay="140">
          <div class="about-photo">
            <img :src="laraPhoto" alt="Lara Elisa Stange" />
          </div>
        </FadeIn>
      </div>
    </section>

    <section class="section-pad about-bio-section">
      <div class="container about-bio-grid">
        <FadeIn>
          <div>
            <span class="section-kicker">Quem é</span>
            <h2 class="t-h2">Uma prática entre técnica, sensibilidade e método.</h2>
          </div>
        </FadeIn>
        <FadeIn :delay="120">
          <div class="bio-copy">
            <p class="t-body">
              Lara tem formação em Gastronomia e mestrado em Turismo e Hotelaria. Seu trabalho
              parte da cozinha como espaço de criação, mas também como lugar de acolhimento,
              memória, gestão e pesquisa.
            </p>
            <p class="t-body">
              Desenvolve receitas, fichas técnicas, cardápios e materiais profissionais com
              atenção ao sabor, à clareza do processo e à experiência de quem cozinha e de quem recebe.
            </p>
          </div>
        </FadeIn>
      </div>
    </section>

    <section class="section-pad pillars-section">
      <div class="container">
        <FadeIn>
          <div class="section-intro">
            <div>
              <span class="section-kicker">Atuação</span>
              <h2 class="t-h2">O que o portfólio reúne.</h2>
            </div>
            <p class="t-body section-lead">
              Um acervo enxuto de criação culinária, documentação e pesquisa aplicada.
            </p>
          </div>
        </FadeIn>
        <div class="pillars-grid">
          <FadeIn v-for="(pillar, index) in pillars" :key="pillar" :delay="index * 80">
            <div class="pillar-card">
              <span class="t-label">0{{ index + 1 }}</span>
              <h3>{{ pillar }}</h3>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>

    <section class="section-pad timeline-section">
      <div class="container about-bio-grid">
        <FadeIn>
          <div>
            <span class="section-kicker">Trajetória</span>
            <h2 class="t-h2">Formação e direção profissional.</h2>
          </div>
        </FadeIn>
        <div class="timeline-list">
          <FadeIn v-for="(item, index) in timeline" :key="item.title" :delay="index * 90">
            <article class="timeline-item">
              <span class="t-label">{{ item.year }}</span>
              <div>
                <h3>{{ item.title }}</h3>
                <p>{{ item.description }}</p>
              </div>
            </article>
          </FadeIn>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.about-page {
  background: var(--c-off-white);
}

.about-hero {
  background: linear-gradient(135deg, var(--c-beige), var(--c-off-white));
  overflow: hidden;
}

.about-hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 0.85fr) minmax(320px, 0.65fr);
  gap: clamp(2rem, 7vw, 6rem);
  align-items: center;
}

.about-lead {
  max-width: 640px;
  color: var(--c-olive-brown);
  font-size: clamp(1.1rem, 2vw, 1.35rem);
  line-height: 1.65;
  margin-top: 1.25rem;
}

.about-photo {
  position: relative;
  min-height: 520px;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}

.about-photo::before {
  content: '';
  position: absolute;
  width: 70%;
  height: 58%;
  bottom: 5%;
  border-radius: 50%;
  background: rgba(90, 62, 43, 0.14);
  filter: blur(48px);
}

.about-photo img {
  position: relative;
  z-index: 1;
  max-height: 620px;
  object-fit: contain;
  filter: drop-shadow(0 28px 38px rgba(90, 62, 43, 0.18));
}

.about-bio-section,
.timeline-section {
  background: var(--c-off-white);
}

.about-bio-grid {
  display: grid;
  grid-template-columns: minmax(0, 0.75fr) minmax(320px, 0.9fr);
  gap: clamp(2rem, 7vw, 6rem);
}

.bio-copy {
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
  color: var(--c-olive-brown);
}

.pillars-section {
  background: var(--c-white-soft);
}

.pillars-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  border-top: var(--border-subtle);
  border-left: var(--border-subtle);
}

.pillar-card {
  min-height: 180px;
  padding: 1.5rem;
  border-right: var(--border-subtle);
  border-bottom: var(--border-subtle);
}

.pillar-card span {
  color: var(--c-terracotta);
  display: block;
  margin-bottom: 2rem;
}

.pillar-card h3 {
  font-family: var(--f-heading);
  font-size: 1.45rem;
  font-weight: 400;
  line-height: 1.18;
  color: var(--c-brown);
}

.timeline-list {
  border-top: var(--border-subtle);
}

.timeline-item {
  display: grid;
  grid-template-columns: 120px 1fr;
  gap: 2rem;
  padding-block: 1.5rem;
  border-bottom: var(--border-subtle);
}

.timeline-item span {
  color: var(--c-terracotta);
}

.timeline-item h3 {
  font-family: var(--f-heading);
  font-size: 1.45rem;
  font-weight: 400;
  color: var(--c-brown);
  margin-bottom: 0.4rem;
}

.timeline-item p {
  color: var(--c-olive-brown);
}

@media (max-width: 920px) {
  .about-hero-grid,
  .about-bio-grid {
    grid-template-columns: 1fr;
  }

  .pillars-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 560px) {
  .about-photo {
    min-height: 420px;
  }

  .pillars-grid,
  .timeline-item {
    grid-template-columns: 1fr;
  }

  .timeline-item {
    gap: 0.6rem;
  }
}
</style>

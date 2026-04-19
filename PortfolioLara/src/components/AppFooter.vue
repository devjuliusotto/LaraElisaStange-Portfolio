<script setup lang="ts">
const year = new Date().getFullYear()

const links = [
  { to: '/', label: 'Início' },
  { to: '/projetos', label: 'Projetos' },
  { to: '/receitas', label: 'Receitas' },
  { to: '/downloads', label: 'Downloads' },
  { to: '/sobre', label: 'Sobre' },
  { to: '/contato', label: 'Contato' },
]
</script>

<template>
  <footer class="site-footer">
    <div class="container footer-main">
      <div class="footer-brand">
        <span class="section-kicker">Lara Elisa Stange</span>
        <h2>Gastronomia com técnica, afeto e hospitalidade.</h2>
      </div>

      <nav class="footer-nav" aria-label="Navegação do rodapé">
        <RouterLink v-for="link in links" :key="link.to" :to="link.to">
          {{ link.label }}
        </RouterLink>
      </nav>

      <div class="footer-contact">
        <a href="mailto:lara@laraelisastange.com.br">lara@laraelisastange.com.br</a>
        <RouterLink to="/contato" class="btn btn-text">Entrar em contato</RouterLink>
      </div>
    </div>

    <div class="container footer-bottom">
      <p class="t-label">© {{ year }} Lara Elisa Stange.</p>
      <p class="t-label">Portfólio gastronômico</p>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  background: var(--c-brown);
  color: var(--c-beige);
  padding-top: clamp(4rem, 8vw, 7rem);
}

.footer-main {
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) auto minmax(220px, 0.45fr);
  gap: clamp(2rem, 6vw, 5rem);
  align-items: start;
  padding-bottom: clamp(3rem, 6vw, 5rem);
  border-bottom: 1px solid rgba(230, 213, 195, 0.15);
}

.footer-brand .section-kicker {
  color: rgba(230, 213, 195, 0.65);
}

.footer-brand h2 {
  max-width: 620px;
  font-family: var(--f-heading);
  font-size: clamp(2rem, 4vw, 4rem);
  font-weight: 300;
  font-style: italic;
  line-height: 1.05;
  color: var(--c-off-white);
}

.footer-nav,
.footer-contact {
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
}

.footer-nav a,
.footer-contact a:first-child {
  color: rgba(230, 213, 195, 0.76);
  font-size: 0.9rem;
  transition: color 0.25s var(--ease-p);
}

.footer-nav a:hover,
.footer-contact a:first-child:hover {
  color: var(--c-off-white);
}

.footer-contact .btn {
  align-self: flex-start;
  margin-top: 0.7rem;
  color: var(--c-terracotta);
}

.footer-bottom {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  padding-block: 1.3rem;
  color: rgba(230, 213, 195, 0.52);
}

@media (max-width: 820px) {
  .footer-main {
    grid-template-columns: 1fr;
  }

  .footer-bottom {
    flex-direction: column;
    gap: 0.35rem;
  }
}
</style>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import LogoMark from './LogoMark.vue'

const route = useRoute()
const scrolled = ref(false)
const menuOpen = ref(false)

const navLinks = [
  { to: '/projetos',  label: 'Projetos' },
  { to: '/receitas',  label: 'Receitas' },
  { to: '/downloads', label: 'Downloads' },
  { to: '/sobre',     label: 'Sobre' },
  { to: '/contato',   label: 'Contato' },
]

function onScroll() { scrolled.value = window.scrollY > 40 }
onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <header :class="['site-header', { 'is-scrolled': scrolled, 'menu-open': menuOpen }]">
    <div class="header-inner container">

      <RouterLink to="/" class="logo-link" @click="menuOpen = false">
        <LogoMark :size="52" />
        <div class="logo-text">
          <span class="logo-name">Lara Elisa Stange</span>
          <span class="logo-role">Gastrônoma</span>
        </div>
      </RouterLink>

      <nav class="nav-desktop">
        <RouterLink
          v-for="link in navLinks"
          :key="link.to"
          :to="link.to"
          class="nav-link"
          :class="{ 'is-active': route.path.startsWith(link.to) }"
        >{{ link.label }}</RouterLink>
      </nav>

      <button
        class="burger"
        :class="{ 'is-open': menuOpen }"
        @click="menuOpen = !menuOpen"
        :aria-label="menuOpen ? 'Fechar menu' : 'Abrir menu'"
      >
        <span></span><span></span>
      </button>
    </div>

    <!-- Mobile overlay -->
    <Transition name="overlay">
      <div v-if="menuOpen" class="mobile-overlay">
        <RouterLink to="/" class="mobile-home-logo" @click="menuOpen = false">
          <LogoMark :size="72" />
        </RouterLink>
        <nav class="mobile-nav">
          <RouterLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="mobile-link"
            @click="menuOpen = false"
          >{{ link.label }}</RouterLink>
        </nav>
        <p class="mobile-tagline t-label">Gastronomia · Hospitalidade · Pesquisa</p>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.site-header {
  position: fixed;
  inset: 0 0 auto 0;
  z-index: 100;
  height: var(--header-h);
  background: #f8f1d4;
  transition: background 0.5s var(--ease-p), border-color 0.5s;
  border-bottom: 2px solid rgba(57, 38, 22, 0.12);
}
.site-header.is-scrolled {
  background: rgba(248, 241, 212, 0.94);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}
.site-header.menu-open { background: transparent; border-bottom-color: transparent; }

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
}

/* Logo */
.logo-link {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  flex-shrink: 0;
}
.logo-text {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
}
.logo-name {
  font-family: var(--f-body);
  font-size: 0.82rem;
  font-weight: 400;
  letter-spacing: 0.04em;
  color: var(--c-brown);
  line-height: 1;
}
.logo-role {
  font-family: var(--f-label);
  font-size: 0.58rem;
  text-transform: uppercase;
  letter-spacing: 0.18em;
  color: var(--c-olive-brown);
  line-height: 1;
}

/* Desktop Nav */
.nav-desktop {
  display: flex;
  align-items: center;
  gap: clamp(1.4rem, 3vw, 2.35rem);
}
.nav-link {
  font-family: var(--f-label);
  font-size: 0.65rem;
  font-weight: 400;
  text-transform: uppercase;
  letter-spacing: 0.16em;
  color: #392616;
  padding: 0.55rem 0.78rem;
  border-radius: 999px;
  position: relative;
  transition: color 0.25s, background 0.25s;
}
.nav-link::after {
  display: none;
}
.nav-link:hover,
.nav-link.is-active {
  color: #fff8ec;
  background: #c65d3a;
}

/* Burger — 2-line variant */
.burger {
  display: none;
  flex-direction: column;
  justify-content: center;
  gap: 7px;
  width: 28px;
  height: 28px;
  flex-shrink: 0;
}
.burger span {
  display: block;
  height: 1px;
  background: var(--c-brown);
  transition: all 0.35s var(--ease-p);
  transform-origin: center;
}
.burger.is-open span:first-child  { transform: translateY(4px) rotate(45deg); }
.burger.is-open span:last-child   { transform: translateY(-4px) rotate(-45deg); }

/* Mobile overlay */
.mobile-overlay {
  position: fixed;
  inset: 0;
  background: var(--c-brown);
  z-index: 99;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0;
}
.mobile-home-logo { margin-bottom: 3rem; opacity: 0.9; }
.mobile-nav {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.75rem;
}
.mobile-link {
  font-family: var(--f-heading);
  font-size: clamp(2.2rem, 8vw, 3.8rem);
  font-weight: 300;
  font-style: italic;
  color: var(--c-beige);
  transition: color 0.25s;
  letter-spacing: -0.02em;
}
.mobile-link:hover { color: var(--c-terracotta); }
.mobile-tagline {
  position: absolute;
  bottom: 2.5rem;
  color: var(--c-olive-brown);
}

.overlay-enter-active, .overlay-leave-active { transition: opacity 0.4s var(--ease-p); }
.overlay-enter-from, .overlay-leave-to { opacity: 0; }

@media (max-width: 768px) {
  .nav-desktop { display: none; }
  .burger { display: flex; }
  .logo-text { display: none; }
}
</style>

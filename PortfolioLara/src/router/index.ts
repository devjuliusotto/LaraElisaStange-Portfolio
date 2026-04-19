import { createRouter, createWebHashHistory } from 'vue-router'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/',           name: 'home',           component: () => import('../views/HomeView.vue') },
    { path: '/projetos',   name: 'projetos',       component: () => import('../views/ProjetosView.vue') },
    { path: '/projetos/calculadora', name: 'projeto-calculadora', component: () => import('../views/ProjetoCalculadoraView.vue') },
    { path: '/projetos/:id', name: 'projeto',      component: () => import('../views/ProjetoSingleView.vue') },
    { path: '/receitas',   name: 'receitas',       component: () => import('../views/ReceitasView.vue') },
    { path: '/downloads',  name: 'downloads',      component: () => import('../views/DownloadsView.vue') },
    { path: '/sobre',      name: 'sobre',          component: () => import('../views/SobreView.vue') },
    { path: '/contato',    name: 'contato',        component: () => import('../views/ContatoView.vue') },
  ],
  scrollBehavior() {
    return { top: 0, behavior: 'smooth' }
  },
})

export default router

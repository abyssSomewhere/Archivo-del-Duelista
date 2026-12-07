import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, behavior: 'smooth', top: 96 }
    return { top: 0, behavior: 'smooth' }
  },
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/HomeView.vue'),
      meta: { title: 'Inicio' },
    },
    {
      path: '/fusion',
      name: 'fusion',
      component: () => import('@/views/FusionView.vue'),
      meta: { title: 'Invocación por Fusión' },
    },
    {
      path: '/sincronia',
      name: 'sincronia',
      component: () => import('@/views/SynchroView.vue'),
      meta: { title: 'Invocación por Sincronía' },
    },
    {
      path: '/xyz',
      name: 'xyz',
      component: () => import('@/views/XyzView.vue'),
      meta: { title: 'Invocación Xyz' },
    },
    {
      path: '/pendulo',
      name: 'pendulo',
      component: () => import('@/views/PendulumView.vue'),
      meta: { title: 'Invocación por Péndulo' },
    },
    {
      path: '/link',
      name: 'link',
      component: () => import('@/views/LinkView.vue'),
      meta: { title: 'Invocación por Link' },
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/views/NotFoundView.vue'),
      meta: { title: 'Página no encontrada' },
    },
  ],
})

router.afterEach((to) => {
  const title = to.meta.title as string | undefined
  document.title = title
    ? `${title} — Archivo del Duelista`
    : 'Archivo del Duelista — Guía básica de Yu-Gi-Oh!'
})

export default router

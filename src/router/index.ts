import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    name: 'home',
    component: () => import('../views/HomeView.vue')
  },
  {
    // Esempio di lazy loading per component pesante
    path: '/about',
    name: 'about',
    component: () => import('../views/AboutView.vue')
  },
  {
    // Catch-all per pagine non trovate
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('../views/NotFoundView.vue')
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

// Esempio di Route Guard generico
router.beforeEach((to, _from, next) => {
  // Qui si può gestire logica di auth, permessi, etc.
  next()
})

export default router

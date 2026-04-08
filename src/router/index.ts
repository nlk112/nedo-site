import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue' // импорт компонента

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/', // главная страница
      name: 'home',
      component: Home,
    },
    {
      path: '/price',
      name: 'price',
      component: () => import('../views/Price.vue'),
    },
  ],
})

export default router

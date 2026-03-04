import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'chat',
      component: () => import('@/pages/ChatListPage/ChatListPage.vue'),
    },
    {
      path: '/404',
      name: 'not-found',
      component: () => import('@/pages/NotFoundPage.vue'),
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found-catch',
      redirect: '/404',
    },
  ],
})

export default router
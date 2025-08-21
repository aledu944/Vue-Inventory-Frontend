import AdminLayout from '@/layouts/AdminLayout.vue'
import LoginPage from '@/pages/auth/LoginPage.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    // DASHBOARD
    {
        path: '/admin',
        name: 'dashboard',
        component: () => AdminLayout,
    },
    // AUTH
    {
        path: '/login',
        name: 'login',
        component: LoginPage,
    }
  ],
})

export default router

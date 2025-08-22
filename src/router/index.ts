import AdminLayout from '@/layouts/AdminLayout.vue'
import isAuthenticatedGuard from '@/modules/auth/guards/is-authenticated.guard'
import LoginPage from '@/pages/auth/LoginPage.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    // DASHBOARD
    {
        path: '/admin',
        name: 'dashboard',
        beforeEnter: [isAuthenticatedGuard],
        component: AdminLayout,
        children: [
            {
                name: 'categories',
                path: 'categories',
                component: () => import('@/pages/categories/CategoriesPage.vue')
            },
            {
                path: 'products',
                name: 'products',
                component: () => import('@/pages/products/ProductsPage.vue')
            }
        ]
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

import { createRouter, createWebHistory } from 'vue-router';
import CartPage from '@/views/CartPage.vue';
import FavoritesPage from '@/views/FavoritesPage.vue';
import MainPage from '@/views/MainPage.vue';
import AdminDashboard from '@/views/AdminDashboard.vue';
import RegisterPage from '@/views/RegisterPage.vue';
import LoginPage from '@/views/LoginPage.vue';
import ProductPage from '@/views/ProductPage.vue';

const routes = [
    {
        path: '/',
        redirect: '/mainPage'
    },
    {
        path: '/mainPage',
        name: 'MainPage',
        component: MainPage
    },
    {
        path: '/cartPage',
        name: 'CartPage',
        component: CartPage
    },
    {
        path: '/favoritesPage',
        name: 'FavoritesPage',
        component: FavoritesPage
    },
      {
        path: '/adminDashboard',
        name: 'AdminDashboard',
        component: AdminDashboard
    },
      {
        path: '/loginPage',
        name: 'LoginPage',
        component: LoginPage
    },
       {
        path: '/registerPage',
        name: 'RegisterPage',
        component: RegisterPage
    },

    {
        path: '/product/:id',
        name: 'ProductPage',
        component: ProductPage
    },
]


const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes
})

export default router


import { createRouter, createWebHistory } from 'vue-router'
import { hasRole } from '@/stores/auth'
import HomeView from '@/views/HomeView.vue'

const user = { role: 'utilisateur' }
const admin = { role: 'admin' }

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },

    // Daniil
    { path: '/personnages', name: 'characters', component: () => import('@/views/characters/CharacterList.vue') },
    { path: '/personnages/:id', name: 'character', component: () => import('@/views/characters/CharacterDetail.vue'), props: true },
    { path: '/oc', name: 'oc-gallery', component: () => import('@/views/oc/OcGallery.vue') },
    { path: '/mes-oc', name: 'my-oc', component: () => import('@/views/oc/MyOc.vue'), meta: user },

    // Valentin
    { path: '/armes', name: 'weapons', component: () => import('@/views/weapons/WeaponList.vue') },
    { path: '/armes/:id', name: 'weapon', component: () => import('@/views/weapons/WeaponDetail.vue'), props: true },
    { path: '/cyberware', name: 'cyberware', component: () => import('@/views/cyberware/CyberwareList.vue') },
    { path: '/cyberware/:id', name: 'implant', component: () => import('@/views/cyberware/CyberwareDetail.vue'), props: true },
    { path: '/connexion', name: 'login', component: () => import('@/views/account/LoginView.vue') },
    { path: '/profil', name: 'profile', component: () => import('@/views/account/ProfileView.vue'), meta: user },

    { path: '/admin', name: 'admin', component: () => import('@/views/admin/AdminView.vue'), meta: admin },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})

router.beforeEach(to => {
  if (to.meta.role && !hasRole(to.meta.role)) return { name: 'login' }
})

export default router

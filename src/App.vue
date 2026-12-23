<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { auth, hasRole, logout, ROLES } from '@/stores/auth'

const isDev = import.meta.env.DEV
const router = useRouter()

function handleLogout () {
  logout()
  router.push('/')
}

const links = computed(() => [
  { title: 'Personnages', to: '/personnages' },
  { title: 'Armes', to: '/armes' },
  { title: 'Cyberware', to: '/cyberware' },
  { title: 'Galerie OC', to: '/oc' },
  ...(hasRole('utilisateur')
      ? [{ title: 'Mes OC', to: '/mes-oc' }, { title: 'Profil', to: '/profil' }]
      : [{ title: 'Connexion', to: '/connexion' }]),
  ...(hasRole('admin') ? [{ title: 'Admin', to: '/admin' }] : []),
])
</script>

<template>
  <v-app>
    <v-app-bar>
      <v-app-bar-title>
        <router-link class="text-primary text-decoration-none" to="/">EDGERUNNERS</router-link>
      </v-app-bar-title>
      <v-btn v-for="link in links" :key="link.to" :to="link.to">{{ link.title }}</v-btn>
      <v-btn v-if="hasRole('utilisateur')" @click="handleLogout">Déconnexion</v-btn>
      <!-- Développement uniquement : tester les droits sans authentification -->
      <v-select
          v-if="isDev"
          v-model="auth.role"
          class="mx-2"
          density="compact"
          hide-details
          :items="ROLES"
          max-width="170"
      />
    </v-app-bar>
    <v-main>
      <v-container>
        <router-view :key="$route.fullPath" />
      </v-container>
    </v-main>
  </v-app>
</template>
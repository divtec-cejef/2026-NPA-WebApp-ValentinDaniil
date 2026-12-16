<script setup>
import { ref } from 'vue'
import { getOne, getUsers } from '@/services/catalogue'

const props = defineProps({
  resource: { type: String, required: true },
  id: { type: String, required: true },
})

const item = ref()
const users = ref([])

getOne(props.resource, props.id).then(data => (item.value = data))
getUsers(props.resource, props.id).then(data => (users.value = data))
</script>

<template>
  <template v-if="item">
    <h1>{{ item.name }}</h1>
    <p class="text-secondary">{{ item.type }} · Saison {{ item.seasons.join(', ') }}</p>
    <p class="my-4">{{ item.description }}</p>
    <h2>Utilisé par</h2>
    <v-chip
      v-for="user in users"
      :key="user.id"
      class="ma-1"
      :to="{ name: 'character', params: { id: user.id } }"
    >
      {{ user.name }}
    </v-chip>
  </template>
  <p v-else>Introuvable.</p>
</template>

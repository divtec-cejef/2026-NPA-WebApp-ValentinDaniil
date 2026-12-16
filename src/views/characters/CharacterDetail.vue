<script setup>
import { ref } from 'vue'
import { getEquipment, getOne } from '@/services/catalogue'

const props = defineProps({ id: { type: String, required: true } })

const character = ref()
const groups = ref([])

getOne('characters', props.id).then(async data => {
  character.value = data
  if (!data) return
  groups.value = [
    { title: 'Armes', route: 'weapon', items: await getEquipment(data, 'weapons') },
    { title: 'Cyberware', route: 'implant', items: await getEquipment(data, 'cyberware') },
  ]
})
</script>

<template>
  <template v-if="character">
    <h1>{{ character.name }}</h1>
    <p class="text-secondary">{{ character.affiliation }} · Saison {{ character.seasons.join(', ') }}</p>
    <p class="my-4">{{ character.description }}</p>
    <div v-for="group in groups" :key="group.title" class="mb-4">
      <h2>{{ group.title }}</h2>
      <v-chip
        v-for="item in group.items"
        :key="item.id"
        class="ma-1"
        :to="{ name: group.route, params: { id: item.id } }"
      >
        {{ item.name }}
      </v-chip>
      <p v-if="group.items.length === 0">Aucun élément.</p>
    </div>
  </template>
  <p v-else>Introuvable.</p>
</template>

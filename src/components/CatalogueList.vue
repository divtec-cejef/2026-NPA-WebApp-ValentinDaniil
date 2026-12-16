<script setup>
import { computed, ref } from 'vue'
import { getAll } from '@/services/catalogue'

const props = defineProps({
  title: { type: String, required: true },
  resource: { type: String, required: true },
  detailRoute: { type: String, required: true },
})

const items = ref([])
const search = ref('')
const season = ref(null)
const type = ref(null)

getAll(props.resource).then(data => (items.value = data))

const seasons = computed(() => [...new Set(items.value.flatMap(i => i.seasons))])
const types = computed(() => [...new Set(items.value.map(i => i.type).filter(Boolean))])

const filtered = computed(() => items.value.filter(i =>
  i.name.toLowerCase().includes((search.value ?? '').toLowerCase())
  && (!season.value || i.seasons.includes(season.value))
  && (!type.value || i.type === type.value),
))
</script>

<template>
  <h1 class="mb-4">{{ title }}</h1>
  <v-row>
    <v-col cols="12" md="6">
      <v-text-field v-model="search" clearable label="Rechercher par nom" />
    </v-col>
    <v-col cols="6" md="3">
      <v-select v-model="season" clearable :items="seasons" label="Saison" />
    </v-col>
    <v-col v-if="types.length > 0" cols="6" md="3">
      <v-select v-model="type" clearable :items="types" label="Type" />
    </v-col>
  </v-row>
  <v-row>
    <v-col v-for="item in filtered" :key="item.id" cols="12" md="4" sm="6">
      <v-card
        :subtitle="item.type ?? item.affiliation"
        :title="item.name"
        :to="{ name: detailRoute, params: { id: item.id } }"
      />
    </v-col>
  </v-row>
  <p v-if="filtered.length === 0">Aucun résultat.</p>
</template>

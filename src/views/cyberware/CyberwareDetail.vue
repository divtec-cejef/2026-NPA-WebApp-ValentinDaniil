<script setup>
import EquipmentDetail from '@/components/EquipmentDetail.vue'

defineProps({ id: { type: String, required: true } })
</script>

<template>
  <EquipmentDetail :id="id" resource="cyberware" />
</template>

<template>
  <AppLayout>
    <div class="grid grid-cols-3 gap-4">
      <Card title="Total Capacity" :value="totalCapacity" />
      <Card title="Allocated Hours" :value="allocatedHours" />
    </div>
  </AppLayout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import AppLayout from '../components/layout/AppLayout.vue'
import Card from '../components/common/Card.vue'

const totalCapacity = ref(0)
const allocatedHours = ref(0)

onMounted(() => {
  totalCapacity.value = 'calculating...'
  allocatedHours.value = 'calculating...'
})
</script>

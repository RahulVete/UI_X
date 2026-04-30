<template>
  <div class="p-6">
    <h1 class="text-xl font-bold mb-4">Remote Page (Vue 3)</h1>

    <div class="grid grid-cols-3 gap-4">
      <product-card
        v-for="p in products"
        :key="p.id"
        :product="JSON.stringify(p)"
      />
    </div>
  </div>
</template>

<script setup>
import { useProducts } from '~/composables/useProducts'

const { products, fetchProducts } = useProducts()

onMounted(fetchProducts)
</script>
<template>
  <div class="p-6">
    <h1 class="text-xl font-bold mb-4">Products</h1>

    <div v-if="loading">Loading...</div>

   <h2 class="mt-10 font-bold">Vue Component Demo</h2>

    <div class="grid grid-cols-3 gap-4">
      <ProductCard
        v-for="p in products"
        :key="p.id"
        :product="p"
        @view="onView"
      />
    </div>

    <!-- ✅ ADD THIS BELOW existing Vue grid -->

<h2 class="mt-10 font-bold">Web Component Demo</h2>

<div class="grid grid-cols-3 gap-4">
  <product-card
    v-for="p in products"
    :key="'wc-' + p.id"
    :id="'wc-' + p.id"
    :product="JSON.stringify(p)"
  ></product-card>
</div>

  </div>
</template>

<script setup>
//import ProductCard from '@/components/ProductCard.vue'
import ProductCard from '../../components/ProductCard.vue'
//import { useProducts } from '@/composables/useProducts'
import { useProducts } from '../../composables/useProducts'

const { products, loading, fetchProducts } = useProducts()

//onMounted(fetchProducts)

onMounted(async () => {
  await fetchProducts()

  // ✅ Attach event listeners to Web Components
  products.value.forEach(p => {
    const el = document.getElementById(`wc-${p.id}`)

    el?.addEventListener('view', (e) => {
      console.log('Web Component Click:', e.detail)
    })
  })
})

const onView = (product) => {
  alert(`Clicked ${product.name}`)
}
</script>
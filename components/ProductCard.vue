<template>
  <div class="border p-4 rounded shadow-md">
    <p><b>ID:</b> {{ parsedProduct.id }}</p>
    <p><b>Name:</b> {{ parsedProduct.name }}</p>
    <p><b>Category:</b> {{ parsedProduct.categoryName }}</p>

    <button
      class="mt-2 px-3 py-1 bg-blue-500 text-white rounded"
      @click="handleClick"
    >
      View
    </button>
  </div>
</template>

<script setup>
import { computed } from 'vue'

// Accept both object (Vue) and string (Web Component)
const props = defineProps({
  product: {
    type: [Object, String],
    required: false
  }
})

// Convert string → object if needed
const parsedProduct = computed(() => {
  if (typeof props.product === 'string') {
    try {
      return JSON.parse(props.product)
    } catch {
      return {}
    }
  }
  return props.product || {}
})

const emit = defineEmits(['view'])

const handleClick = () => {
  emit('view', parsedProduct.value)
}


</script>
import { ref } from 'vue'

export const useProducts = () => {
  const products = ref([])
  const loading = ref(false)

  const fetchProducts = async () => {
    loading.value = true

    try {
      // Call your .NET API
      const res = await fetch('https://localhost:7057/api/Product')
      products.value = await res.json()
    } catch (err) {
      console.error('API error:', err)
    } finally {
      loading.value = false
    }
  }

  return {
    products,
    loading,
    fetchProducts
  }
}
import { defineNuxtPlugin } from 'nuxt/app'
import { defineCustomElement } from 'vue'


// Import your components
import ProductCard from '~/components/ProductCard.vue'
import BaseButton from '~/components/BaseButton.vue'
import RemotePage from '~/pages/RemotePage.vue'

// Convert Vue components → Web Components
const ProductCardElement = defineCustomElement(ProductCard)
const BaseButtonElement = defineCustomElement(BaseButton)
const RemotePageElement = defineCustomElement(RemotePage)

export default defineNuxtPlugin(() => {
  // Register custom elements (only once)
  if (!customElements.get('product-card')) {
    customElements.define('product-card', ProductCardElement)
  }

  if (!customElements.get('base-button')) {
    customElements.define('base-button', BaseButtonElement)
  }

  // ✅ NEW
  if (!customElements.get('remote-page')) {
    customElements.define('remote-page', RemotePageElement)
  }

})
import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { CartItem, Product } from '@/types'

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([])

  const itemCount = computed(() =>
    items.value.reduce((sum, item) => sum + item.quantity, 0)
  )

  const totalPrice = computed(() =>
    items.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
  )

  function inCart(productId: number) {
    return items.value.some((item) => item.id === productId)
  }

  function add(product: Product) {
    const existing = items.value.find((item) => item.id === product.id)
    if (existing) {
      existing.quantity++
    } else {
      items.value.push({ ...product, quantity: 1 })
    }
  }

  function remove(productId: number) {
    const index = items.value.findIndex((item) => item.id === productId)
    if (index !== -1) items.value.splice(index, 1)
  }

  return { items, itemCount, totalPrice, inCart, add, remove }
})

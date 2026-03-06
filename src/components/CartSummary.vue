<script setup lang="ts">
import { ShoppingBag, X } from 'lucide-vue-next'
import { useCartStore } from '@/stores/cart'
import Card from '@/components/ui/Card.vue'

const cart = useCartStore()
</script>

<template>
  <Card class="p-5 sticky top-6">
    <div class="flex items-center gap-2 mb-4">
      <ShoppingBag class="h-5 w-5 text-flipkart" />
      <h2 class="font-semibold text-gray-900">Cart</h2>
      <span
        v-if="cart.itemCount > 0"
        class="ml-auto inline-flex items-center rounded-full bg-flipkart px-2 py-0.5 text-xs font-semibold text-white"
      >
        {{ cart.itemCount }}
      </span>
    </div>

    <div v-if="cart.items.length === 0" class="text-sm text-gray-400 text-center py-6">
      Your cart is empty
    </div>

    <ul v-else class="space-y-2 mb-4">
      <li
        v-for="item in cart.items"
        :key="item.id"
        class="flex items-center justify-between text-sm"
      >
        <div class="flex-1 min-w-0">
          <p class="truncate text-gray-800 font-medium">{{ item.name }}</p>
          <p class="text-gray-400">x{{ item.quantity }} · ${{ (item.price * item.quantity).toFixed(2) }}</p>
        </div>
        <button
          class="ml-2 text-gray-400 hover:text-red-500 transition-colors cursor-pointer"
          @click="cart.remove(item.id)"
        >
          <X class="h-4 w-4" />
        </button>
      </li>
    </ul>

    <div v-if="cart.items.length > 0" class="border-t border-gray-100 pt-3 flex justify-between">
      <span class="font-semibold text-gray-900">Total</span>
      <span class="font-bold text-gray-900">${{ cart.totalPrice.toFixed(2) }}</span>
    </div>
  </Card>
</template>

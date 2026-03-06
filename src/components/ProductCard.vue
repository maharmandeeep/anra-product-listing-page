<script setup lang="ts">
import { ShoppingCart, Trash2 } from 'lucide-vue-next'
import Card from '@/components/ui/Card.vue'
import Button from '@/components/ui/Button.vue'
import { useCartStore } from '@/stores/cart'
import type { Product } from '@/types'

const props = defineProps<{ product: Product }>()
const cart = useCartStore()
</script>

<template>
  <Card class="flex flex-col p-5 gap-4 hover:shadow-md transition-shadow">
    <div class="flex-1">
      <span class="text-xs font-medium text-flipkart uppercase tracking-wide">
        {{ product.category }}
      </span>
      <h3 class="mt-1 text-gray-900 font-semibold leading-snug">{{ product.name }}</h3>
    </div>

    <div class="flex items-center justify-between gap-2">
      <span class="text-lg font-bold text-gray-900">${{ product.price.toFixed(2) }}</span>

      <Button
        v-if="!cart.inCart(product.id)"
        size="sm"
        @click="cart.add(product)"
      >
        <ShoppingCart class="h-4 w-4 mr-1.5" />
        Add
      </Button>
      
      <Button
        v-else
        size="sm"
        variant="destructive"
        @click="cart.remove(product.id)"
      >
        <Trash2 class="h-4 w-4 mr-1.5" />
        Remove
      </Button>
    </div>
  </Card>
</template>

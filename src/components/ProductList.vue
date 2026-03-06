<script setup lang="ts">
import type { Product } from '@/types'
import ProductCard from '@/components/ProductCard.vue'

defineProps<{ products: Product[] }>()
</script>

<template>
  <div v-if="products.length > 0" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
    <ProductCard v-for="product in products" :key="product.id" :product="product" />
  </div>

  <div v-else class="py-16 text-center text-gray-400">
    <p class="text-lg">No products match your search.</p>
  </div>
</template>

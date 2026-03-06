<script setup lang="ts">
import { computed, ref } from 'vue'
import productsData from '@/data/products.json'
import type { Product } from '@/types'
import SearchBar from '@/components/SearchBar.vue'
import CategoryFilter from '@/components/CategoryFilter.vue'
import ProductList from '@/components/ProductList.vue'
import CartSummary from '@/components/CartSummary.vue'

const products = productsData as Product[]

const search = ref('')
const selectedCategory = ref('All')

const categories = computed(() => [...new Set(products.map((p) => p.category))])

const filtered = computed(() => {
  return products.filter((p) => {
    const matchesCategory = selectedCategory.value === 'All' || p.category === selectedCategory.value
    const matchesSearch = p.name.toLowerCase().includes(search.value.toLowerCase().trim())
    return matchesCategory && matchesSearch
  })
})
</script>

<template>
  <div class="min-h-screen bg-gray-50">
    <header class="bg-white border-b border-gray-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-4">
        <h1 class="text-xl font-bold text-gray-900 shrink-0">Shop</h1>
        <div class="flex-1 max-w-sm">
          <SearchBar v-model="search" />
        </div>
      </div>
    </header>

    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="flex flex-col lg:flex-row gap-8">
        <div class="flex-1 min-w-0">
          <div class="mb-6">
            <CategoryFilter
              v-model="selectedCategory"
              :categories="categories"
            />
          </div>
          <p class="text-sm text-gray-500 mb-4">{{ filtered.length }} product{{ filtered.length !== 1 ? 's' : '' }}</p>
          <ProductList :products="filtered" />
        </div>

        <aside class="w-full lg:w-72 shrink-0">
          <CartSummary />
        </aside>
      </div>
    </main>
  </div>
</template>

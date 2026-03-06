<script setup lang="ts">
import { cn } from '@/lib/utils'

const selected = defineModel<string>({ required: true })

defineProps<{
  categories: string[]
}>()
</script>

<template>
  <div class="flex flex-wrap gap-2">
    <button
      v-for="cat in ['All', ...categories]"
      :key="cat"
      :class="
        cn(
          'rounded-full px-4 py-1.5 text-sm font-medium transition-colors cursor-pointer',
          selected === cat
            ? 'bg-flipkart text-white'
            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
        )
      "
      @click="selected = cat"
    >
      {{ cat }}
    </button>
  </div>
</template>

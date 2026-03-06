<script setup lang="ts">
import { cn } from '@/lib/utils'

const model = defineModel<string>()

defineProps<{
  placeholder?: string
  class?: string
}>()
</script>

<template>
  <input
    v-model="model"
    :placeholder="placeholder"
    :class="
      cn(
        'flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-flipkart focus:border-transparent',
        $props.class
      )
    "
  />
</template>

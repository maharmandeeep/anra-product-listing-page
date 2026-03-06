<script setup lang="ts">
import { computed } from 'vue'
import { cn } from '@/lib/utils'

const props = withDefaults(
  defineProps<{
    variant?: 'default' | 'outline' | 'ghost' | 'destructive'
    size?: 'sm' | 'md'
    class?: string
  }>(),
  { variant: 'default', size: 'md' }
)

const base =
  'inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer'

const variants: Record<string, string> = {
  default: 'bg-flipkart text-white hover:bg-flipkart-dark',
  outline: 'border border-gray-300 bg-white text-gray-700 hover:bg-gray-50',
  ghost: 'text-gray-700 hover:bg-gray-100',
  destructive: 'bg-red-500 text-white hover:bg-red-600',
}

const sizes: Record<string, string> = {
  sm: 'h-8 px-3 text-sm',
  md: 'h-10 px-4 text-sm',
}

const classes = computed(() =>
  cn(base, variants[props.variant], sizes[props.size], props.class)
)
</script>

<template>
  <button :class="classes">
    <slot />
  </button>
</template>

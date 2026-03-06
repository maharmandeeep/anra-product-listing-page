<script setup lang="ts">
import { Search } from 'lucide-vue-next'
import Input from '@/components/ui/Input.vue'

const model = defineModel<string>()
</script>

<template>
  <div class="relative">
    <Search class="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
    <Input v-model="model" placeholder="Search products..." class="pl-9" />
  </div>
</template>

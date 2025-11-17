<template>
  <div class="mb-16">
    <div class="card-base p-8">
      <div class="mb-6">
        <h2 class="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">{{ title }}</h2>
        <p class="text-gray-600 dark:text-gray-400">{{ description }}</p>
      </div>
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  title: string
  description?: string
}

defineProps<Props>()
</script>

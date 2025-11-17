<template>
  <fieldset :class="fieldsetClasses" :disabled="disabled">
    <legend v-if="legend" class="text-base font-semibold text-gray-900 dark:text-gray-100">
      {{ legend }}
    </legend>
    <p v-if="description" class="mt-1 text-sm text-gray-500 dark:text-gray-400">
      {{ description }}
    </p>
    <div class="mt-4 space-y-4">
      <slot />
    </div>
  </fieldset>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  legend?: string
  description?: string
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  disabled: false,
})

const fieldsetClasses = computed(() => {
  const base = [
    'rounded-lg border-2 p-6',
    'transition-all duration-200',
  ]

  const state = props.disabled
    ? 'border-gray-200 dark:border-gray-700 opacity-50'
    : 'border-gray-300 dark:border-gray-600'

  return [...base, state].join(' ')
})
</script>

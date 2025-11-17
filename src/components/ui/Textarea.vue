<template>
  <div class="w-full">
    <label
      v-if="label"
      :for="textareaId"
      class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
    >
      {{ label }}
      <span v-if="required" class="text-red-500 ml-1">*</span>
    </label>
    <textarea
      :id="textareaId"
      v-model="localValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :rows="rows"
      :class="textareaClasses"
      v-motion
      :initial="{ scale: 1 }"
      :focus-visible="{ scale: 1.01 }"
    />
    <p
      v-if="error"
      class="mt-2 text-sm text-red-600 dark:text-red-400"
    >
      {{ error }}
    </p>
    <p
      v-else-if="hint"
      class="mt-2 text-sm text-gray-500 dark:text-gray-400"
    >
      {{ hint }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Size } from './types'

interface Props {
  modelValue?: string
  label?: string
  placeholder?: string
  size?: Size
  rows?: number
  disabled?: boolean
  required?: boolean
  error?: string
  hint?: string
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  rows: 4,
  disabled: false,
  required: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const textareaId = computed(() => `textarea-${Math.random().toString(36).substring(2, 9)}`)

const localValue = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value as string),
})

const textareaClasses = computed(() => {
  const base = [
    'w-full',
    'border-2 rounded-lg',
    'transition-all duration-200',
    'focus:outline-none focus:ring-1 focus:ring-offset-1',
    'disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-gray-50 dark:disabled:bg-gray-800',
    'placeholder:text-gray-400 dark:placeholder:text-gray-500',
    'resize-y',
  ]

  const sizes = {
    sm: 'px-3 py-2 text-sm',
    md: 'px-4 py-2.5 text-base',
    lg: 'px-5 py-3 text-lg',
  }

  const state = props.error
    ? [
        'border-red-300 dark:border-red-700',
        'focus:border-red-500 focus:ring-red-500',
        'bg-red-50 dark:bg-red-900/10',
      ]
    : [
        'border-gray-300 dark:border-gray-600',
        'focus:border-tech-500 focus:ring-tech-500',
        'bg-white dark:bg-gray-800',
        'hover:border-gray-400 dark:hover:border-gray-500',
      ]

  const textColor = 'text-gray-900 dark:text-gray-100'

  return [
    ...base,
    sizes[props.size],
    ...state,
    textColor,
  ].filter(Boolean).join(' ')
})
</script>

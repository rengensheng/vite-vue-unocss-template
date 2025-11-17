<template>
  <div class="inline-flex items-center">
    <div class="relative">
      <input
        type="checkbox"
        v-model="localValue"
        :disabled="disabled"
        :class="checkboxInputClasses"
        class="sr-only"
      />
      <div
        @click="handleClick"
        :class="checkboxClasses"
      >
        <Check
          v-show="localValue"
          :class="iconClasses"
          v-motion
          :initial="{ scale: 0 }"
          :enter="{ scale: 1 }"
          :leave="{ scale: 0 }"
        />
      </div>
    </div>
    <label
      v-if="label"
      @click="handleClick"
      class="ml-3 text-sm font-medium text-gray-700 dark:text-gray-300 cursor-pointer select-none"
    >
      {{ label }}
    </label>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Check } from 'lucide-vue-next'
import type { Size } from './types'

interface Props {
  modelValue?: boolean
  label?: string
  disabled?: boolean
  size?: Size
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: false,
  disabled: false,
  size: 'md',
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

const localValue = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
})

const handleClick = () => {
  if (!props.disabled) {
    localValue.value = !localValue.value
  }
}

const sizes = {
  sm: 'h-4 w-4',
  md: 'h-5 w-5',
  lg: 'h-6 w-6',
}

const iconClasses = computed(() => {
  const iconSizes = {
    sm: 'h-3 w-3',
    md: 'h-4 w-4',
    lg: 'h-5 w-5',
  }
  return ['text-white', iconSizes[props.size]].join(' ')
})

const checkboxInputClasses = 'peer'

const checkboxClasses = computed(() => {
  const base = [
    'inline-flex items-center justify-center',
    'border-2 rounded-md',
    'transition-all duration-200',
    'focus:outline-none focus:ring-1 focus:ring-tech-500 focus:ring-offset-1',
    'disabled:opacity-50 disabled:cursor-not-allowed',
    'cursor-pointer',
  ]

  const state = localValue.value
    ? [
        'bg-gradient-to-r from-tech-500 to-primary-600',
        'border-tech-500',
      ]
    : [
        'bg-white dark:bg-gray-800',
        'border-gray-300 dark:border-gray-600',
        'hover:border-gray-400 dark:hover:border-gray-500',
      ]

  const disabledClasses = props.disabled ? 'opacity-50 cursor-not-allowed' : ''

  return [
    ...base,
    sizes[props.size],
    ...state,
    disabledClasses,
  ].filter(Boolean).join(' ')
})
</script>

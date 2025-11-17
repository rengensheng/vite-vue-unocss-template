<template>
  <div class="w-full">
    <label
      v-if="label"
      :for="inputId"
      class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
    >
      {{ label }}
      <span v-if="required" class="text-red-500 ml-1">*</span>
    </label>
    <div class="relative">
      <div
        v-if="leftIcon"
        class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none z-10"
      >
        <component :is="leftIcon" :class="iconClasses" />
      </div>
      <input
        :id="inputId"
        v-model="localValue"
        :type="type"
        :placeholder="placeholder"
        :disabled="disabled"
        :class="inputClasses"
      />
      <div
        v-if="rightIcon"
        class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none z-10"
      >
        <component :is="rightIcon" :class="iconClasses" />
      </div>
    </div>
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
import { computed, type Component } from 'vue'
import type { Size } from './types'

interface Props {
  modelValue?: string | number
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search'
  label?: string
  placeholder?: string
  size?: Size
  disabled?: boolean
  required?: boolean
  error?: string
  hint?: string
  leftIcon?: Component
  rightIcon?: Component
}

const props = withDefaults(defineProps<Props>(), {
  type: 'text',
  size: 'md',
  disabled: false,
  required: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: string | number]
}>()

const inputId = computed(() => `input-${Math.random().toString(36).substring(2, 9)}`)

const localValue = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value as string | number),
})

const iconClasses = computed(() => {
  const sizes = {
    sm: 'h-4 w-4',
    md: 'h-5 w-5',
    lg: 'h-6 w-6',
  }
  return sizes[props.size]
})

const inputClasses = computed(() => {
  const base = [
    'w-full',
    'border-2 rounded-lg',
    'transition-all duration-200',
    'focus:outline-none focus:ring-1 focus:ring-offset-1',
    'disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-gray-50 dark:disabled:bg-gray-800',
    'placeholder:text-gray-400 dark:placeholder:text-gray-500',
  ]

  // 尺寸
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-5 py-3 text-lg',
  }

  // Icon padding
  const paddingLeft = props.leftIcon ? 'pl-10' : ''
  const paddingRight = props.rightIcon ? 'pr-10' : ''

  // 状态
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
    paddingLeft,
    paddingRight,
    ...state,
    textColor,
  ].filter(Boolean).join(' ')
})
</script>

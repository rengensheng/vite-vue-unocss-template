<template>
  <button
    :class="buttonClasses"
    :disabled="disabled || loading"
    v-motion
    :initial="{ scale: 1 }"
    :hover="{ scale: (disabled || loading) ? 1 : 1.02 }"
    :tap="{ scale: (disabled || loading) ? 1 : 0.98 }"
  >
    <component
      v-if="leftIcon"
      :is="leftIcon"
      :class="iconClasses"
    />
    <slot />
    <component
      v-if="rightIcon"
      :is="rightIcon"
      :class="iconClasses"
    />
    <span
      v-if="loading"
      class="ml-2 inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
    />
  </button>
</template>

<script setup lang="ts">
import { computed, type Component } from 'vue'
import type { Size, Variant } from './types'

interface Props {
  variant?: Variant
  size?: Size
  disabled?: boolean
  loading?: boolean
  leftIcon?: Component
  rightIcon?: Component
  fullWidth?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  disabled: false,
  loading: false,
  fullWidth: false,
})

const buttonClasses = computed(() => {
  const base = [
    'inline-flex items-center justify-center gap-2',
    'font-medium transition-all duration-200',
    'focus:outline-none focus:ring-1 focus:ring-offset-1',
    'disabled:opacity-50 disabled:cursor-not-allowed',
    'relative overflow-hidden',
  ]

  // 尺寸
  const sizes = {
    sm: 'px-3 py-1.5 text-sm rounded-md',
    md: 'px-4 py-2 text-base rounded-lg',
    lg: 'px-6 py-3 text-lg rounded-xl',
  }

  // 变体
  const variants = {
    primary: [
      'bg-gradient-to-r from-tech-500 to-primary-600',
      'text-white shadow-md',
      'hover:from-tech-600 hover:to-primary-700',
      'hover:shadow-lg',
      'focus:ring-tech-500',
      'dark:from-tech-600 dark:to-primary-700',
    ],
    secondary: [
      'bg-gradient-to-r from-gray-100 to-gray-200',
      'text-gray-900 shadow-sm',
      'hover:from-gray-200 hover:to-gray-300',
      'focus:ring-gray-500',
      'dark:from-gray-700 dark:to-gray-600',
      'dark:text-white',
    ],
    outline: [
      'border-2 border-tech-500',
      'text-tech-600 bg-transparent',
      'hover:bg-tech-50',
      'focus:ring-tech-500',
      'dark:border-tech-400 dark:text-tech-400',
      'dark:hover:bg-tech-900/20',
    ],
    ghost: [
      'text-gray-700 bg-transparent',
      'hover:bg-gray-100',
      'focus:ring-gray-500',
      'dark:text-gray-300',
      'dark:hover:bg-gray-800',
    ],
    danger: [
      'bg-gradient-to-r from-red-500 to-red-600',
      'text-white shadow-md',
      'hover:from-red-600 hover:to-red-700',
      'hover:shadow-lg',
      'focus:ring-red-500',
    ],
  }

  const width = props.fullWidth ? 'w-full' : ''

  return [
    ...base,
    sizes[props.size],
    ...variants[props.variant],
    width,
  ].filter(Boolean).join(' ')
})

const iconClasses = computed(() => {
  const sizes = {
    sm: 'h-4 w-4',
    md: 'h-5 w-5',
    lg: 'h-6 w-6',
  }
  return sizes[props.size]
})
</script>

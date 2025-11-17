<template>
  <HeadlessMenuItem v-slot="{ active }">
    <button
      :class="itemClasses(active)"
      :disabled="disabled"
      @click="handleClick"
    >
      <component v-if="icon" :is="icon" class="h-5 w-5" />
      <span class="flex-1 text-left">{{ label }}</span>
      <span v-if="shortcut" class="text-xs text-gray-400">{{ shortcut }}</span>
    </button>
  </HeadlessMenuItem>
</template>

<script setup lang="ts">
import { type Component } from 'vue'
import { MenuItem as HeadlessMenuItem } from '@headlessui/vue'

interface Props {
  label: string
  icon?: Component
  shortcut?: string
  disabled?: boolean
  variant?: 'default' | 'danger'
}

const props = withDefaults(defineProps<Props>(), {
  disabled: false,
  variant: 'default',
})

const emit = defineEmits<{
  click: []
}>()

const handleClick = () => {
  if (!props.disabled) {
    emit('click')
  }
}

const itemClasses = (active: boolean) => {
  const base = [
    'group flex w-full items-center gap-3',
    'px-4 py-2 text-sm',
    'transition-colors duration-150',
  ]

  const state = active
    ? props.variant === 'danger'
      ? 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400'
      : 'bg-tech-50 dark:bg-tech-900/20 text-tech-900 dark:text-tech-100'
    : props.variant === 'danger'
      ? 'text-red-600 dark:text-red-400'
      : 'text-gray-700 dark:text-gray-200'

  const disabledClass = props.disabled ? 'opacity-50 cursor-not-allowed' : ''

  return [...base, state, disabledClass].filter(Boolean).join(' ')
}
</script>

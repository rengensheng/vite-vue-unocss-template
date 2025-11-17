<template>
  <HeadlessSwitch
    v-model="localValue"
    :class="switchClasses"
    :disabled="disabled"
  >
    <span class="sr-only">{{ label }}</span>
    <span
      aria-hidden="true"
      :class="toggleClasses"
    />
  </HeadlessSwitch>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Switch as HeadlessSwitch } from '@headlessui/vue'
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

const sizes = {
  sm: { width: 'w-9', height: 'h-5', toggle: 'h-4 w-4', translateX: 'translate-x-4' },
  md: { width: 'w-11', height: 'h-6', toggle: 'h-5 w-5', translateX: 'translate-x-5' },
  lg: { width: 'w-14', height: 'h-7', toggle: 'h-6 w-6', translateX: 'translate-x-7' },
}

const switchClasses = computed(() => {
  const base = [
    'relative inline-flex items-center rounded-full',
    'transition-colors duration-200 ease-in-out',
    'focus:outline-none focus:ring-2 focus:ring-tech-500 focus:ring-offset-2',
    'disabled:opacity-50 disabled:cursor-not-allowed',
    'cursor-pointer',
  ]

  const colorClasses = localValue.value
    ? 'bg-gradient-to-r from-tech-500 to-primary-600'
    : 'bg-gray-200 dark:bg-gray-700'

  return [
    ...base,
    sizes[props.size].width,
    sizes[props.size].height,
    colorClasses,
  ].join(' ')
})

const toggleClasses = computed(() => {
  const base = [
    'inline-block rounded-full bg-white shadow-lg',
    'transform transition-transform duration-200 ease-in-out',
    'pointer-events-none',
  ]

  const sizeClass = sizes[props.size].toggle
  const translateClass = localValue.value ? sizes[props.size].translateX : 'translate-x-0.5'

  return [
    ...base,
    sizeClass,
    translateClass,
  ].join(' ')
})
</script>

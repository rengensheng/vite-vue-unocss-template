<template>
  <HeadlessPopover class="relative">
    <HeadlessPopoverButton :class="buttonClasses">
      <slot name="trigger">
        <span>Open Popover</span>
      </slot>
    </HeadlessPopoverButton>

    <transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 translate-y-1"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 translate-y-1"
    >
      <HeadlessPopoverPanel :class="panelClasses">
        <slot />
      </HeadlessPopoverPanel>
    </transition>
  </HeadlessPopover>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import {
  Popover as HeadlessPopover,
  PopoverButton as HeadlessPopoverButton,
  PopoverPanel as HeadlessPopoverPanel,
} from '@headlessui/vue'

interface Props {
  align?: 'left' | 'center' | 'right'
  width?: 'sm' | 'md' | 'lg' | 'xl'
}

const props = withDefaults(defineProps<Props>(), {
  align: 'center',
  width: 'md',
})

const buttonClasses = computed(() => {
  return [
    'inline-flex items-center justify-center gap-2',
    'px-4 py-2 text-sm font-medium',
    'text-gray-700 dark:text-gray-200',
    'bg-white dark:bg-gray-800',
    'border-2 border-gray-300 dark:border-gray-600',
    'rounded-lg',
    'hover:bg-gray-50 dark:hover:bg-gray-700',
    'focus:outline-none focus:ring-1 focus:ring-tech-500 focus:ring-offset-1',
    'transition-all duration-200',
  ].join(' ')
})

const panelClasses = computed(() => {
  const alignment = {
    left: 'left-0',
    center: 'left-1/2 -translate-x-1/2',
    right: 'right-0',
  }

  const widths = {
    sm: 'w-64',
    md: 'w-80',
    lg: 'w-96',
    xl: 'w-[28rem]',
  }

  return [
    'absolute z-50 mt-3',
    alignment[props.align],
    widths[props.width],
    'rounded-xl',
    'bg-white dark:bg-gray-800',
    'border-2 border-gray-200 dark:border-gray-700',
    'shadow-xl',
    'p-4',
  ].join(' ')
})
</script>

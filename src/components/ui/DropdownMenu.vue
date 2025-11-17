<template>
  <HeadlessMenu as="div" class="relative inline-block text-left">
    <div>
      <HeadlessMenuButton :class="buttonClasses">
        <slot name="trigger">
          <span>Options</span>
          <ChevronDown class="h-4 w-4 text-gray-500 dark:text-gray-400 transition-transform ui-open:rotate-180" aria-hidden="true" />
        </slot>
      </HeadlessMenuButton>
    </div>

    <transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 scale-95"
      enter-to-class="opacity-100 scale-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 scale-100"
      leave-to-class="opacity-0 scale-95"
    >
      <HeadlessMenuItems :class="menuItemsClasses">
        <slot />
      </HeadlessMenuItems>
    </transition>
  </HeadlessMenu>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import {
  Menu as HeadlessMenu,
  MenuButton as HeadlessMenuButton,
  MenuItems as HeadlessMenuItems,
} from '@headlessui/vue'
import { ChevronDown } from 'lucide-vue-next'

interface Props {
  align?: 'left' | 'right'
}

const props = withDefaults(defineProps<Props>(), {
  align: 'right',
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

const menuItemsClasses = computed(() => {
  const alignment = props.align === 'right' ? 'right-0' : 'left-0'

  return [
    'absolute z-50 mt-2 w-56',
    alignment,
    'origin-top-right',
    'rounded-lg',
    'bg-white dark:bg-gray-800',
    'border-2 border-gray-200 dark:border-gray-700',
    'shadow-lg',
    'focus:outline-none',
    'py-1',
  ].join(' ')
})
</script>

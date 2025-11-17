<template>
  <HeadlessDisclosure v-slot="{ open }">
    <HeadlessDisclosureButton :class="buttonClasses">
      <slot name="trigger" :open="open">
        <span class="font-medium">{{ title }}</span>
        <ChevronDown
          :class="[
            'h-5 w-5 text-gray-500 dark:text-gray-400 transition-transform duration-200',
            open ? 'rotate-180' : '',
          ]"
        />
      </slot>
    </HeadlessDisclosureButton>
    <transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-1"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-1"
    >
      <HeadlessDisclosurePanel :class="panelClasses">
        <slot />
      </HeadlessDisclosurePanel>
    </transition>
  </HeadlessDisclosure>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import {
  Disclosure as HeadlessDisclosure,
  DisclosureButton as HeadlessDisclosureButton,
  DisclosurePanel as HeadlessDisclosurePanel,
} from '@headlessui/vue'
import { ChevronDown } from 'lucide-vue-next'

interface Props {
  title?: string
  variant?: 'default' | 'bordered'
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'default',
})

const buttonClasses = computed(() => {
  const base = [
    'flex w-full items-center justify-between',
    'px-4 py-3',
    'text-left text-gray-900 dark:text-gray-100',
    'hover:bg-gray-50 dark:hover:bg-gray-800',
    'focus:outline-none focus:ring-1 focus:ring-tech-500',
    'transition-all duration-200',
  ]

  const variants = {
    default: 'rounded-lg',
    bordered: 'rounded-lg border-2 border-gray-300 dark:border-gray-600',
  }

  return [
    ...base,
    variants[props.variant],
  ].join(' ')
})

const panelClasses = computed(() => {
  return [
    'px-4 py-3',
    'text-sm text-gray-600 dark:text-gray-400',
  ].join(' ')
})
</script>

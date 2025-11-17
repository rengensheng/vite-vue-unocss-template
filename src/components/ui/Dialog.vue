<template>
  <HeadlessTransitionRoot appear :show="isOpen" as="template">
    <HeadlessDialog as="div" @close="closeDialog" class="relative z-50">
      <HeadlessTransitionChild
        as="template"
        enter="duration-300 ease-out"
        enter-from="opacity-0"
        enter-to="opacity-100"
        leave="duration-200 ease-in"
        leave-from="opacity-100"
        leave-to="opacity-0"
      >
        <div class="fixed inset-0 bg-black/30 backdrop-blur-sm" />
      </HeadlessTransitionChild>

      <div class="fixed inset-0 overflow-y-auto">
        <div class="flex min-h-full items-center justify-center p-4 text-center">
          <HeadlessTransitionChild
            as="template"
            enter="duration-300 ease-out"
            enter-from="opacity-0 scale-95"
            enter-to="opacity-100 scale-100"
            leave="duration-200 ease-in"
            leave-from="opacity-100 scale-100"
            leave-to="opacity-0 scale-95"
          >
            <HeadlessDialogPanel :class="dialogClasses">
              <div v-if="title || $slots.header" class="mb-4">
                <HeadlessDialogTitle
                  v-if="title"
                  as="h3"
                  class="text-xl font-semibold text-gray-900 dark:text-gray-100"
                >
                  {{ title }}
                </HeadlessDialogTitle>
                <slot name="header" />
              </div>

              <HeadlessDescription v-if="description" class="text-sm text-gray-500 dark:text-gray-400 mb-4">
                {{ description }}
              </HeadlessDescription>

              <div class="mt-4">
                <slot />
              </div>

              <div v-if="$slots.footer" class="mt-6 flex justify-end gap-3">
                <slot name="footer" />
              </div>

              <button
                v-if="showClose"
                @click="closeDialog"
                class="absolute right-4 top-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
              >
                <X class="h-5 w-5" />
              </button>
            </HeadlessDialogPanel>
          </HeadlessTransitionChild>
        </div>
      </div>
    </HeadlessDialog>
  </HeadlessTransitionRoot>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import {
  Dialog as HeadlessDialog,
  DialogPanel as HeadlessDialogPanel,
  DialogTitle as HeadlessDialogTitle,
  DialogDescription as HeadlessDescription,
  TransitionRoot as HeadlessTransitionRoot,
  TransitionChild as HeadlessTransitionChild,
} from '@headlessui/vue'
import { X } from 'lucide-vue-next'
import type { Size } from './types'

interface Props {
  isOpen: boolean
  title?: string
  description?: string
  size?: Size | 'xl' | '2xl' | 'full'
  showClose?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  showClose: true,
})

const emit = defineEmits<{
  'update:isOpen': [value: boolean]
  close: []
}>()

const closeDialog = () => {
  emit('update:isOpen', false)
  emit('close')
}

const dialogClasses = computed(() => {
  const base = [
    'relative w-full',
    'transform overflow-hidden rounded-2xl',
    'bg-white dark:bg-gray-800',
    'p-6 text-left align-middle',
    'shadow-xl transition-all',
  ]

  const sizes = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
    '2xl': 'max-w-2xl',
    full: 'max-w-full mx-4',
  }

  return [...base, sizes[props.size]].join(' ')
})
</script>

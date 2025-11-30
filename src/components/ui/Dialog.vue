<script setup lang="ts">
import {
  Dialog as HeadlessDialog,
  DialogPanel,
  DialogTitle,
  DialogDescription,
  TransitionRoot,
  TransitionChild,
} from '@headlessui/vue'

type Size = 'sm' | 'md' | 'lg' | 'xl' | 'full'

interface Props {
  open?: boolean
  size?: Size
  title?: string
  description?: string
  closable?: boolean
  closeOnOverlay?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  open: false,
  size: 'md',
  closable: true,
  closeOnOverlay: true,
})

const emit = defineEmits<{
  'update:open': [value: boolean]
  close: []
}>()

function handleClose() {
  if (props.closable) {
    emit('update:open', false)
    emit('close')
  }
}

function handleOverlayClick() {
  if (props.closeOnOverlay) {
    handleClose()
  }
}
</script>

<template>
  <TransitionRoot :show="open" as="template">
    <HeadlessDialog class="ui-dialog" @close="handleOverlayClick">
      <TransitionChild
        as="template"
        enter="ui-dialog__overlay--enter"
        enter-from="ui-dialog__overlay--enter-from"
        enter-to="ui-dialog__overlay--enter-to"
        leave="ui-dialog__overlay--leave"
        leave-from="ui-dialog__overlay--leave-from"
        leave-to="ui-dialog__overlay--leave-to"
      >
        <div class="ui-dialog__overlay" />
      </TransitionChild>

      <div class="ui-dialog__container">
        <TransitionChild
          as="template"
          enter="ui-dialog__panel--enter"
          enter-from="ui-dialog__panel--enter-from"
          enter-to="ui-dialog__panel--enter-to"
          leave="ui-dialog__panel--leave"
          leave-from="ui-dialog__panel--leave-from"
          leave-to="ui-dialog__panel--leave-to"
        >
          <DialogPanel class="ui-dialog__panel" :class="`ui-dialog__panel--${size}`">
            <div v-if="title || $slots.header || closable" class="ui-dialog__header">
              <div class="ui-dialog__header-content">
                <slot name="header">
                  <DialogTitle v-if="title" class="ui-dialog__title">
                    {{ title }}
                  </DialogTitle>
                  <DialogDescription v-if="description" class="ui-dialog__description">
                    {{ description }}
                  </DialogDescription>
                </slot>
              </div>

              <button
                v-if="closable"
                type="button"
                class="ui-dialog__close"
                aria-label="Close dialog"
                @click="handleClose"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M18 6L6 18M6 6l12 12" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </button>
            </div>

            <div class="ui-dialog__body">
              <slot />
            </div>

            <div v-if="$slots.footer" class="ui-dialog__footer">
              <slot name="footer" />
            </div>
          </DialogPanel>
        </TransitionChild>
      </div>
    </HeadlessDialog>
  </TransitionRoot>
</template>

<style>
.ui-dialog {
  position: fixed;
  inset: 0;
  z-index: var(--z-modal);
  overflow-y: auto;
}

.ui-dialog__overlay {
  position: fixed;
  inset: 0;
  background-color: var(--color-overlay);
}

.ui-dialog__overlay--enter {
  transition: opacity var(--duration-slow) var(--ease-out);
}

.ui-dialog__overlay--enter-from {
  opacity: 0;
}

.ui-dialog__overlay--enter-to {
  opacity: 1;
}

.ui-dialog__overlay--leave {
  transition: opacity var(--duration-normal) var(--ease-in);
}

.ui-dialog__overlay--leave-from {
  opacity: 1;
}

.ui-dialog__overlay--leave-to {
  opacity: 0;
}

.ui-dialog__container {
  display: flex;
  min-height: 100%;
  align-items: center;
  justify-content: center;
  padding: var(--space-4);
}

.ui-dialog__panel {
  position: relative;
  width: 100%;
  max-height: calc(100vh - var(--space-8));
  overflow: hidden;
  background-color: var(--color-surface);
  border-radius: var(--radius-2xl);
  box-shadow: var(--shadow-2xl);
  display: flex;
  flex-direction: column;
}

.ui-dialog__panel--enter {
  transition:
    opacity var(--duration-slow) var(--ease-out),
    transform var(--duration-slow) var(--ease-out);
}

.ui-dialog__panel--enter-from {
  opacity: 0;
  transform: scale(0.95) translateY(10px);
}

.ui-dialog__panel--enter-to {
  opacity: 1;
  transform: scale(1) translateY(0);
}

.ui-dialog__panel--leave {
  transition:
    opacity var(--duration-normal) var(--ease-in),
    transform var(--duration-normal) var(--ease-in);
}

.ui-dialog__panel--leave-from {
  opacity: 1;
  transform: scale(1) translateY(0);
}

.ui-dialog__panel--leave-to {
  opacity: 0;
  transform: scale(0.95) translateY(10px);
}

/* Sizes */
.ui-dialog__panel--sm {
  max-width: 400px;
}

.ui-dialog__panel--md {
  max-width: 500px;
}

.ui-dialog__panel--lg {
  max-width: 640px;
}

.ui-dialog__panel--xl {
  max-width: 800px;
}

.ui-dialog__panel--full {
  max-width: calc(100vw - var(--space-8));
  max-height: calc(100vh - var(--space-8));
}

.ui-dialog__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-4);
  padding: var(--space-6);
  padding-bottom: 0;
}

.ui-dialog__header-content {
  flex: 1;
  min-width: 0;
}

.ui-dialog__title {
  font-size: var(--text-xl);
  font-weight: var(--font-semibold);
  color: var(--color-text-primary);
  margin: 0;
  line-height: var(--leading-tight);
}

.ui-dialog__description {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  margin: var(--space-2) 0 0 0;
  line-height: var(--leading-relaxed);
}

.ui-dialog__close {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  padding: 0;
  border: none;
  background-color: transparent;
  color: var(--color-text-tertiary);
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition:
    background-color var(--duration-fast) var(--ease-out),
    color var(--duration-fast) var(--ease-out);
}

.ui-dialog__close:hover {
  background-color: var(--color-surface-hover);
  color: var(--color-text-primary);
}

.ui-dialog__close:focus-visible {
  outline: none;
  box-shadow: 0 0 0 3px var(--color-focus-ring);
}

.ui-dialog__close svg {
  width: 20px;
  height: 20px;
}

.ui-dialog__body {
  flex: 1;
  overflow-y: auto;
  padding: var(--space-6);
}

.ui-dialog__footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--space-3);
  padding: var(--space-4) var(--space-6);
  border-top: 1px solid var(--color-border);
  background-color: var(--color-surface-hover);
}
</style>

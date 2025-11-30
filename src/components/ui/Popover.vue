<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  Popover as HeadlessPopover,
  PopoverButton,
  PopoverPanel,
} from '@headlessui/vue'
import type { Placement } from './types'

interface Props {
  placement?: Placement
  offset?: number
}

const props = withDefaults(defineProps<Props>(), {
  placement: 'bottom',
  offset: 8,
})

const triggerRef = ref<HTMLElement | null>(null)
const panelRef = ref<HTMLElement | null>(null)

const positionStyles = computed(() => {
  const styles: Record<string, string> = {}

  switch (props.placement) {
    case 'top':
      styles.bottom = '100%'
      styles.left = '50%'
      styles.transform = 'translateX(-50%)'
      styles.marginBottom = `${props.offset}px`
      break
    case 'top-start':
      styles.bottom = '100%'
      styles.left = '0'
      styles.marginBottom = `${props.offset}px`
      break
    case 'top-end':
      styles.bottom = '100%'
      styles.right = '0'
      styles.marginBottom = `${props.offset}px`
      break
    case 'bottom':
      styles.top = '100%'
      styles.left = '50%'
      styles.transform = 'translateX(-50%)'
      styles.marginTop = `${props.offset}px`
      break
    case 'bottom-start':
      styles.top = '100%'
      styles.left = '0'
      styles.marginTop = `${props.offset}px`
      break
    case 'bottom-end':
      styles.top = '100%'
      styles.right = '0'
      styles.marginTop = `${props.offset}px`
      break
    case 'left':
      styles.right = '100%'
      styles.top = '50%'
      styles.transform = 'translateY(-50%)'
      styles.marginRight = `${props.offset}px`
      break
    case 'left-start':
      styles.right = '100%'
      styles.top = '0'
      styles.marginRight = `${props.offset}px`
      break
    case 'left-end':
      styles.right = '100%'
      styles.bottom = '0'
      styles.marginRight = `${props.offset}px`
      break
    case 'right':
      styles.left = '100%'
      styles.top = '50%'
      styles.transform = 'translateY(-50%)'
      styles.marginLeft = `${props.offset}px`
      break
    case 'right-start':
      styles.left = '100%'
      styles.top = '0'
      styles.marginLeft = `${props.offset}px`
      break
    case 'right-end':
      styles.left = '100%'
      styles.bottom = '0'
      styles.marginLeft = `${props.offset}px`
      break
  }

  return styles
})

const animationClass = computed(() => {
  if (props.placement.startsWith('top')) return 'ui-popover__panel--from-bottom'
  if (props.placement.startsWith('bottom')) return 'ui-popover__panel--from-top'
  if (props.placement.startsWith('left')) return 'ui-popover__panel--from-right'
  if (props.placement.startsWith('right')) return 'ui-popover__panel--from-left'
  return 'ui-popover__panel--from-top'
})
</script>

<template>
  <HeadlessPopover v-slot="{ open }" class="ui-popover">
    <PopoverButton ref="triggerRef" as="template">
      <slot name="trigger" :open="open" />
    </PopoverButton>

    <Transition
      enter-active-class="ui-popover__panel--enter"
      enter-from-class="ui-popover__panel--enter-from"
      enter-to-class="ui-popover__panel--enter-to"
      leave-active-class="ui-popover__panel--leave"
      leave-from-class="ui-popover__panel--leave-from"
      leave-to-class="ui-popover__panel--leave-to"
    >
      <PopoverPanel
        ref="panelRef"
        class="ui-popover__panel"
        :class="animationClass"
        :style="positionStyles"
      >
        <slot :open="open" />
      </PopoverPanel>
    </Transition>
  </HeadlessPopover>
</template>

<style>
.ui-popover {
  position: relative;
  display: inline-block;
}

.ui-popover__panel {
  position: absolute;
  z-index: var(--z-popover);
  min-width: 200px;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-xl);
  padding: var(--space-4);
}

/* Animation states */
.ui-popover__panel--enter {
  transition:
    opacity var(--duration-normal) var(--ease-out),
    transform var(--duration-normal) var(--ease-out);
}

.ui-popover__panel--leave {
  transition:
    opacity var(--duration-fast) var(--ease-in),
    transform var(--duration-fast) var(--ease-in);
}

.ui-popover__panel--enter-from,
.ui-popover__panel--leave-to {
  opacity: 0;
}

.ui-popover__panel--enter-to,
.ui-popover__panel--leave-from {
  opacity: 1;
}

/* Direction-specific animations */
.ui-popover__panel--from-top.ui-popover__panel--enter-from,
.ui-popover__panel--from-top.ui-popover__panel--leave-to {
  transform: translateX(-50%) translateY(-8px);
}

.ui-popover__panel--from-bottom.ui-popover__panel--enter-from,
.ui-popover__panel--from-bottom.ui-popover__panel--leave-to {
  transform: translateX(-50%) translateY(8px);
}

.ui-popover__panel--from-left.ui-popover__panel--enter-from,
.ui-popover__panel--from-left.ui-popover__panel--leave-to {
  transform: translateY(-50%) translateX(-8px);
}

.ui-popover__panel--from-right.ui-popover__panel--enter-from,
.ui-popover__panel--from-right.ui-popover__panel--leave-to {
  transform: translateY(-50%) translateX(8px);
}
</style>

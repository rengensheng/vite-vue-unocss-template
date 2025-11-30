<script setup lang="ts">
import { computed } from 'vue'
import { Menu, MenuButton, MenuItems } from '@headlessui/vue'

type Placement = 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end'

interface Props {
  placement?: Placement
  offset?: number
}

const props = withDefaults(defineProps<Props>(), {
  placement: 'bottom-start',
  offset: 4,
})

const positionStyles = computed(() => {
  const styles: Record<string, string> = {}

  switch (props.placement) {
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
  }

  return styles
})

const animationOrigin = computed(() => {
  if (props.placement.startsWith('top')) return 'bottom'
  return 'top'
})
</script>

<template>
  <Menu v-slot="{ open }" as="div" class="ui-dropdown">
    <MenuButton as="template">
      <slot name="trigger" :open="open" />
    </MenuButton>

    <Transition
      enter-active-class="ui-dropdown__menu--enter"
      enter-from-class="ui-dropdown__menu--enter-from"
      enter-to-class="ui-dropdown__menu--enter-to"
      leave-active-class="ui-dropdown__menu--leave"
      leave-from-class="ui-dropdown__menu--leave-from"
      leave-to-class="ui-dropdown__menu--leave-to"
    >
      <MenuItems
        class="ui-dropdown__menu"
        :class="`ui-dropdown__menu--origin-${animationOrigin}`"
        :style="positionStyles"
      >
        <slot />
      </MenuItems>
    </Transition>
  </Menu>
</template>

<style>
.ui-dropdown {
  position: relative;
  display: inline-block;
}

.ui-dropdown__menu {
  position: absolute;
  z-index: var(--z-dropdown);
  min-width: 180px;
  max-height: 320px;
  overflow-y: auto;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-lg);
  padding: var(--space-1);
  outline: none;
}

/* Animation */
.ui-dropdown__menu--enter {
  transition:
    opacity var(--duration-fast) var(--ease-out),
    transform var(--duration-fast) var(--ease-out);
}

.ui-dropdown__menu--leave {
  transition:
    opacity var(--duration-fast) var(--ease-in),
    transform var(--duration-fast) var(--ease-in);
}

.ui-dropdown__menu--enter-from,
.ui-dropdown__menu--leave-to {
  opacity: 0;
}

.ui-dropdown__menu--enter-to,
.ui-dropdown__menu--leave-from {
  opacity: 1;
}

.ui-dropdown__menu--origin-top.ui-dropdown__menu--enter-from,
.ui-dropdown__menu--origin-top.ui-dropdown__menu--leave-to {
  transform: scale(0.95) translateY(-4px);
}

.ui-dropdown__menu--origin-top.ui-dropdown__menu--enter-to,
.ui-dropdown__menu--origin-top.ui-dropdown__menu--leave-from {
  transform: scale(1) translateY(0);
}

.ui-dropdown__menu--origin-bottom.ui-dropdown__menu--enter-from,
.ui-dropdown__menu--origin-bottom.ui-dropdown__menu--leave-to {
  transform: scale(0.95) translateY(4px);
}

.ui-dropdown__menu--origin-bottom.ui-dropdown__menu--enter-to,
.ui-dropdown__menu--origin-bottom.ui-dropdown__menu--leave-from {
  transform: scale(1) translateY(0);
}
</style>

<script setup lang="ts">
import {
  Disclosure as HeadlessDisclosure,
  DisclosureButton,
  DisclosurePanel,
} from '@headlessui/vue'

interface Props {
  defaultOpen?: boolean
}

withDefaults(defineProps<Props>(), {
  defaultOpen: false,
})
</script>

<template>
  <HeadlessDisclosure v-slot="{ open }" :default-open="defaultOpen" as="div" class="ui-disclosure">
    <DisclosureButton class="ui-disclosure__button">
      <slot name="trigger" :open="open">
        <span class="ui-disclosure__title">
          <slot name="title" />
        </span>
        <svg
          class="ui-disclosure__icon"
          :class="{ 'ui-disclosure__icon--open': open }"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        >
          <path d="M19 9l-7 7-7-7" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </slot>
    </DisclosureButton>

    <Transition
      enter-active-class="ui-disclosure__panel--enter"
      enter-from-class="ui-disclosure__panel--enter-from"
      enter-to-class="ui-disclosure__panel--enter-to"
      leave-active-class="ui-disclosure__panel--leave"
      leave-from-class="ui-disclosure__panel--leave-from"
      leave-to-class="ui-disclosure__panel--leave-to"
    >
      <DisclosurePanel class="ui-disclosure__panel">
        <slot :open="open" />
      </DisclosurePanel>
    </Transition>
  </HeadlessDisclosure>
</template>

<style>
.ui-disclosure {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  background-color: var(--color-surface);
  overflow: hidden;
}

.ui-disclosure + .ui-disclosure {
  margin-top: var(--space-2);
}

.ui-disclosure__button {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: var(--space-4);
  border: none;
  background-color: transparent;
  color: var(--color-text-primary);
  font-family: var(--font-family);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  text-align: left;
  cursor: pointer;
  transition: background-color var(--duration-fast) var(--ease-out);
}

.ui-disclosure__button:hover {
  background-color: var(--color-surface-hover);
}

.ui-disclosure__button:focus-visible {
  outline: none;
  box-shadow: inset 0 0 0 2px var(--color-focus-ring);
}

.ui-disclosure__title {
  flex: 1;
}

.ui-disclosure__icon {
  flex-shrink: 0;
  width: var(--icon-md);
  height: var(--icon-md);
  color: var(--color-text-tertiary);
  transition: transform var(--duration-normal) var(--ease-out);
}

.ui-disclosure__icon--open {
  transform: rotate(180deg);
}

.ui-disclosure__panel {
  padding: 0 var(--space-4) var(--space-4);
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  line-height: var(--leading-relaxed);
  overflow: hidden;
}

/* Animation */
.ui-disclosure__panel--enter {
  transition:
    opacity var(--duration-normal) var(--ease-out),
    max-height var(--duration-normal) var(--ease-out);
}

.ui-disclosure__panel--leave {
  transition:
    opacity var(--duration-fast) var(--ease-in),
    max-height var(--duration-fast) var(--ease-in);
}

.ui-disclosure__panel--enter-from,
.ui-disclosure__panel--leave-to {
  opacity: 0;
  max-height: 0;
}

.ui-disclosure__panel--enter-to,
.ui-disclosure__panel--leave-from {
  opacity: 1;
  max-height: 500px;
}
</style>

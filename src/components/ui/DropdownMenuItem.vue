<script setup lang="ts">
import { MenuItem } from '@headlessui/vue'

interface Props {
  disabled?: boolean
  danger?: boolean
}

withDefaults(defineProps<Props>(), {
  disabled: false,
  danger: false,
})

defineEmits<{
  click: [event: MouseEvent]
}>()
</script>

<template>
  <MenuItem v-slot="{ active, disabled: isDisabled }" :disabled="disabled">
    <button
      class="ui-dropdown-item"
      :class="{
        'ui-dropdown-item--active': active,
        'ui-dropdown-item--disabled': isDisabled,
        'ui-dropdown-item--danger': danger,
      }"
      :disabled="isDisabled"
      @click="$emit('click', $event)"
    >
      <span v-if="$slots.icon" class="ui-dropdown-item__icon">
        <slot name="icon" />
      </span>
      <span class="ui-dropdown-item__content">
        <slot />
      </span>
      <span v-if="$slots.shortcut" class="ui-dropdown-item__shortcut">
        <slot name="shortcut" />
      </span>
    </button>
  </MenuItem>
</template>

<style>
.ui-dropdown-item {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  width: 100%;
  padding: var(--space-2) var(--space-3);
  border: none;
  background-color: transparent;
  color: var(--color-text-primary);
  font-family: var(--font-family);
  font-size: var(--text-sm);
  text-align: left;
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition:
    background-color var(--duration-fast) var(--ease-out),
    color var(--duration-fast) var(--ease-out);
}

.ui-dropdown-item--active {
  background-color: var(--color-surface-hover);
}

.ui-dropdown-item--disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.ui-dropdown-item--danger {
  color: var(--color-danger);
}

.ui-dropdown-item--danger.ui-dropdown-item--active {
  background-color: var(--color-danger-light);
}

.ui-dropdown-item__icon {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--icon-md);
  height: var(--icon-md);
  color: var(--color-text-secondary);
}

.ui-dropdown-item--danger .ui-dropdown-item__icon {
  color: var(--color-danger);
}

.ui-dropdown-item__content {
  flex: 1;
  min-width: 0;
}

.ui-dropdown-item__shortcut {
  flex-shrink: 0;
  font-size: var(--text-xs);
  color: var(--color-text-tertiary);
  font-family: monospace;
}
</style>

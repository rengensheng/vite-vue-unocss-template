<script setup lang="ts">
import { Switch as HeadlessSwitch, SwitchGroup, SwitchLabel, SwitchDescription } from '@headlessui/vue'
import type { Size } from './types'

interface Props {
  modelValue?: boolean
  label?: string
  description?: string
  disabled?: boolean
  size?: Size
}

withDefaults(defineProps<Props>(), {
  modelValue: false,
  disabled: false,
  size: 'md',
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  change: [value: boolean]
}>()

function handleChange(value: boolean) {
  emit('update:modelValue', value)
  emit('change', value)
}
</script>

<template>
  <SwitchGroup
    as="div"
    class="ui-switch-group"
    :class="[
      `ui-switch-group--${size}`,
      {
        'ui-switch-group--disabled': disabled,
      },
    ]"
  >
    <HeadlessSwitch
      :model-value="modelValue"
      :disabled="disabled"
      class="ui-switch"
      :class="{
        'ui-switch--checked': modelValue,
      }"
      @update:model-value="handleChange"
    >
      <span class="ui-switch__thumb" />
    </HeadlessSwitch>

    <div v-if="label || description || $slots.default" class="ui-switch__content">
      <SwitchLabel v-if="label || $slots.default" class="ui-switch__label">
        <slot>{{ label }}</slot>
      </SwitchLabel>
      <SwitchDescription v-if="description" class="ui-switch__description">
        {{ description }}
      </SwitchDescription>
    </div>
  </SwitchGroup>
</template>

<style>
.ui-switch-group {
  display: inline-flex;
  align-items: flex-start;
  gap: var(--space-3);
}

.ui-switch-group--disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.ui-switch {
  position: relative;
  display: inline-flex;
  flex-shrink: 0;
  border: none;
  padding: 2px;
  background-color: var(--color-border);
  border-radius: var(--radius-full);
  cursor: pointer;
  transition:
    background-color var(--duration-normal) var(--ease-out),
    box-shadow var(--duration-fast) var(--ease-out);
}

.ui-switch:focus-visible {
  outline: none;
  box-shadow: 0 0 0 3px var(--color-focus-ring);
}

.ui-switch:disabled {
  cursor: not-allowed;
}

.ui-switch--checked {
  background-color: var(--color-primary);
}

.ui-switch--checked:hover:not(:disabled) {
  background-color: var(--color-primary-hover);
}

.ui-switch__thumb {
  display: block;
  background-color: var(--color-surface);
  border-radius: var(--radius-full);
  box-shadow: var(--shadow-md);
  transition: transform var(--duration-normal) var(--ease-out);
}

/* Sizes */
.ui-switch-group--sm .ui-switch {
  width: 36px;
  height: 20px;
}

.ui-switch-group--sm .ui-switch__thumb {
  width: 16px;
  height: 16px;
}

.ui-switch-group--sm .ui-switch--checked .ui-switch__thumb {
  transform: translateX(16px);
}

.ui-switch-group--md .ui-switch {
  width: 44px;
  height: 24px;
}

.ui-switch-group--md .ui-switch__thumb {
  width: 20px;
  height: 20px;
}

.ui-switch-group--md .ui-switch--checked .ui-switch__thumb {
  transform: translateX(20px);
}

.ui-switch-group--lg .ui-switch {
  width: 52px;
  height: 28px;
}

.ui-switch-group--lg .ui-switch__thumb {
  width: 24px;
  height: 24px;
}

.ui-switch-group--lg .ui-switch--checked .ui-switch__thumb {
  transform: translateX(24px);
}

/* Content */
.ui-switch__content {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}

.ui-switch__label {
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--color-text-primary);
  line-height: var(--leading-snug);
  cursor: pointer;
}

.ui-switch-group--disabled .ui-switch__label {
  cursor: not-allowed;
}

.ui-switch-group--sm .ui-switch__label {
  font-size: var(--text-xs);
}

.ui-switch-group--lg .ui-switch__label {
  font-size: var(--text-base);
}

.ui-switch__description {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  line-height: var(--leading-normal);
}

.ui-switch-group--lg .ui-switch__description {
  font-size: var(--text-sm);
}
</style>

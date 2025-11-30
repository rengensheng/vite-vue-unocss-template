<script setup lang="ts">
import { computed } from 'vue'
import type { Size } from './types'

interface Props {
  modelValue?: boolean
  indeterminate?: boolean
  label?: string
  description?: string
  disabled?: boolean
  size?: Size
  id?: string
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: false,
  indeterminate: false,
  disabled: false,
  size: 'md',
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  change: [value: boolean]
}>()

const inputId = computed(() => props.id || `checkbox-${Math.random().toString(36).slice(2, 9)}`)

function handleChange(event: Event) {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.checked)
  emit('change', target.checked)
}
</script>

<template>
  <label
    class="ui-checkbox"
    :class="[
      `ui-checkbox--${size}`,
      {
        'ui-checkbox--disabled': disabled,
        'ui-checkbox--checked': modelValue,
        'ui-checkbox--indeterminate': indeterminate,
      },
    ]"
  >
    <input
      :id="inputId"
      type="checkbox"
      :checked="modelValue"
      :indeterminate="indeterminate"
      :disabled="disabled"
      class="ui-checkbox__input"
      @change="handleChange"
    />

    <span class="ui-checkbox__box">
      <svg v-if="modelValue && !indeterminate" class="ui-checkbox__icon" viewBox="0 0 24 24" fill="none">
        <path
          d="M5 13l4 4L19 7"
          stroke="currentColor"
          stroke-width="2.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
      <svg v-else-if="indeterminate" class="ui-checkbox__icon" viewBox="0 0 24 24" fill="none">
        <path d="M6 12h12" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" />
      </svg>
    </span>

    <span v-if="label || description || $slots.default" class="ui-checkbox__content">
      <span v-if="label || $slots.default" class="ui-checkbox__label">
        <slot>{{ label }}</slot>
      </span>
      <span v-if="description" class="ui-checkbox__description">{{ description }}</span>
    </span>
  </label>
</template>

<style>
.ui-checkbox {
  display: inline-flex;
  align-items: flex-start;
  gap: var(--space-3);
  cursor: pointer;
  user-select: none;
  position: relative;
}

.ui-checkbox--disabled {
  cursor: not-allowed;
  opacity: 0.5;
}

.ui-checkbox__input {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.ui-checkbox__box {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--color-surface);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-md);
  transition:
    background-color var(--duration-fast) var(--ease-out),
    border-color var(--duration-fast) var(--ease-out),
    box-shadow var(--duration-fast) var(--ease-out),
    transform var(--duration-fast) var(--ease-bounce);
}

.ui-checkbox:hover:not(.ui-checkbox--disabled) .ui-checkbox__box {
  border-color: var(--color-border-hover);
}

.ui-checkbox__input:focus-visible + .ui-checkbox__box {
  box-shadow: 0 0 0 3px var(--color-focus-ring);
}

.ui-checkbox--checked .ui-checkbox__box,
.ui-checkbox--indeterminate .ui-checkbox__box {
  background-color: var(--color-primary);
  border-color: var(--color-primary);
}

.ui-checkbox--checked:hover:not(.ui-checkbox--disabled) .ui-checkbox__box,
.ui-checkbox--indeterminate:hover:not(.ui-checkbox--disabled) .ui-checkbox__box {
  background-color: var(--color-primary-hover);
  border-color: var(--color-primary-hover);
}

.ui-checkbox:active:not(.ui-checkbox--disabled) .ui-checkbox__box {
  transform: scale(0.92);
}

.ui-checkbox__icon {
  color: var(--color-text-on-primary);
  animation: ui-scale-in var(--duration-fast) var(--ease-bounce);
}

/* Sizes */
.ui-checkbox--sm .ui-checkbox__box {
  width: 16px;
  height: 16px;
}

.ui-checkbox--sm .ui-checkbox__icon {
  width: 12px;
  height: 12px;
}

.ui-checkbox--md .ui-checkbox__box {
  width: 20px;
  height: 20px;
}

.ui-checkbox--md .ui-checkbox__icon {
  width: 14px;
  height: 14px;
}

.ui-checkbox--lg .ui-checkbox__box {
  width: 24px;
  height: 24px;
}

.ui-checkbox--lg .ui-checkbox__icon {
  width: 16px;
  height: 16px;
}

/* Content */
.ui-checkbox__content {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  padding-top: 1px;
}

.ui-checkbox__label {
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--color-text-primary);
  line-height: var(--leading-snug);
}

.ui-checkbox--sm .ui-checkbox__label {
  font-size: var(--text-xs);
}

.ui-checkbox--lg .ui-checkbox__label {
  font-size: var(--text-base);
}

.ui-checkbox__description {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  line-height: var(--leading-normal);
}

.ui-checkbox--lg .ui-checkbox__description {
  font-size: var(--text-sm);
}
</style>

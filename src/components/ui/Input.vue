<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Size, InputVariant } from './types'

interface Props {
  modelValue?: string | number
  type?: string
  placeholder?: string
  label?: string
  hint?: string
  error?: string
  size?: Size
  variant?: InputVariant
  disabled?: boolean
  readonly?: boolean
  required?: boolean
  clearable?: boolean
  id?: string
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: '',
  type: 'text',
  placeholder: '',
  size: 'md',
  variant: 'default',
  disabled: false,
  readonly: false,
  required: false,
  clearable: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: string | number]
  focus: [event: FocusEvent]
  blur: [event: FocusEvent]
  input: [event: Event]
  clear: []
}>()

const inputRef = ref<HTMLInputElement | null>(null)
const isFocused = ref(false)

const inputId = computed(() => props.id || `input-${Math.random().toString(36).slice(2, 9)}`)

const hasValue = computed(() => {
  return props.modelValue !== '' && props.modelValue !== undefined && props.modelValue !== null
})

function handleInput(event: Event) {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.value)
  emit('input', event)
}

function handleFocus(event: FocusEvent) {
  isFocused.value = true
  emit('focus', event)
}

function handleBlur(event: FocusEvent) {
  isFocused.value = false
  emit('blur', event)
}

function handleClear() {
  emit('update:modelValue', '')
  emit('clear')
  inputRef.value?.focus()
}

function focus() {
  inputRef.value?.focus()
}

function blur() {
  inputRef.value?.blur()
}

defineExpose({ focus, blur, inputRef })
</script>

<template>
  <div
    class="ui-input-wrapper"
    :class="[
      `ui-input-wrapper--${size}`,
      `ui-input-wrapper--${variant}`,
      {
        'ui-input-wrapper--focused': isFocused,
        'ui-input-wrapper--disabled': disabled,
        'ui-input-wrapper--error': error,
        'ui-input-wrapper--has-value': hasValue,
      },
    ]"
  >
    <label v-if="label" :for="inputId" class="ui-input-label">
      {{ label }}
      <span v-if="required" class="ui-input-required">*</span>
    </label>

    <div class="ui-input-container">
      <div v-if="$slots.prefix" class="ui-input-prefix">
        <slot name="prefix" />
      </div>

      <input
        :id="inputId"
        ref="inputRef"
        :type="type"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :readonly="readonly"
        :required="required"
        class="ui-input"
        @input="handleInput"
        @focus="handleFocus"
        @blur="handleBlur"
      />

      <button
        v-if="clearable && hasValue && !disabled && !readonly"
        type="button"
        class="ui-input-clear"
        tabindex="-1"
        @click="handleClear"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M18 6L6 18M6 6l12 12" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </button>

      <div v-if="$slots.suffix" class="ui-input-suffix">
        <slot name="suffix" />
      </div>
    </div>

    <p v-if="error" class="ui-input-error">{{ error }}</p>
    <p v-else-if="hint" class="ui-input-hint">{{ hint }}</p>
  </div>
</template>

<style>
.ui-input-wrapper {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  width: 100%;
}

.ui-input-label {
  display: block;
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--color-text-primary);
  margin-bottom: var(--space-1);
}

.ui-input-required {
  color: var(--color-danger);
  margin-left: var(--space-1);
}

.ui-input-container {
  display: flex;
  align-items: center;
  position: relative;
  border-radius: var(--radius-lg);
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  transition:
    border-color var(--duration-fast) var(--ease-out),
    box-shadow var(--duration-fast) var(--ease-out),
    background-color var(--duration-fast) var(--ease-out);
}

.ui-input-container:hover:not(.ui-input-wrapper--disabled .ui-input-container) {
  border-color: var(--color-border-hover);
}

.ui-input-wrapper--focused .ui-input-container {
  border-color: var(--color-border-focus);
  box-shadow: 0 0 0 3px var(--color-focus-ring);
}

.ui-input-wrapper--error .ui-input-container {
  border-color: var(--color-danger);
}

.ui-input-wrapper--error.ui-input-wrapper--focused .ui-input-container {
  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.2);
}

.ui-input-wrapper--disabled .ui-input-container {
  background-color: var(--color-surface-hover);
  cursor: not-allowed;
}

.ui-input {
  flex: 1;
  width: 100%;
  border: none;
  background: transparent;
  color: var(--color-text-primary);
  font-family: var(--font-family);
  outline: none;
}

.ui-input::placeholder {
  color: var(--color-text-tertiary);
}

.ui-input:disabled {
  cursor: not-allowed;
  color: var(--color-text-disabled);
}

/* Sizes */
.ui-input-wrapper--sm .ui-input-container {
  height: var(--input-height-sm);
}

.ui-input-wrapper--sm .ui-input {
  padding: 0 var(--space-3);
  font-size: var(--text-sm);
}

.ui-input-wrapper--md .ui-input-container {
  height: var(--input-height-md);
}

.ui-input-wrapper--md .ui-input {
  padding: 0 var(--space-3);
  font-size: var(--text-sm);
}

.ui-input-wrapper--lg .ui-input-container {
  height: var(--input-height-lg);
}

.ui-input-wrapper--lg .ui-input {
  padding: 0 var(--space-4);
  font-size: var(--text-base);
}

/* Variant: Filled */
.ui-input-wrapper--filled .ui-input-container {
  background-color: var(--color-surface-hover);
  border-color: transparent;
}

.ui-input-wrapper--filled .ui-input-container:hover {
  background-color: var(--color-surface-active);
}

.ui-input-wrapper--filled.ui-input-wrapper--focused .ui-input-container {
  background-color: var(--color-surface);
  border-color: var(--color-border-focus);
}

/* Variant: Underline */
.ui-input-wrapper--underline .ui-input-container {
  border-radius: 0;
  border: none;
  border-bottom: 2px solid var(--color-border);
  background-color: transparent;
}

.ui-input-wrapper--underline .ui-input-container:hover {
  border-bottom-color: var(--color-border-hover);
}

.ui-input-wrapper--underline.ui-input-wrapper--focused .ui-input-container {
  border-bottom-color: var(--color-border-focus);
  box-shadow: none;
}

/* Prefix & Suffix */
.ui-input-prefix,
.ui-input-suffix {
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-text-tertiary);
  flex-shrink: 0;
}

.ui-input-prefix {
  padding-left: var(--space-3);
}

.ui-input-suffix {
  padding-right: var(--space-3);
}

.ui-input-prefix + .ui-input {
  padding-left: var(--space-2);
}

/* Clear button */
.ui-input-clear {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  margin-right: var(--space-2);
  padding: 0;
  border: none;
  background: var(--color-surface-hover);
  color: var(--color-text-tertiary);
  border-radius: var(--radius-full);
  cursor: pointer;
  transition:
    background-color var(--duration-fast) var(--ease-out),
    color var(--duration-fast) var(--ease-out);
}

.ui-input-clear:hover {
  background-color: var(--color-surface-active);
  color: var(--color-text-secondary);
}

.ui-input-clear svg {
  width: 12px;
  height: 12px;
}

/* Hint & Error */
.ui-input-hint,
.ui-input-error {
  font-size: var(--text-xs);
  margin-top: var(--space-1);
}

.ui-input-hint {
  color: var(--color-text-tertiary);
}

.ui-input-error {
  color: var(--color-danger);
}
</style>

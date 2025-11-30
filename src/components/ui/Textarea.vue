<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Size, InputVariant } from './types'

interface Props {
  modelValue?: string
  placeholder?: string
  label?: string
  hint?: string
  error?: string
  size?: Size
  variant?: InputVariant
  disabled?: boolean
  readonly?: boolean
  required?: boolean
  rows?: number
  maxRows?: number
  autoResize?: boolean
  maxLength?: number
  showCount?: boolean
  id?: string
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: '',
  placeholder: '',
  size: 'md',
  variant: 'default',
  disabled: false,
  readonly: false,
  required: false,
  rows: 3,
  autoResize: false,
  showCount: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  focus: [event: FocusEvent]
  blur: [event: FocusEvent]
  input: [event: Event]
}>()

const textareaRef = ref<HTMLTextAreaElement | null>(null)
const isFocused = ref(false)

const inputId = computed(() => props.id || `textarea-${Math.random().toString(36).slice(2, 9)}`)

const charCount = computed(() => props.modelValue?.length || 0)

function handleInput(event: Event) {
  const target = event.target as HTMLTextAreaElement
  emit('update:modelValue', target.value)
  emit('input', event)

  if (props.autoResize) {
    adjustHeight()
  }
}

function handleFocus(event: FocusEvent) {
  isFocused.value = true
  emit('focus', event)
}

function handleBlur(event: FocusEvent) {
  isFocused.value = false
  emit('blur', event)
}

function adjustHeight() {
  const textarea = textareaRef.value
  if (!textarea) return

  textarea.style.height = 'auto'
  const scrollHeight = textarea.scrollHeight

  if (props.maxRows) {
    const lineHeight = parseInt(getComputedStyle(textarea).lineHeight)
    const maxHeight = lineHeight * props.maxRows
    textarea.style.height = `${Math.min(scrollHeight, maxHeight)}px`
  } else {
    textarea.style.height = `${scrollHeight}px`
  }
}

function focus() {
  textareaRef.value?.focus()
}

function blur() {
  textareaRef.value?.blur()
}

defineExpose({ focus, blur, textareaRef })
</script>

<template>
  <div
    class="ui-textarea-wrapper"
    :class="[
      `ui-textarea-wrapper--${size}`,
      `ui-textarea-wrapper--${variant}`,
      {
        'ui-textarea-wrapper--focused': isFocused,
        'ui-textarea-wrapper--disabled': disabled,
        'ui-textarea-wrapper--error': error,
      },
    ]"
  >
    <label v-if="label" :for="inputId" class="ui-textarea-label">
      {{ label }}
      <span v-if="required" class="ui-textarea-required">*</span>
    </label>

    <div class="ui-textarea-container">
      <textarea
        :id="inputId"
        ref="textareaRef"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :readonly="readonly"
        :required="required"
        :rows="rows"
        :maxlength="maxLength"
        class="ui-textarea"
        @input="handleInput"
        @focus="handleFocus"
        @blur="handleBlur"
      />
    </div>

    <div class="ui-textarea-footer">
      <p v-if="error" class="ui-textarea-error">{{ error }}</p>
      <p v-else-if="hint" class="ui-textarea-hint">{{ hint }}</p>
      <span v-else />

      <span v-if="showCount" class="ui-textarea-count">
        {{ charCount }}<template v-if="maxLength">/{{ maxLength }}</template>
      </span>
    </div>
  </div>
</template>

<style>
.ui-textarea-wrapper {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  width: 100%;
}

.ui-textarea-label {
  display: block;
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--color-text-primary);
  margin-bottom: var(--space-1);
}

.ui-textarea-required {
  color: var(--color-danger);
  margin-left: var(--space-1);
}

.ui-textarea-container {
  position: relative;
  border-radius: var(--radius-lg);
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  transition:
    border-color var(--duration-fast) var(--ease-out),
    box-shadow var(--duration-fast) var(--ease-out),
    background-color var(--duration-fast) var(--ease-out);
}

.ui-textarea-container:hover:not(.ui-textarea-wrapper--disabled .ui-textarea-container) {
  border-color: var(--color-border-hover);
}

.ui-textarea-wrapper--focused .ui-textarea-container {
  border-color: var(--color-border-focus);
  box-shadow: 0 0 0 3px var(--color-focus-ring);
}

.ui-textarea-wrapper--error .ui-textarea-container {
  border-color: var(--color-danger);
}

.ui-textarea-wrapper--error.ui-textarea-wrapper--focused .ui-textarea-container {
  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.2);
}

.ui-textarea-wrapper--disabled .ui-textarea-container {
  background-color: var(--color-surface-hover);
  cursor: not-allowed;
}

.ui-textarea {
  width: 100%;
  border: none;
  background: transparent;
  color: var(--color-text-primary);
  font-family: var(--font-family);
  outline: none;
  resize: vertical;
  line-height: var(--leading-normal);
}

.ui-textarea::placeholder {
  color: var(--color-text-tertiary);
}

.ui-textarea:disabled {
  cursor: not-allowed;
  color: var(--color-text-disabled);
  resize: none;
}

/* Sizes */
.ui-textarea-wrapper--sm .ui-textarea {
  padding: var(--space-2) var(--space-3);
  font-size: var(--text-sm);
}

.ui-textarea-wrapper--md .ui-textarea {
  padding: var(--space-3);
  font-size: var(--text-sm);
}

.ui-textarea-wrapper--lg .ui-textarea {
  padding: var(--space-4);
  font-size: var(--text-base);
}

/* Variant: Filled */
.ui-textarea-wrapper--filled .ui-textarea-container {
  background-color: var(--color-surface-hover);
  border-color: transparent;
}

.ui-textarea-wrapper--filled .ui-textarea-container:hover {
  background-color: var(--color-surface-active);
}

.ui-textarea-wrapper--filled.ui-textarea-wrapper--focused .ui-textarea-container {
  background-color: var(--color-surface);
  border-color: var(--color-border-focus);
}

/* Variant: Underline */
.ui-textarea-wrapper--underline .ui-textarea-container {
  border-radius: 0;
  border: none;
  border-bottom: 2px solid var(--color-border);
  background-color: transparent;
}

.ui-textarea-wrapper--underline .ui-textarea-container:hover {
  border-bottom-color: var(--color-border-hover);
}

.ui-textarea-wrapper--underline.ui-textarea-wrapper--focused .ui-textarea-container {
  border-bottom-color: var(--color-border-focus);
  box-shadow: none;
}

/* Footer */
.ui-textarea-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  min-height: var(--space-4);
}

.ui-textarea-hint,
.ui-textarea-error {
  font-size: var(--text-xs);
  margin: 0;
}

.ui-textarea-hint {
  color: var(--color-text-tertiary);
}

.ui-textarea-error {
  color: var(--color-danger);
}

.ui-textarea-count {
  font-size: var(--text-xs);
  color: var(--color-text-tertiary);
  margin-left: auto;
}
</style>

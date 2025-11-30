<script setup lang="ts">
import { ref } from 'vue'
import type { Size, Variant } from './types'

interface Props {
  variant?: Variant
  size?: Size
  disabled?: boolean
  loading?: boolean
  block?: boolean
  icon?: boolean
  type?: 'button' | 'submit' | 'reset'
  ripple?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  disabled: false,
  loading: false,
  block: false,
  icon: false,
  type: 'button',
  ripple: true,
})

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

const buttonRef = ref<HTMLButtonElement | null>(null)

function createRipple(event: MouseEvent) {
  if (!props.ripple || props.disabled || props.loading) return

  const button = buttonRef.value
  if (!button) return

  // 创建水波纹元素
  const ripple = document.createElement('span')
  ripple.className = 'ui-button__ripple'

  // 计算水波纹大小（取按钮宽高的较大值）
  const diameter = Math.max(button.clientWidth, button.clientHeight)
  const radius = diameter / 2

  // 获取点击位置相对于按钮的坐标
  const rect = button.getBoundingClientRect()
  const x = event.clientX - rect.left - radius
  const y = event.clientY - rect.top - radius

  // 设置水波纹样式
  ripple.style.width = ripple.style.height = `${diameter}px`
  ripple.style.left = `${x}px`
  ripple.style.top = `${y}px`

  // 移除已存在的水波纹（如果有的话）
  const existingRipple = button.querySelector('.ui-button__ripple')
  if (existingRipple) {
    existingRipple.remove()
  }

  // 添加水波纹到按钮
  button.appendChild(ripple)

  // 动画结束后移除水波纹
  ripple.addEventListener('animationend', () => {
    ripple.remove()
  })
}

function handleClick(event: MouseEvent) {
  createRipple(event)
  emit('click', event)
}
</script>

<template>
  <button
    ref="buttonRef"
    :type="type"
    class="ui-button"
    :class="[
      `ui-button--${variant}`,
      `ui-button--${size}`,
      {
        'ui-button--block': block,
        'ui-button--icon': icon,
        'ui-button--loading': loading,
        'ui-button--ripple': ripple,
      },
    ]"
    :disabled="disabled || loading"
    @click="handleClick"
  >
    <span v-if="loading" class="ui-button__spinner">
      <svg class="ui-button__spinner-icon" viewBox="0 0 24 24" fill="none">
        <circle
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          stroke-width="3"
          stroke-linecap="round"
          stroke-dasharray="32"
          stroke-dashoffset="32"
        />
      </svg>
    </span>
    <span class="ui-button__content" :class="{ 'ui-button__content--hidden': loading }">
      <slot />
    </span>
  </button>
</template>

<style>
.ui-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  font-family: var(--font-family);
  font-weight: var(--font-medium);
  border: 1px solid transparent;
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition:
    background-color var(--duration-fast) var(--ease-out),
    border-color var(--duration-fast) var(--ease-out),
    color var(--duration-fast) var(--ease-out),
    box-shadow var(--duration-fast) var(--ease-out),
    transform var(--duration-fast) var(--ease-out);
  position: relative;
  white-space: nowrap;
  user-select: none;
  outline: none;
  overflow: hidden;
}

.ui-button:focus-visible {
  box-shadow: 0 0 0 3px var(--color-focus-ring);
}

.ui-button:active:not(:disabled) {
  transform: scale(0.98);
}

.ui-button:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}

/* Ripple Effect */
.ui-button__ripple {
  position: absolute;
  border-radius: 50%;
  transform: scale(0);
  animation: ui-ripple-effect 600ms cubic-bezier(0.4, 0, 0.2, 1);
  pointer-events: none;
}

/* Ripple colors based on variant */
.ui-button--primary .ui-button__ripple,
.ui-button--secondary .ui-button__ripple,
.ui-button--danger .ui-button__ripple,
.ui-button--success .ui-button__ripple,
.ui-button--warning .ui-button__ripple {
  background-color: rgba(255, 255, 255, 0.35);
}

.ui-button--outline .ui-button__ripple,
.ui-button--ghost .ui-button__ripple {
  background-color: var(--color-primary-light);
}

@keyframes ui-ripple-effect {
  0% {
    transform: scale(0);
    opacity: 1;
  }
  100% {
    transform: scale(4);
    opacity: 0;
  }
}

/* Sizes */
.ui-button--sm {
  height: var(--btn-height-sm);
  padding: 0 var(--space-3);
  font-size: var(--text-sm);
}

.ui-button--md {
  height: var(--btn-height-md);
  padding: 0 var(--space-4);
  font-size: var(--text-sm);
}

.ui-button--lg {
  height: var(--btn-height-lg);
  padding: 0 var(--space-6);
  font-size: var(--text-base);
}

/* Icon button */
.ui-button--icon.ui-button--sm {
  width: var(--btn-height-sm);
  padding: 0;
}

.ui-button--icon.ui-button--md {
  width: var(--btn-height-md);
  padding: 0;
}

.ui-button--icon.ui-button--lg {
  width: var(--btn-height-lg);
  padding: 0;
}

/* Block */
.ui-button--block {
  width: 100%;
}

/* Variants */
.ui-button--primary {
  background-color: var(--color-primary);
  color: var(--color-text-on-primary);
}

.ui-button--primary:hover:not(:disabled) {
  background-color: var(--color-primary-hover);
}

.ui-button--primary:active:not(:disabled) {
  background-color: var(--color-primary-active);
}

.ui-button--secondary {
  background-color: var(--color-secondary);
  color: var(--color-text-on-primary);
}

.ui-button--secondary:hover:not(:disabled) {
  background-color: var(--color-secondary-hover);
}

.ui-button--secondary:active:not(:disabled) {
  background-color: var(--color-secondary-active);
}

.ui-button--outline {
  background-color: transparent;
  border-color: var(--color-border);
  color: var(--color-text-primary);
}

.ui-button--outline:hover:not(:disabled) {
  background-color: var(--color-surface-hover);
  border-color: var(--color-border-hover);
}

.ui-button--outline:active:not(:disabled) {
  background-color: var(--color-surface-active);
}

.ui-button--ghost {
  background-color: transparent;
  color: var(--color-text-primary);
}

.ui-button--ghost:hover:not(:disabled) {
  background-color: var(--color-surface-hover);
}

.ui-button--ghost:active:not(:disabled) {
  background-color: var(--color-surface-active);
}

.ui-button--danger {
  background-color: var(--color-danger);
  color: var(--color-text-inverse);
}

.ui-button--danger:hover:not(:disabled) {
  background-color: var(--color-danger-hover);
}

.ui-button--danger:focus-visible {
  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.4);
}

.ui-button--success {
  background-color: var(--color-success);
  color: var(--color-text-inverse);
}

.ui-button--success:hover:not(:disabled) {
  background-color: var(--color-success-hover);
}

.ui-button--success:focus-visible {
  box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.4);
}

.ui-button--warning {
  background-color: var(--color-warning);
  color: var(--color-text-inverse);
}

.ui-button--warning:hover:not(:disabled) {
  background-color: var(--color-warning-hover);
}

.ui-button--warning:focus-visible {
  box-shadow: 0 0 0 3px rgba(245, 158, 11, 0.4);
}

/* Loading state */
.ui-button--loading {
  pointer-events: none;
}

.ui-button__spinner {
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
}

.ui-button__spinner-icon {
  width: 1.25em;
  height: 1.25em;
  animation: ui-spin 1s linear infinite;
}

.ui-button__content {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  transition: opacity var(--duration-fast) var(--ease-out);
}

.ui-button__content--hidden {
  opacity: 0;
}
</style>

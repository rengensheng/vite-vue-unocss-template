<script setup lang="ts">
import { TransitionRoot, TransitionChild } from '@headlessui/vue'
import { computed } from 'vue'

type TransitionType =
  | 'fade'
  | 'scale'
  | 'slide-up'
  | 'slide-down'
  | 'slide-left'
  | 'slide-right'
  | 'scale-fade'
  | 'slide-fade'

interface Props {
  show?: boolean
  appear?: boolean
  type?: TransitionType
  duration?: 'fast' | 'normal' | 'slow'
  as?: string
}

const props = withDefaults(defineProps<Props>(), {
  show: true,
  appear: false,
  type: 'fade',
  duration: 'normal',
  as: 'div',
})

const transitionClasses = computed(() => {
  const prefix = `ui-transition--${props.type}`
  const speed = `ui-transition--${props.duration}`

  return {
    enter: `${prefix}-enter ${speed}`,
    enterFrom: `${prefix}-enter-from`,
    enterTo: `${prefix}-enter-to`,
    leave: `${prefix}-leave ${speed}`,
    leaveFrom: `${prefix}-leave-from`,
    leaveTo: `${prefix}-leave-to`,
  }
})
</script>

<template>
  <TransitionRoot
    :show="show"
    :appear="appear"
    :as="as"
    :enter="transitionClasses.enter"
    :enter-from="transitionClasses.enterFrom"
    :enter-to="transitionClasses.enterTo"
    :leave="transitionClasses.leave"
    :leave-from="transitionClasses.leaveFrom"
    :leave-to="transitionClasses.leaveTo"
  >
    <slot />
  </TransitionRoot>
</template>

<style>
/* Duration classes */
.ui-transition--fast {
  transition-duration: var(--duration-fast);
}

.ui-transition--normal {
  transition-duration: var(--duration-normal);
}

.ui-transition--slow {
  transition-duration: var(--duration-slow);
}

/* Fade */
.ui-transition--fade-enter,
.ui-transition--fade-leave {
  transition-property: opacity;
  transition-timing-function: var(--ease-out);
}

.ui-transition--fade-leave {
  transition-timing-function: var(--ease-in);
}

.ui-transition--fade-enter-from,
.ui-transition--fade-leave-to {
  opacity: 0;
}

.ui-transition--fade-enter-to,
.ui-transition--fade-leave-from {
  opacity: 1;
}

/* Scale */
.ui-transition--scale-enter,
.ui-transition--scale-leave {
  transition-property: opacity, transform;
  transition-timing-function: var(--ease-out);
}

.ui-transition--scale-leave {
  transition-timing-function: var(--ease-in);
}

.ui-transition--scale-enter-from,
.ui-transition--scale-leave-to {
  opacity: 0;
  transform: scale(0.95);
}

.ui-transition--scale-enter-to,
.ui-transition--scale-leave-from {
  opacity: 1;
  transform: scale(1);
}

/* Slide Up */
.ui-transition--slide-up-enter,
.ui-transition--slide-up-leave {
  transition-property: opacity, transform;
  transition-timing-function: var(--ease-out);
}

.ui-transition--slide-up-leave {
  transition-timing-function: var(--ease-in);
}

.ui-transition--slide-up-enter-from,
.ui-transition--slide-up-leave-to {
  opacity: 0;
  transform: translateY(16px);
}

.ui-transition--slide-up-enter-to,
.ui-transition--slide-up-leave-from {
  opacity: 1;
  transform: translateY(0);
}

/* Slide Down */
.ui-transition--slide-down-enter,
.ui-transition--slide-down-leave {
  transition-property: opacity, transform;
  transition-timing-function: var(--ease-out);
}

.ui-transition--slide-down-leave {
  transition-timing-function: var(--ease-in);
}

.ui-transition--slide-down-enter-from,
.ui-transition--slide-down-leave-to {
  opacity: 0;
  transform: translateY(-16px);
}

.ui-transition--slide-down-enter-to,
.ui-transition--slide-down-leave-from {
  opacity: 1;
  transform: translateY(0);
}

/* Slide Left */
.ui-transition--slide-left-enter,
.ui-transition--slide-left-leave {
  transition-property: opacity, transform;
  transition-timing-function: var(--ease-out);
}

.ui-transition--slide-left-leave {
  transition-timing-function: var(--ease-in);
}

.ui-transition--slide-left-enter-from,
.ui-transition--slide-left-leave-to {
  opacity: 0;
  transform: translateX(16px);
}

.ui-transition--slide-left-enter-to,
.ui-transition--slide-left-leave-from {
  opacity: 1;
  transform: translateX(0);
}

/* Slide Right */
.ui-transition--slide-right-enter,
.ui-transition--slide-right-leave {
  transition-property: opacity, transform;
  transition-timing-function: var(--ease-out);
}

.ui-transition--slide-right-leave {
  transition-timing-function: var(--ease-in);
}

.ui-transition--slide-right-enter-from,
.ui-transition--slide-right-leave-to {
  opacity: 0;
  transform: translateX(-16px);
}

.ui-transition--slide-right-enter-to,
.ui-transition--slide-right-leave-from {
  opacity: 1;
  transform: translateX(0);
}

/* Scale Fade (for modals/dialogs) */
.ui-transition--scale-fade-enter,
.ui-transition--scale-fade-leave {
  transition-property: opacity, transform;
  transition-timing-function: var(--ease-out);
}

.ui-transition--scale-fade-leave {
  transition-timing-function: var(--ease-in);
}

.ui-transition--scale-fade-enter-from,
.ui-transition--scale-fade-leave-to {
  opacity: 0;
  transform: scale(0.95) translateY(10px);
}

.ui-transition--scale-fade-enter-to,
.ui-transition--scale-fade-leave-from {
  opacity: 1;
  transform: scale(1) translateY(0);
}

/* Slide Fade (for dropdowns) */
.ui-transition--slide-fade-enter,
.ui-transition--slide-fade-leave {
  transition-property: opacity, transform;
  transition-timing-function: var(--ease-out);
}

.ui-transition--slide-fade-leave {
  transition-timing-function: var(--ease-in);
}

.ui-transition--slide-fade-enter-from,
.ui-transition--slide-fade-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

.ui-transition--slide-fade-enter-to,
.ui-transition--slide-fade-leave-from {
  opacity: 1;
  transform: translateY(0);
}
</style>

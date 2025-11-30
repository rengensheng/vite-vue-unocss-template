<script setup lang="ts">
interface Props {
  legend?: string
  description?: string
  disabled?: boolean
}

withDefaults(defineProps<Props>(), {
  disabled: false,
})
</script>

<template>
  <fieldset class="ui-fieldset" :class="{ 'ui-fieldset--disabled': disabled }" :disabled="disabled">
    <legend v-if="legend" class="ui-fieldset__legend">
      {{ legend }}
    </legend>
    <p v-if="description" class="ui-fieldset__description">
      {{ description }}
    </p>
    <div class="ui-fieldset__content">
      <slot />
    </div>
  </fieldset>
</template>

<style>
.ui-fieldset {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  padding: var(--space-6);
  margin: 0;
  background-color: var(--color-surface);
}

.ui-fieldset--disabled {
  opacity: 0.6;
}

.ui-fieldset__legend {
  font-size: var(--text-lg);
  font-weight: var(--font-semibold);
  color: var(--color-text-primary);
  padding: 0 var(--space-2);
  margin-left: calc(var(--space-2) * -1);
}

.ui-fieldset__description {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  margin: var(--space-1) 0 var(--space-4) 0;
  line-height: var(--leading-relaxed);
}

.ui-fieldset__content {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}
</style>

<template>
  <HeadlessRadioGroup v-model="localValue">
    <HeadlessLabel v-if="label" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
      {{ label }}
    </HeadlessLabel>
    <div :class="orientation === 'vertical' ? 'space-y-2' : 'flex gap-4'">
      <HeadlessRadioGroupOption
        v-for="option in options"
        :key="getOptionValue(option)"
        :value="getOptionValue(option)"
        :disabled="disabled || getOptionDisabled(option)"
        v-slot="{ checked }"
      >
        <div :class="radioClasses(checked, getOptionDisabled(option))">
          <div :class="radioCircleClasses(checked)">
            <div
              v-show="checked"
              class="h-2 w-2 rounded-full bg-white"
              v-motion
              :initial="{ scale: 0 }"
              :enter="{ scale: 1 }"
            />
          </div>
          <div class="ml-3">
            <HeadlessLabel as="p" class="text-sm font-medium text-gray-900 dark:text-gray-100">
              {{ getOptionLabel(option) }}
            </HeadlessLabel>
            <HeadlessDescription
              v-if="getOptionDescription(option)"
              as="p"
              class="text-xs text-gray-500 dark:text-gray-400"
            >
              {{ getOptionDescription(option) }}
            </HeadlessDescription>
          </div>
        </div>
      </HeadlessRadioGroupOption>
    </div>
  </HeadlessRadioGroup>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import {
  RadioGroup as HeadlessRadioGroup,
  RadioGroupOption as HeadlessRadioGroupOption,
  RadioGroupLabel as HeadlessLabel,
  RadioGroupDescription as HeadlessDescription,
} from '@headlessui/vue'

export interface RadioOption<T = any> {
  label: string
  value: T
  description?: string
  disabled?: boolean
}

interface Props<T = any> {
  modelValue?: T
  options: RadioOption<T>[] | string[] | number[]
  label?: string
  disabled?: boolean
  orientation?: 'horizontal' | 'vertical'
}

const props = withDefaults(defineProps<Props>(), {
  disabled: false,
  orientation: 'vertical',
})

const emit = defineEmits<{
  'update:modelValue': [value: any]
}>()

const localValue = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
})

const getOptionValue = (option: RadioOption | string | number) => {
  return typeof option === 'object' ? option.value : option
}

const getOptionLabel = (option: RadioOption | string | number) => {
  return typeof option === 'object' ? option.label : String(option)
}

const getOptionDescription = (option: RadioOption | string | number) => {
  return typeof option === 'object' ? option.description : undefined
}

const getOptionDisabled = (option: RadioOption | string | number) => {
  return typeof option === 'object' ? option.disabled : false
}

const radioClasses = (checked: boolean, disabled?: boolean) => {
  const base = [
    'relative flex items-start cursor-pointer rounded-lg px-4 py-3',
    'transition-all duration-200',
    'focus:outline-none',
  ]

  const state = checked
    ? [
        'bg-tech-50 dark:bg-tech-900/20',
        'ring-1 ring-tech-500',
      ]
    : [
        'bg-white dark:bg-gray-800',
        'ring-1 ring-gray-300 dark:ring-gray-600',
        'hover:bg-gray-50 dark:hover:bg-gray-700',
      ]

  const disabledClass = disabled ? 'opacity-50 cursor-not-allowed' : ''

  return [...base, ...state, disabledClass].filter(Boolean).join(' ')
}

const radioCircleClasses = (checked: boolean) => {
  const base = [
    'flex h-5 w-5 items-center justify-center rounded-full',
    'transition-all duration-200',
    'border-2',
  ]

  const state = checked
    ? 'border-tech-500 bg-gradient-to-r from-tech-500 to-primary-600'
    : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800'

  return [...base, state].join(' ')
}
</script>

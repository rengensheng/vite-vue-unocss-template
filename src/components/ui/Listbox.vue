<template>
  <HeadlessListbox v-model="localValue" :disabled="disabled">
    <div class="relative">
      <HeadlessLabel v-if="label" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
        {{ label }}
        <span v-if="required" class="text-red-500 ml-1">*</span>
      </HeadlessLabel>
      <HeadlessListboxButton :class="buttonClasses">
        <span v-if="localValue" class="block truncate text-gray-900 dark:text-gray-100">{{ getDisplayValue() }}</span>
        <span v-else class="block truncate text-gray-400 dark:text-gray-500">{{ placeholder }}</span>
        <ChevronDown class="h-5 w-5 text-gray-400 dark:text-gray-500 transition-transform ui-open:rotate-180" aria-hidden="true" />
      </HeadlessListboxButton>

      <transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0 scale-95"
        enter-to-class="opacity-100 scale-100"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="opacity-100 scale-100"
        leave-to-class="opacity-0 scale-95"
      >
        <HeadlessListboxOptions :class="optionsClasses">
          <HeadlessListboxOption
            v-for="option in options"
            :key="getOptionValue(option)"
            v-slot="{ active, selected }"
            :value="getOptionValue(option)"
            :disabled="getOptionDisabled(option)"
          >
            <li :class="optionClasses(active, selected, getOptionDisabled(option))">
              <span :class="selected ? 'font-semibold' : 'font-normal'">
                {{ getOptionLabel(option) }}
              </span>
              <Check v-show="selected" class="h-5 w-5 text-tech-600 dark:text-tech-400" aria-hidden="true" />
            </li>
          </HeadlessListboxOption>
        </HeadlessListboxOptions>
      </transition>
    </div>
  </HeadlessListbox>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import {
  Listbox as HeadlessListbox,
  ListboxButton as HeadlessListboxButton,
  ListboxOptions as HeadlessListboxOptions,
  ListboxOption as HeadlessListboxOption,
  ListboxLabel as HeadlessLabel,
} from '@headlessui/vue'
import { Check, ChevronDown } from 'lucide-vue-next'
import type { Size } from './types'

export interface SelectOption<T = any> {
  label: string
  value: T
  disabled?: boolean
}

interface Props<T = any> {
  modelValue?: T
  options: SelectOption<T>[] | string[] | number[]
  label?: string
  placeholder?: string
  size?: Size
  disabled?: boolean
  required?: boolean
  error?: string
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: 'Select an option',
  size: 'md',
  disabled: false,
  required: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: any]
}>()

const localValue = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
})

const getOptionValue = (option: SelectOption | string | number) => {
  return typeof option === 'object' ? option.value : option
}

const getOptionLabel = (option: SelectOption | string | number) => {
  return typeof option === 'object' ? option.label : String(option)
}

const getOptionDisabled = (option: SelectOption | string | number) => {
  return typeof option === 'object' ? option.disabled : false
}

const getDisplayValue = () => {
  const option = props.options.find(opt => getOptionValue(opt) === localValue.value)
  return option ? getOptionLabel(option) : ''
}

const sizes = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-base',
  lg: 'px-5 py-3 text-lg',
}

const buttonClasses = computed(() => {
  const base = [
    'relative w-full cursor-pointer rounded-lg',
    'border-2 bg-white dark:bg-gray-800',
    'text-left transition-all duration-200',
    'focus:outline-none focus:ring-1 focus:ring-tech-500 focus:ring-offset-1',
    'disabled:opacity-50 disabled:cursor-not-allowed',
    'flex items-center justify-between',
  ]

  const state = props.error
    ? 'border-red-300 dark:border-red-700'
    : 'border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500'

  return [
    ...base,
    sizes[props.size],
    state,
  ].join(' ')
})

const optionsClasses = computed(() => {
  return [
    'absolute z-10 mt-1 w-full',
    'bg-white dark:bg-gray-800',
    'border-2 border-gray-200 dark:border-gray-700',
    'rounded-lg shadow-lg',
    'max-h-60 overflow-auto',
    'py-1',
    'focus:outline-none',
  ].join(' ')
})

const optionClasses = (active: boolean, selected: boolean, disabled?: boolean) => {
  const base = [
    'relative cursor-pointer select-none',
    'px-4 py-2',
    'flex items-center justify-between',
    'transition-colors duration-150',
  ]

  const state = active
    ? 'bg-tech-50 dark:bg-tech-900/20 text-tech-900 dark:text-tech-100'
    : 'text-gray-900 dark:text-gray-100'

  const disabledClass = disabled ? 'opacity-50 cursor-not-allowed' : ''

  return [...base, state, disabledClass].filter(Boolean).join(' ')
}
</script>

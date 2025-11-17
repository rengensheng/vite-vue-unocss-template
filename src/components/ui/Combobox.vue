<template>
  <HeadlessCombobox v-model="localValue" :disabled="disabled">
    <div class="relative">
      <HeadlessLabel v-if="label" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
        {{ label }}
        <span v-if="required" class="text-red-500 ml-1">*</span>
      </HeadlessLabel>
      <div class="relative">
        <HeadlessComboboxInput
          :class="inputClasses"
          :placeholder="placeholder"
          :display-value="(option: any) => getDisplayValue(option)"
          @change="query = $event.target.value"
        />
        <HeadlessComboboxButton class="absolute inset-y-0 right-0 flex items-center pr-3">
          <ChevronDown class="h-5 w-5 text-gray-400 dark:text-gray-500 transition-transform ui-open:rotate-180" aria-hidden="true" />
        </HeadlessComboboxButton>
      </div>

      <transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0 scale-95"
        enter-to-class="opacity-100 scale-100"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="opacity-100 scale-100"
        leave-to-class="opacity-0 scale-95"
      >
        <HeadlessComboboxOptions :class="optionsClasses">
          <div v-if="filteredOptions.length === 0" class="px-4 py-2 text-sm text-gray-500 dark:text-gray-400">
            No results found.
          </div>
          <HeadlessComboboxOption
            v-for="option in filteredOptions"
            :key="getOptionValue(option)"
            v-slot="{ active, selected }"
            :value="option"
            :disabled="getOptionDisabled(option)"
          >
            <li :class="optionClasses(active, selected, getOptionDisabled(option))">
              <span :class="selected ? 'font-semibold' : 'font-normal'">
                {{ getOptionLabel(option) }}
              </span>
              <Check v-show="selected" class="h-5 w-5 text-tech-600 dark:text-tech-400" aria-hidden="true" />
            </li>
          </HeadlessComboboxOption>
        </HeadlessComboboxOptions>
      </transition>
    </div>
  </HeadlessCombobox>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  Combobox as HeadlessCombobox,
  ComboboxInput as HeadlessComboboxInput,
  ComboboxButton as HeadlessComboboxButton,
  ComboboxOptions as HeadlessComboboxOptions,
  ComboboxOption as HeadlessComboboxOption,
  ComboboxLabel as HeadlessLabel,
} from '@headlessui/vue'
import { Check, ChevronDown } from 'lucide-vue-next'
import type { SelectOption } from './Listbox.vue'
import type { Size } from './types'

interface Props<T = any> {
  modelValue?: T
  options: SelectOption<T>[] | string[] | number[]
  label?: string
  placeholder?: string
  size?: Size
  disabled?: boolean
  required?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: 'Search...',
  size: 'md',
  disabled: false,
  required: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: any]
}>()

const query = ref('')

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

const getDisplayValue = (option: any) => {
  if (!option) return ''
  return getOptionLabel(option)
}

const filteredOptions = computed(() => {
  if (query.value === '') {
    return props.options
  }

  return props.options.filter((option) => {
    const label = getOptionLabel(option).toLowerCase()
    return label.includes(query.value.toLowerCase())
  })
})

const sizes = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-base',
  lg: 'px-5 py-3 text-lg',
}

const inputClasses = computed(() => {
  const base = [
    'w-full pr-10',
    'border-2 rounded-lg',
    'bg-white dark:bg-gray-800',
    'text-gray-900 dark:text-gray-100',
    'transition-all duration-200',
    'focus:outline-none focus:ring-1 focus:ring-tech-500 focus:ring-offset-1',
    'disabled:opacity-50 disabled:cursor-not-allowed',
    'placeholder:text-gray-400 dark:placeholder:text-gray-500',
  ]

  return [
    ...base,
    sizes[props.size],
    'border-gray-300 dark:border-gray-600',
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

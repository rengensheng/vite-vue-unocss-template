<template>
  <HeadlessTabGroup :selectedIndex="selectedIndex" @change="handleChange">
    <HeadlessTabList :class="tabListClasses">
      <HeadlessTab
        v-for="(tab, index) in tabs"
        :key="index"
        v-slot="{ selected }"
        :disabled="tab.disabled"
      >
        <button :class="tabClasses(selected, tab.disabled)">
          <component v-if="tab.icon" :is="tab.icon" class="h-5 w-5" />
          {{ tab.label }}
        </button>
      </HeadlessTab>
    </HeadlessTabList>

    <HeadlessTabPanels :class="panelsClasses">
      <HeadlessTabPanel
        v-for="(tab, index) in tabs"
        :key="index"
        :class="panelClasses"
      >
        <slot :name="`panel-${index}`" />
      </HeadlessTabPanel>
    </HeadlessTabPanels>
  </HeadlessTabGroup>
</template>

<script setup lang="ts">
import { computed, type Component } from 'vue'
import {
  TabGroup as HeadlessTabGroup,
  TabList as HeadlessTabList,
  Tab as HeadlessTab,
  TabPanels as HeadlessTabPanels,
  TabPanel as HeadlessTabPanel,
} from '@headlessui/vue'

export interface TabItem {
  label: string
  icon?: Component
  disabled?: boolean
}

interface Props {
  tabs: TabItem[]
  modelValue?: number
  variant?: 'pills' | 'underline'
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: 0,
  variant: 'pills',
})

const emit = defineEmits<{
  'update:modelValue': [value: number]
}>()

const selectedIndex = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
})

const handleChange = (index: number) => {
  selectedIndex.value = index
}

const tabListClasses = computed(() => {
  const base = ['flex']

  const variants = {
    pills: 'gap-2 p-1 bg-gray-100 dark:bg-gray-800 rounded-lg',
    underline: 'gap-6 border-b-2 border-gray-200 dark:border-gray-700',
  }

  return [
    ...base,
    variants[props.variant],
  ].join(' ')
})

const tabClasses = (selected: boolean, disabled?: boolean) => {
  const base = [
    'flex items-center gap-2',
    'px-4 py-2.5 text-sm font-medium',
    'transition-all duration-200',
    'focus:outline-none',
  ]

  const variants = {
    pills: selected
      ? [
          'bg-white dark:bg-gray-700',
          'text-tech-600 dark:text-tech-400',
          'shadow-sm',
          'rounded-md',
        ]
      : [
          'text-gray-600 dark:text-gray-400',
          'hover:text-gray-900 dark:hover:text-gray-200',
        ],
    underline: selected
      ? [
          'text-tech-600 dark:text-tech-400',
          'border-b-2 border-tech-500',
          '-mb-[2px]',
        ]
      : [
          'text-gray-600 dark:text-gray-400',
          'hover:text-gray-900 dark:hover:text-gray-200',
          'border-b-2 border-transparent',
        ],
  }

  const disabledClass = disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'

  return [
    ...base,
    ...variants[props.variant],
    disabledClass,
  ].filter(Boolean).join(' ')
}

const panelsClasses = 'mt-4'

const panelClasses = [
  'rounded-lg',
  'focus:outline-none',
].join(' ')
</script>

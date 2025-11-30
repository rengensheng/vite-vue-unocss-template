<script setup lang="ts">
import { computed, ref, watch, onMounted, nextTick } from 'vue'
import { TabGroup, TabList, Tab, TabPanels, TabPanel } from '@headlessui/vue'
import type { TabItem } from './types'

interface Props {
  tabs: TabItem[]
  modelValue?: string
  variant?: 'line' | 'pills' | 'enclosed'
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'line',
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  change: [tab: TabItem]
}>()

const tabListRef = ref<HTMLElement | null>(null)
const indicatorStyle = ref<Record<string, string>>({})

const selectedIndex = computed({
  get() {
    if (!props.modelValue) return 0
    const index = props.tabs.findIndex((tab) => tab.id === props.modelValue)
    return index >= 0 ? index : 0
  },
  set(index: number) {
    const tab = props.tabs[index]
    if (tab && !tab.disabled) {
      emit('update:modelValue', tab.id)
      emit('change', tab)
    }
  },
})

function updateIndicator() {
  if (props.variant !== 'line') return

  nextTick(() => {
    const tabList = tabListRef.value
    if (!tabList) return

    const activeTab = tabList.querySelector('[data-headlessui-state~="selected"]') as HTMLElement
    if (!activeTab) return

    indicatorStyle.value = {
      width: `${activeTab.offsetWidth}px`,
      transform: `translateX(${activeTab.offsetLeft}px)`,
    }
  })
}

watch(selectedIndex, updateIndicator)
onMounted(updateIndicator)

function handleChange(index: number) {
  selectedIndex.value = index
  updateIndicator()
}
</script>

<template>
  <TabGroup :selected-index="selectedIndex" @change="handleChange">
    <div class="ui-tabs" :class="`ui-tabs--${variant}`">
      <TabList ref="tabListRef" class="ui-tabs__list">
        <Tab
          v-for="tab in tabs"
          :key="tab.id"
          v-slot="{ selected }"
          :disabled="tab.disabled"
          as="template"
        >
          <button
            class="ui-tabs__tab"
            :class="{
              'ui-tabs__tab--selected': selected,
              'ui-tabs__tab--disabled': tab.disabled,
            }"
          >
            <slot name="tab" :tab="tab" :selected="selected">
              {{ tab.label }}
            </slot>
          </button>
        </Tab>

        <span
          v-if="variant === 'line'"
          class="ui-tabs__indicator"
          :style="indicatorStyle"
        />
      </TabList>

      <TabPanels class="ui-tabs__panels">
        <TabPanel
          v-for="tab in tabs"
          :key="tab.id"
          v-slot="{ selected }"
          class="ui-tabs__panel"
        >
          <Transition
            enter-active-class="ui-tabs__panel--enter"
            enter-from-class="ui-tabs__panel--enter-from"
            enter-to-class="ui-tabs__panel--enter-to"
          >
            <div v-if="selected">
              <slot :name="tab.id" :tab="tab" />
            </div>
          </Transition>
        </TabPanel>
      </TabPanels>
    </div>
  </TabGroup>
</template>

<style>
.ui-tabs {
  display: flex;
  flex-direction: column;
}

.ui-tabs__list {
  position: relative;
  display: flex;
  gap: var(--space-1);
}

.ui-tabs__tab {
  position: relative;
  padding: var(--space-2) var(--space-4);
  border: none;
  background-color: transparent;
  color: var(--color-text-secondary);
  font-family: var(--font-family);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  cursor: pointer;
  transition:
    color var(--duration-fast) var(--ease-out),
    background-color var(--duration-fast) var(--ease-out);
  outline: none;
}

.ui-tabs__tab:hover:not(.ui-tabs__tab--disabled) {
  color: var(--color-text-primary);
}

.ui-tabs__tab:focus-visible {
  box-shadow: 0 0 0 2px var(--color-focus-ring);
  border-radius: var(--radius-md);
}

.ui-tabs__tab--selected {
  color: var(--color-primary);
}

.ui-tabs__tab--disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Line variant */
.ui-tabs--line .ui-tabs__list {
  border-bottom: 1px solid var(--color-border);
}

.ui-tabs--line .ui-tabs__tab {
  padding-bottom: var(--space-3);
  margin-bottom: -1px;
}

.ui-tabs__indicator {
  position: absolute;
  bottom: 0;
  left: 0;
  height: 2px;
  background-color: var(--color-primary);
  transition:
    width var(--duration-normal) var(--ease-out),
    transform var(--duration-normal) var(--ease-out);
}

/* Pills variant */
.ui-tabs--pills .ui-tabs__list {
  background-color: var(--color-surface-hover);
  padding: var(--space-1);
  border-radius: var(--radius-lg);
}

.ui-tabs--pills .ui-tabs__tab {
  border-radius: var(--radius-md);
}

.ui-tabs--pills .ui-tabs__tab--selected {
  background-color: var(--color-surface);
  color: var(--color-text-primary);
  box-shadow: var(--shadow-sm);
}

/* Enclosed variant */
.ui-tabs--enclosed .ui-tabs__list {
  border-bottom: 1px solid var(--color-border);
}

.ui-tabs--enclosed .ui-tabs__tab {
  border: 1px solid transparent;
  border-bottom: none;
  margin-bottom: -1px;
  border-radius: var(--radius-lg) var(--radius-lg) 0 0;
}

.ui-tabs--enclosed .ui-tabs__tab--selected {
  background-color: var(--color-surface);
  border-color: var(--color-border);
  color: var(--color-text-primary);
}

/* Panels */
.ui-tabs__panels {
  margin-top: var(--space-4);
}

.ui-tabs__panel {
  outline: none;
}

.ui-tabs__panel:focus-visible {
  box-shadow: 0 0 0 2px var(--color-focus-ring);
  border-radius: var(--radius-md);
}

/* Panel animation */
.ui-tabs__panel--enter {
  transition:
    opacity var(--duration-normal) var(--ease-out),
    transform var(--duration-normal) var(--ease-out);
}

.ui-tabs__panel--enter-from {
  opacity: 0;
  transform: translateY(4px);
}

.ui-tabs__panel--enter-to {
  opacity: 1;
  transform: translateY(0);
}
</style>

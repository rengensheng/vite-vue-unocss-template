<script setup lang="ts" generic="T">
import { computed } from "vue";
import {
    Listbox as HeadlessListbox,
    ListboxButton,
    ListboxOptions,
    ListboxOption,
    ListboxLabel,
} from "@headlessui/vue";
import type { Size, SelectOption } from "./types";

interface Props {
    modelValue?: string | number | boolean | Record<string, any> | undefined;
    options: SelectOption[];
    label?: string;
    placeholder?: string;
    disabled?: boolean;
    size?: Size;
    error?: string;
    hint?: string;
}

const props = withDefaults(defineProps<Props>(), {
    placeholder: "Select an option",
    disabled: false,
    size: "md",
});

const emit = defineEmits<{
    "update:modelValue": [value: T];
    change: [value: T];
}>();

const selectedOption = computed(() => {
    return props.options.find((opt) => opt.value === props.modelValue);
});

function handleChange(value: T) {
    emit("update:modelValue", value);
    emit("change", value);
}
</script>

<template>
    <HeadlessListbox
        :model-value="modelValue"
        :disabled="disabled"
        as="div"
        class="ui-listbox"
        :class="[
            `ui-listbox--${size}`,
            {
                'ui-listbox--disabled': disabled,
                'ui-listbox--error': error,
            },
        ]"
        @update:model-value="handleChange"
    >
        <ListboxLabel v-if="label" class="ui-listbox__label">
            {{ label }}
        </ListboxLabel>

        <div class="ui-listbox__container">
            <ListboxButton v-slot="{ open }" class="ui-listbox__button">
                <span
                    class="ui-listbox__value"
                    :class="{
                        'ui-listbox__value--placeholder': !selectedOption,
                    }"
                >
                    <slot name="selected" :option="selectedOption">
                        {{ selectedOption?.label || placeholder }}
                    </slot>
                </span>
                <svg
                    class="ui-listbox__icon"
                    :class="{ 'ui-listbox__icon--open': open }"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                >
                    <path
                        d="M8 9l4-4 4 4M8 15l4 4 4-4"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                    />
                </svg>
            </ListboxButton>

            <Transition
                leave-active-class="ui-listbox__options--leave"
                leave-from-class="ui-listbox__options--leave-from"
                leave-to-class="ui-listbox__options--leave-to"
            >
                <ListboxOptions class="ui-listbox__options">
                    <ListboxOption
                        v-for="option in options"
                        :key="String(option.value)"
                        v-slot="{ active, selected }"
                        :value="option.value"
                        :disabled="option.disabled"
                        as="template"
                    >
                        <li
                            class="ui-listbox__option"
                            :class="{
                                'ui-listbox__option--active': active,
                                'ui-listbox__option--selected': selected,
                                'ui-listbox__option--disabled': option.disabled,
                            }"
                        >
                            <span class="ui-listbox__option-content">
                                <slot
                                    name="option"
                                    :option="option"
                                    :active="active"
                                    :selected="selected"
                                >
                                    <span class="ui-listbox__option-label">{{
                                        option.label
                                    }}</span>
                                    <span
                                        v-if="option.description"
                                        class="ui-listbox__option-description"
                                    >
                                        {{ option.description }}
                                    </span>
                                </slot>
                            </span>

                            <svg
                                v-if="selected"
                                class="ui-listbox__check"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="2"
                            >
                                <path
                                    d="M5 13l4 4L19 7"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                />
                            </svg>
                        </li>
                    </ListboxOption>
                </ListboxOptions>
            </Transition>
        </div>

        <p v-if="error" class="ui-listbox__error">{{ error }}</p>
        <p v-else-if="hint" class="ui-listbox__hint">{{ hint }}</p>
    </HeadlessListbox>
</template>

<style>
.ui-listbox {
    position: relative;
    width: 100%;
}

.ui-listbox--disabled {
    opacity: 0.5;
}

.ui-listbox__label {
    display: block;
    font-size: var(--text-sm);
    font-weight: var(--font-medium);
    color: var(--color-text-primary);
    margin-bottom: var(--space-2);
}

.ui-listbox__container {
    position: relative;
}

.ui-listbox__button {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    padding: 0 var(--space-3);
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-lg);
    color: var(--color-text-primary);
    font-family: var(--font-family);
    text-align: left;
    cursor: pointer;
    transition:
        border-color var(--duration-fast) var(--ease-out),
        box-shadow var(--duration-fast) var(--ease-out);
}

.ui-listbox__button:hover:not(:disabled) {
    border-color: var(--color-border-hover);
}

.ui-listbox__button:focus-visible {
    outline: none;
    border-color: var(--color-border-focus);
    box-shadow: 0 0 0 3px var(--color-focus-ring);
}

.ui-listbox--error .ui-listbox__button {
    border-color: var(--color-danger);
}

.ui-listbox--disabled .ui-listbox__button {
    cursor: not-allowed;
    background-color: var(--color-surface-hover);
}

/* Sizes */
.ui-listbox--sm .ui-listbox__button {
    height: var(--input-height-sm);
    font-size: var(--text-sm);
}

.ui-listbox--md .ui-listbox__button {
    height: var(--input-height-md);
    font-size: var(--text-sm);
}

.ui-listbox--lg .ui-listbox__button {
    height: var(--input-height-lg);
    font-size: var(--text-base);
}

.ui-listbox__value {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.ui-listbox__value--placeholder {
    color: var(--color-text-tertiary);
}

.ui-listbox__icon {
    flex-shrink: 0;
    width: var(--icon-md);
    height: var(--icon-md);
    color: var(--color-text-tertiary);
    transition: transform var(--duration-normal) var(--ease-out);
}

.ui-listbox__icon--open {
    transform: rotate(180deg);
}

/* Options */
.ui-listbox__options {
    position: absolute;
    z-index: var(--z-dropdown);
    width: 100%;
    max-height: 240px;
    overflow-y: auto;
    margin-top: var(--space-1);
    padding: var(--space-1);
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-xl);
    box-shadow: var(--shadow-lg);
    list-style: none;
    outline: none;
    animation: ui-slide-up var(--duration-fast) var(--ease-out);
}

.ui-listbox__options--leave {
    transition:
        opacity var(--duration-fast) var(--ease-in),
        transform var(--duration-fast) var(--ease-in);
}

.ui-listbox__options--leave-from {
    opacity: 1;
    transform: translateY(0);
}

.ui-listbox__options--leave-to {
    opacity: 0;
    transform: translateY(-4px);
}

.ui-listbox__option {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-3);
    padding: var(--space-2) var(--space-3);
    border-radius: var(--radius-lg);
    cursor: pointer;
    transition: background-color var(--duration-fast) var(--ease-out);
}

.ui-listbox__option--active {
    background-color: var(--color-surface-hover);
}

.ui-listbox__option--selected {
    background-color: var(--color-primary-lighter);
}

.ui-listbox__option--disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

.ui-listbox__option-content {
    flex: 1;
    min-width: 0;
}

.ui-listbox__option-label {
    display: block;
    font-size: var(--text-sm);
    color: var(--color-text-primary);
}

.ui-listbox__option-description {
    display: block;
    font-size: var(--text-xs);
    color: var(--color-text-secondary);
    margin-top: var(--space-1);
}

.ui-listbox__check {
    flex-shrink: 0;
    width: var(--icon-md);
    height: var(--icon-md);
    color: var(--color-primary);
}

/* Hint & Error */
.ui-listbox__hint,
.ui-listbox__error {
    font-size: var(--text-xs);
    margin-top: var(--space-1);
}

.ui-listbox__hint {
    color: var(--color-text-tertiary);
}

.ui-listbox__error {
    color: var(--color-danger);
}
</style>

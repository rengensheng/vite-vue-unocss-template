<script setup lang="ts" generic="T">
import { ref, computed } from "vue";
import {
    Combobox as HeadlessCombobox,
    ComboboxInput,
    ComboboxButton,
    ComboboxOptions,
    ComboboxOption,
    ComboboxLabel,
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
    displayValue?: (option: SelectOption) => string;
}

const props = withDefaults(defineProps<Props>(), {
    placeholder: "Search...",
    disabled: false,
    size: "md",
});

const emit = defineEmits<{
    "update:modelValue": [value: T];
    change: [value: T];
}>();

const query = ref("");

const filteredOptions = computed(() => {
    if (query.value === "") {
        return props.options;
    }

    return props.options.filter((option) =>
        option.label.toLowerCase().includes(query.value.toLowerCase()),
    );
});

const selectedOption = computed(() => {
    return props.options.find((opt) => opt.value === props.modelValue);
});

function getDisplayValue(option: SelectOption | undefined): string {
    if (!option) return "";
    if (props.displayValue) return props.displayValue(option);
    return option.label;
}

function handleChange(value: T) {
    emit("update:modelValue", value);
    emit("change", value);
}
</script>

<template>
    <HeadlessCombobox
        :model-value="modelValue"
        :disabled="disabled"
        as="div"
        class="ui-combobox"
        :class="[
            `ui-combobox--${size}`,
            {
                'ui-combobox--disabled': disabled,
                'ui-combobox--error': error,
            },
        ]"
        @update:model-value="handleChange"
    >
        <ComboboxLabel v-if="label" class="ui-combobox__label">
            {{ label }}
        </ComboboxLabel>

        <div class="ui-combobox__container">
            <ComboboxInput
                class="ui-combobox__input"
                :placeholder="placeholder"
                :display-value="() => getDisplayValue(selectedOption)"
                @change="query = $event.target.value"
            />

            <ComboboxButton class="ui-combobox__button">
                <svg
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
            </ComboboxButton>
        </div>

        <Transition
            leave-active-class="ui-combobox__options--leave"
            leave-from-class="ui-combobox__options--leave-from"
            leave-to-class="ui-combobox__options--leave-to"
        >
            <ComboboxOptions class="ui-combobox__options">
                <div
                    v-if="filteredOptions.length === 0 && query !== ''"
                    class="ui-combobox__empty"
                >
                    No results found.
                </div>

                <ComboboxOption
                    v-for="option in filteredOptions"
                    :key="String(option.value)"
                    v-slot="{ active, selected }"
                    :value="option.value"
                    :disabled="option.disabled"
                    as="template"
                >
                    <li
                        class="ui-combobox__option"
                        :class="{
                            'ui-combobox__option--active': active,
                            'ui-combobox__option--selected': selected,
                            'ui-combobox__option--disabled': option.disabled,
                        }"
                    >
                        <span class="ui-combobox__option-content">
                            <slot
                                name="option"
                                :option="option"
                                :active="active"
                                :selected="selected"
                            >
                                <span class="ui-combobox__option-label">{{
                                    option.label
                                }}</span>
                                <span
                                    v-if="option.description"
                                    class="ui-combobox__option-description"
                                >
                                    {{ option.description }}
                                </span>
                            </slot>
                        </span>

                        <svg
                            v-if="selected"
                            class="ui-combobox__check"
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
                </ComboboxOption>
            </ComboboxOptions>
        </Transition>

        <p v-if="error" class="ui-combobox__error">{{ error }}</p>
        <p v-else-if="hint" class="ui-combobox__hint">{{ hint }}</p>
    </HeadlessCombobox>
</template>

<style>
.ui-combobox {
    position: relative;
    width: 100%;
}

.ui-combobox--disabled {
    opacity: 0.5;
}

.ui-combobox__label {
    display: block;
    font-size: var(--text-sm);
    font-weight: var(--font-medium);
    color: var(--color-text-primary);
    margin-bottom: var(--space-2);
}

.ui-combobox__container {
    position: relative;
    display: flex;
    align-items: center;
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-lg);
    transition:
        border-color var(--duration-fast) var(--ease-out),
        box-shadow var(--duration-fast) var(--ease-out);
}

.ui-combobox__container:hover:not(
        .ui-combobox--disabled .ui-combobox__container
    ) {
    border-color: var(--color-border-hover);
}

.ui-combobox__container:focus-within {
    border-color: var(--color-border-focus);
    box-shadow: 0 0 0 3px var(--color-focus-ring);
}

.ui-combobox--error .ui-combobox__container {
    border-color: var(--color-danger);
}

.ui-combobox--disabled .ui-combobox__container {
    background-color: var(--color-surface-hover);
}

.ui-combobox__input {
    flex: 1;
    width: 100%;
    padding: 0 var(--space-3);
    border: none;
    background: transparent;
    color: var(--color-text-primary);
    font-family: var(--font-family);
    outline: none;
}

.ui-combobox__input::placeholder {
    color: var(--color-text-tertiary);
}

.ui-combobox__input:disabled {
    cursor: not-allowed;
}

/* Sizes */
.ui-combobox--sm .ui-combobox__container {
    height: var(--input-height-sm);
}

.ui-combobox--sm .ui-combobox__input {
    font-size: var(--text-sm);
}

.ui-combobox--md .ui-combobox__container {
    height: var(--input-height-md);
}

.ui-combobox--md .ui-combobox__input {
    font-size: var(--text-sm);
}

.ui-combobox--lg .ui-combobox__container {
    height: var(--input-height-lg);
}

.ui-combobox--lg .ui-combobox__input {
    font-size: var(--text-base);
}

.ui-combobox__button {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0 var(--space-3);
    border: none;
    background: transparent;
    color: var(--color-text-tertiary);
    cursor: pointer;
    transition: color var(--duration-fast) var(--ease-out);
}

.ui-combobox__button:hover {
    color: var(--color-text-secondary);
}

.ui-combobox__button svg {
    width: var(--icon-md);
    height: var(--icon-md);
}

/* Options */
.ui-combobox__options {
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

.ui-combobox__options--leave {
    transition:
        opacity var(--duration-fast) var(--ease-in),
        transform var(--duration-fast) var(--ease-in);
}

.ui-combobox__options--leave-from {
    opacity: 1;
    transform: translateY(0);
}

.ui-combobox__options--leave-to {
    opacity: 0;
    transform: translateY(-4px);
}

.ui-combobox__empty {
    padding: var(--space-3);
    font-size: var(--text-sm);
    color: var(--color-text-tertiary);
    text-align: center;
}

.ui-combobox__option {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-3);
    padding: var(--space-2) var(--space-3);
    border-radius: var(--radius-lg);
    cursor: pointer;
    transition: background-color var(--duration-fast) var(--ease-out);
}

.ui-combobox__option--active {
    background-color: var(--color-surface-hover);
}

.ui-combobox__option--selected {
    background-color: var(--color-primary-lighter);
}

.ui-combobox__option--disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

.ui-combobox__option-content {
    flex: 1;
    min-width: 0;
}

.ui-combobox__option-label {
    display: block;
    font-size: var(--text-sm);
    color: var(--color-text-primary);
}

.ui-combobox__option-description {
    display: block;
    font-size: var(--text-xs);
    color: var(--color-text-secondary);
    margin-top: var(--space-1);
}

.ui-combobox__check {
    flex-shrink: 0;
    width: var(--icon-md);
    height: var(--icon-md);
    color: var(--color-primary);
}

/* Hint & Error */
.ui-combobox__hint,
.ui-combobox__error {
    font-size: var(--text-xs);
    margin-top: var(--space-1);
}

.ui-combobox__hint {
    color: var(--color-text-tertiary);
}

.ui-combobox__error {
    color: var(--color-danger);
}
</style>

<script setup lang="ts" generic="T">
import {
    RadioGroup as HeadlessRadioGroup,
    RadioGroupLabel,
    RadioGroupDescription,
    RadioGroupOption,
} from "@headlessui/vue";
import type { Size, SelectOption } from "./types";

interface Props {
    modelValue?: string | number | boolean | Record<string, any> | undefined;
    options: SelectOption[];
    label?: string;
    description?: string;
    disabled?: boolean;
    size?: Size;
    orientation?: "horizontal" | "vertical";
    variant?: "default" | "cards";
}

withDefaults(defineProps<Props>(), {
    disabled: false,
    size: "md",
    orientation: "vertical",
    variant: "default",
});

const emit = defineEmits<{
    "update:modelValue": [value: T];
    change: [value: T];
}>();

function handleChange(value: T) {
    emit("update:modelValue", value);
    emit("change", value);
}
</script>

<template>
    <HeadlessRadioGroup
        :model-value="modelValue"
        :disabled="disabled"
        class="ui-radio-group"
        :class="[
            `ui-radio-group--${size}`,
            `ui-radio-group--${orientation}`,
            `ui-radio-group--${variant}`,
            {
                'ui-radio-group--disabled': disabled,
            },
        ]"
        @update:model-value="handleChange"
    >
        <RadioGroupLabel v-if="label" class="ui-radio-group__label">
            {{ label }}
        </RadioGroupLabel>

        <RadioGroupDescription
            v-if="description"
            class="ui-radio-group__description"
        >
            {{ description }}
        </RadioGroupDescription>

        <div class="ui-radio-group__options">
            <RadioGroupOption
                v-for="option in options"
                :key="String(option.value)"
                v-slot="{ checked, active }"
                :value="option.value"
                :disabled="option.disabled"
                as="template"
            >
                <div
                    class="ui-radio-option"
                    :class="{
                        'ui-radio-option--checked': checked,
                        'ui-radio-option--active': active,
                        'ui-radio-option--disabled': option.disabled,
                    }"
                >
                    <span class="ui-radio-option__indicator">
                        <span v-if="checked" class="ui-radio-option__dot" />
                    </span>

                    <span class="ui-radio-option__content">
                        <span class="ui-radio-option__label">
                            <slot
                                name="option"
                                :option="option"
                                :checked="checked"
                            >
                                {{ option.label }}
                            </slot>
                        </span>
                        <span
                            v-if="option.description"
                            class="ui-radio-option__description"
                        >
                            {{ option.description }}
                        </span>
                    </span>
                </div>
            </RadioGroupOption>
        </div>
    </HeadlessRadioGroup>
</template>

<style>
.ui-radio-group {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
}

.ui-radio-group--disabled {
    opacity: 0.5;
}

.ui-radio-group__label {
    font-size: var(--text-sm);
    font-weight: var(--font-medium);
    color: var(--color-text-primary);
}

.ui-radio-group__description {
    font-size: var(--text-sm);
    color: var(--color-text-secondary);
    margin-top: calc(var(--space-1) * -1);
}

.ui-radio-group__options {
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
}

.ui-radio-group--horizontal .ui-radio-group__options {
    flex-direction: row;
    flex-wrap: wrap;
}

/* Default variant */
.ui-radio-option {
    display: flex;
    align-items: flex-start;
    gap: var(--space-3);
    cursor: pointer;
}

.ui-radio-option--disabled {
    cursor: not-allowed;
}

.ui-radio-option__indicator {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 2px solid var(--color-border);
    border-radius: var(--radius-full);
    background-color: var(--color-surface);
    transition:
        border-color var(--duration-fast) var(--ease-out),
        background-color var(--duration-fast) var(--ease-out),
        box-shadow var(--duration-fast) var(--ease-out);
}

.ui-radio-option:hover:not(.ui-radio-option--disabled)
    .ui-radio-option__indicator {
    border-color: var(--color-border-hover);
}

.ui-radio-option--active .ui-radio-option__indicator {
    box-shadow: 0 0 0 3px var(--color-focus-ring);
}

.ui-radio-option--checked .ui-radio-option__indicator {
    border-color: var(--color-primary);
    background-color: var(--color-primary);
}

.ui-radio-option__dot {
    background-color: var(--color-text-on-primary);
    border-radius: var(--radius-full);
    animation: ui-scale-in var(--duration-fast) var(--ease-bounce);
}

/* Sizes */
.ui-radio-group--sm .ui-radio-option__indicator {
    width: 16px;
    height: 16px;
}

.ui-radio-group--sm .ui-radio-option__dot {
    width: 6px;
    height: 6px;
}

.ui-radio-group--md .ui-radio-option__indicator {
    width: 20px;
    height: 20px;
}

.ui-radio-group--md .ui-radio-option__dot {
    width: 8px;
    height: 8px;
}

.ui-radio-group--lg .ui-radio-option__indicator {
    width: 24px;
    height: 24px;
}

.ui-radio-group--lg .ui-radio-option__dot {
    width: 10px;
    height: 10px;
}

.ui-radio-option__content {
    display: flex;
    flex-direction: column;
    gap: var(--space-1);
    padding-top: 1px;
}

.ui-radio-option__label {
    font-size: var(--text-sm);
    font-weight: var(--font-medium);
    color: var(--color-text-primary);
    line-height: var(--leading-snug);
}

.ui-radio-group--sm .ui-radio-option__label {
    font-size: var(--text-xs);
}

.ui-radio-group--lg .ui-radio-option__label {
    font-size: var(--text-base);
}

.ui-radio-option__description {
    font-size: var(--text-xs);
    color: var(--color-text-secondary);
    line-height: var(--leading-normal);
}

/* Cards variant */
.ui-radio-group--cards .ui-radio-option {
    padding: var(--space-4);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-xl);
    background-color: var(--color-surface);
    transition:
        border-color var(--duration-fast) var(--ease-out),
        background-color var(--duration-fast) var(--ease-out),
        box-shadow var(--duration-fast) var(--ease-out);
}

.ui-radio-group--cards .ui-radio-option:hover:not(.ui-radio-option--disabled) {
    border-color: var(--color-border-hover);
    background-color: var(--color-surface-hover);
}

.ui-radio-group--cards .ui-radio-option--active {
    box-shadow: 0 0 0 3px var(--color-focus-ring);
}

.ui-radio-group--cards .ui-radio-option--checked {
    border-color: var(--color-primary);
    background-color: var(--color-primary-lighter);
}
</style>

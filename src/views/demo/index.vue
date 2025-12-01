<script setup lang="ts">
import { ref } from "vue";
import {
    UiButton,
    UiInput,
    UiTextarea,
    UiCheckbox,
    UiFieldset,
    UiSwitch,
    UiDialog,
    UiPopover,
    UiDropdownMenu,
    UiDropdownMenuItem,
    UiDisclosure,
    UiTabs,
    UiListbox,
    UiCombobox,
    UiRadioGroup,
    UiTransition,
} from "@/components/ui";
import type { SelectOption, TabItem } from "@/components/ui";

// Theme
const currentTheme = ref<string>("modern-blue");
const themes = [
    { id: "modern-blue", name: "Modern Blue" },
    { id: "warm-sunset", name: "Warm Sunset" },
    { id: "neo-mint", name: "Neo Mint" },
    { id: "slate-dark", name: "Slate Dark" },
];

function setTheme(theme: string) {
    currentTheme.value = theme;
    document.documentElement.setAttribute("data-theme", theme);
}

// Form states
const inputValue = ref("");
const textareaValue = ref("");
const checkboxValue = ref(false);
const checkboxIndeterminate = ref(true);
const switchValue = ref(false);

// Dialog
const dialogOpen = ref(false);

// Select/Listbox
const selectedOption = ref<string>("");
const selectOptions: SelectOption[] = [
    {
        value: "option1",
        label: "Option 1",
        description: "This is the first option",
    },
    {
        value: "option2",
        label: "Option 2",
        description: "This is the second option",
    },
    { value: "option3", label: "Option 3", disabled: true },
    { value: "option4", label: "Option 4" },
];

// Combobox
const comboboxValue = ref<string>("");
const people: SelectOption[] = [
    { value: "1", label: "Wade Cooper" },
    { value: "2", label: "Arlene Mccoy" },
    { value: "3", label: "Devon Webb" },
    { value: "4", label: "Tom Cook" },
    { value: "5", label: "Tanya Fox" },
    { value: "6", label: "Hellen Schmidt" },
];

// Radio Group
const radioValue = ref<string>("startup");
const planOptions: SelectOption[] = [
    { value: "startup", label: "Startup", description: "Up to 5 team members" },
    {
        value: "business",
        label: "Business",
        description: "Up to 25 team members",
    },
    {
        value: "enterprise",
        label: "Enterprise",
        description: "Unlimited team members",
    },
];

// Tabs
const selectedTab = ref("tab1");
const tabItems: TabItem[] = [
    { id: "tab1", label: "Account" },
    { id: "tab2", label: "Password" },
    { id: "tab3", label: "Notifications" },
];

// Transition demo
const showTransition = ref(true);
</script>

<template>
    <div class="demo">
        <!-- Theme Switcher -->
        <section class="demo-section">
            <h2 class="demo-title">Theme Switcher</h2>
            <div class="theme-switcher">
                <button
                    v-for="theme in themes"
                    :key="theme.id"
                    class="theme-btn"
                    :class="{ 'theme-btn--active': currentTheme === theme.id }"
                    @click="setTheme(theme.id)"
                >
                    {{ theme.name }}
                </button>
            </div>
        </section>

        <!-- Buttons -->
        <section class="demo-section">
            <h2 class="demo-title">Buttons</h2>

            <div class="demo-group">
                <h3 class="demo-subtitle">Variants</h3>
                <div class="demo-row">
                    <UiButton variant="primary">Primary</UiButton>
                    <UiButton variant="secondary">Secondary</UiButton>
                    <UiButton variant="outline">Outline</UiButton>
                    <UiButton variant="ghost">Ghost</UiButton>
                    <UiButton variant="danger">Danger</UiButton>
                    <UiButton variant="success">Success</UiButton>
                    <UiButton variant="warning">Warning</UiButton>
                </div>
            </div>

            <div class="demo-group">
                <h3 class="demo-subtitle">Sizes</h3>
                <div class="demo-row">
                    <UiButton size="sm">Small</UiButton>
                    <UiButton size="md">Medium</UiButton>
                    <UiButton size="lg">Large</UiButton>
                </div>
            </div>

            <div class="demo-group">
                <h3 class="demo-subtitle">States</h3>
                <div class="demo-row">
                    <UiButton>Default</UiButton>
                    <UiButton disabled>Disabled</UiButton>
                    <UiButton loading>Loading</UiButton>
                </div>
            </div>

            <div class="demo-group">
                <h3 class="demo-subtitle">Block Button</h3>
                <UiButton block>Block Button</UiButton>
            </div>
        </section>

        <!-- Inputs -->
        <section class="demo-section">
            <h2 class="demo-title">Inputs</h2>

            <div class="demo-grid">
                <UiInput
                    v-model="inputValue"
                    label="Default Input"
                    placeholder="Enter text..."
                    hint="This is a hint message"
                />

                <UiInput
                    v-model="inputValue"
                    label="With Error"
                    placeholder="Enter text..."
                    error="This field is required"
                />

                <UiInput
                    label="Clearable"
                    placeholder="Type and clear..."
                    clearable
                    model-value="Some text"
                />

                <UiInput
                    label="Disabled"
                    placeholder="Disabled input"
                    disabled
                    model-value="Disabled value"
                />

                <UiInput
                    label="Filled Variant"
                    placeholder="Filled style..."
                    variant="filled"
                />

                <UiInput
                    label="Underline Variant"
                    placeholder="Underline style..."
                    variant="underline"
                />
            </div>
        </section>

        <!-- Textarea -->
        <section class="demo-section">
            <h2 class="demo-title">Textarea</h2>

            <div class="demo-grid">
                <UiTextarea
                    v-model="textareaValue"
                    label="Description"
                    placeholder="Enter your description..."
                    hint="Maximum 500 characters"
                    :max-length="500"
                    show-count
                />

                <UiTextarea
                    label="With Error"
                    placeholder="Enter text..."
                    error="This field is required"
                />
            </div>
        </section>

        <!-- Checkbox -->
        <section class="demo-section">
            <h2 class="demo-title">Checkbox</h2>

            <div class="demo-row">
                <UiCheckbox
                    v-model="checkboxValue"
                    label="Accept terms and conditions"
                />
                <UiCheckbox
                    :indeterminate="checkboxIndeterminate"
                    label="Indeterminate"
                />
                <UiCheckbox disabled label="Disabled" />
                <UiCheckbox
                    :model-value="true"
                    disabled
                    label="Disabled Checked"
                />
            </div>

            <div class="demo-group">
                <UiCheckbox
                    v-model="checkboxValue"
                    label="With description"
                    description="This is a longer description that explains what this checkbox does."
                />
            </div>
        </section>

        <!-- Switch -->
        <section class="demo-section">
            <h2 class="demo-title">Switch</h2>

            <div class="demo-row">
                <UiSwitch v-model="switchValue" label="Enable notifications" />
                <UiSwitch disabled label="Disabled" />
                <UiSwitch :model-value="true" disabled label="Disabled On" />
            </div>

            <div class="demo-group">
                <UiSwitch
                    v-model="switchValue"
                    label="Dark mode"
                    description="Enable dark mode for a better experience at night."
                    size="lg"
                />
            </div>
        </section>

        <!-- Fieldset -->
        <section class="demo-section">
            <h2 class="demo-title">Fieldset</h2>

            <UiFieldset
                legend="User Information"
                description="Please fill in your personal details."
            >
                <UiInput label="Full Name" placeholder="John Doe" />
                <UiInput
                    label="Email"
                    type="email"
                    placeholder="john@example.com"
                />
            </UiFieldset>
        </section>

        <!-- Listbox / Select -->
        <section class="demo-section">
            <h2 class="demo-title">Listbox (Select)</h2>

            <div class="demo-grid">
                <UiListbox
                    v-model="selectedOption"
                    :options="selectOptions"
                    label="Choose an option"
                    placeholder="Select..."
                />

                <UiListbox
                    :options="selectOptions"
                    label="With Error"
                    error="Please select an option"
                />
            </div>
        </section>

        <!-- Combobox -->
        <section class="demo-section">
            <h2 class="demo-title">Combobox (Autocomplete)</h2>

            <div class="demo-grid">
                <UiCombobox
                    v-model="comboboxValue"
                    :options="people"
                    label="Assign to"
                    placeholder="Search people..."
                />
            </div>
        </section>

        <!-- Radio Group -->
        <section class="demo-section">
            <h2 class="demo-title">Radio Group</h2>

            <div class="demo-grid">
                <UiRadioGroup
                    v-model="radioValue"
                    :options="planOptions"
                    label="Select a plan"
                />

                <UiRadioGroup
                    v-model="radioValue"
                    :options="planOptions"
                    label="Cards Variant"
                    variant="cards"
                />
            </div>
        </section>

        <!-- Dropdown Menu -->
        <section class="demo-section">
            <h2 class="demo-title">Dropdown Menu</h2>

            <div class="demo-row">
                <UiDropdownMenu>
                    <template #trigger="{ open }">
                        <UiButton variant="outline">
                            Options
                            <svg
                                :class="{ 'rotate-180': open }"
                                class="icon-chevron"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="2"
                            >
                                <path
                                    d="M19 9l-7 7-7-7"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                />
                            </svg>
                        </UiButton>
                    </template>

                    <UiDropdownMenuItem>
                        <template #icon>
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="2"
                            >
                                <path
                                    d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                />
                                <path
                                    d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                />
                            </svg>
                        </template>
                        Edit
                        <template #shortcut>⌘E</template>
                    </UiDropdownMenuItem>

                    <UiDropdownMenuItem>
                        <template #icon>
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="2"
                            >
                                <rect
                                    x="9"
                                    y="9"
                                    width="13"
                                    height="13"
                                    rx="2"
                                    ry="2"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                />
                                <path
                                    d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                />
                            </svg>
                        </template>
                        Duplicate
                        <template #shortcut>⌘D</template>
                    </UiDropdownMenuItem>

                    <UiDropdownMenuItem disabled>Archive</UiDropdownMenuItem>

                    <UiDropdownMenuItem danger>
                        <template #icon>
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="2"
                            >
                                <polyline
                                    points="3,6 5,6 21,6"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                />
                                <path
                                    d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                />
                            </svg>
                        </template>
                        Delete
                        <template #shortcut>⌘⌫</template>
                    </UiDropdownMenuItem>
                </UiDropdownMenu>
            </div>
        </section>

        <!-- Popover -->
        <section class="demo-section">
            <h2 class="demo-title">Popover</h2>

            <div class="demo-row">
                <UiPopover placement="bottom">
                    <template #trigger>
                        <UiButton variant="outline">Bottom Popover</UiButton>
                    </template>
                    <div class="popover-content">
                        <h4>Popover Title</h4>
                        <p>This is a popover with some content.</p>
                    </div>
                </UiPopover>

                <UiPopover placement="top">
                    <template #trigger>
                        <UiButton variant="outline">Top Popover</UiButton>
                    </template>
                    <div class="popover-content">
                        <h4>Popover Title</h4>
                        <p>This popover appears above the trigger.</p>
                    </div>
                </UiPopover>
            </div>
        </section>

        <!-- Disclosure -->
        <section class="demo-section">
            <h2 class="demo-title">Disclosure (Accordion)</h2>

            <div class="disclosure-group">
                <UiDisclosure default-open>
                    <template #title>What is your refund policy?</template>
                    If you're unhappy with your purchase for any reason, email
                    us within 90 days and we'll refund you in full, no questions
                    asked.
                </UiDisclosure>

                <UiDisclosure>
                    <template #title>Do you offer technical support?</template>
                    Yes! We offer 24/7 technical support via email and chat. Our
                    team is always ready to help you with any issues.
                </UiDisclosure>

                <UiDisclosure>
                    <template #title>Can I change my plan later?</template>
                    Absolutely! You can upgrade or downgrade your plan at any
                    time. Changes will be reflected in your next billing cycle.
                </UiDisclosure>
            </div>
        </section>

        <!-- Tabs -->
        <section class="demo-section">
            <h2 class="demo-title">Tabs</h2>

            <div class="demo-group">
                <h3 class="demo-subtitle">Line Variant (Default)</h3>
                <UiTabs v-model="selectedTab" :tabs="tabItems">
                    <template #tab1>
                        <div class="tab-content">
                            <h4>Account Settings</h4>
                            <p>
                                Manage your account settings and preferences
                                here.
                            </p>
                        </div>
                    </template>
                    <template #tab2>
                        <div class="tab-content">
                            <h4>Password Settings</h4>
                            <p>
                                Change your password and manage security
                                options.
                            </p>
                        </div>
                    </template>
                    <template #tab3>
                        <div class="tab-content">
                            <h4>Notification Preferences</h4>
                            <p>
                                Configure how and when you receive
                                notifications.
                            </p>
                        </div>
                    </template>
                </UiTabs>
            </div>

            <div class="demo-group">
                <h3 class="demo-subtitle">Pills Variant</h3>
                <UiTabs v-model="selectedTab" :tabs="tabItems" variant="pills">
                    <template #tab1>
                        <div class="tab-content">Account content</div>
                    </template>
                    <template #tab2>
                        <div class="tab-content">Password content</div>
                    </template>
                    <template #tab3>
                        <div class="tab-content">Notifications content</div>
                    </template>
                </UiTabs>
            </div>

            <div class="demo-group">
                <h3 class="demo-subtitle">Enclosed Variant</h3>
                <UiTabs
                    v-model="selectedTab"
                    :tabs="tabItems"
                    variant="enclosed"
                >
                    <template #tab1>
                        <div class="tab-content">Account content</div>
                    </template>
                    <template #tab2>
                        <div class="tab-content">Password content</div>
                    </template>
                    <template #tab3>
                        <div class="tab-content">Notifications content</div>
                    </template>
                </UiTabs>
            </div>
        </section>

        <!-- Dialog -->
        <section class="demo-section">
            <h2 class="demo-title">Dialog (Modal)</h2>

            <UiButton @click="dialogOpen = true">Open Dialog</UiButton>

            <UiDialog
                v-model:open="dialogOpen"
                title="Delete Account"
                description="Are you sure you want to delete your account? This action cannot be undone."
            >
                <p>
                    All of your data will be permanently removed. This action
                    cannot be undone.
                </p>

                <template #footer>
                    <UiButton variant="outline" @click="dialogOpen = false"
                        >Cancel</UiButton
                    >
                    <UiButton variant="danger" @click="dialogOpen = false"
                        >Delete</UiButton
                    >
                </template>
            </UiDialog>
        </section>

        <!-- Transition -->
        <section class="demo-section">
            <h2 class="demo-title">Transition</h2>

            <div class="demo-row">
                <UiButton @click="showTransition = !showTransition">
                    Toggle Transition
                </UiButton>
            </div>

            <div class="transition-demo">
                <UiTransition :show="showTransition" type="scale-fade">
                    <div class="transition-box">Scale Fade</div>
                </UiTransition>
            </div>
        </section>
    </div>
</template>

<style scoped>
.demo {
    max-width: 900px;
    margin: 0 auto;
    font-family: var(--font-family);
}

.demo-section {
    margin-bottom: var(--space-10);
    padding: var(--space-6);
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-2xl);
}

.demo-title {
    font-size: var(--text-2xl);
    font-weight: var(--font-bold);
    color: var(--color-text-primary);
    margin: 0 0 var(--space-6) 0;
    padding-bottom: var(--space-4);
    border-bottom: 1px solid var(--color-border);
}

.demo-subtitle {
    font-size: var(--text-sm);
    font-weight: var(--font-medium);
    color: var(--color-text-secondary);
    margin: 0 0 var(--space-3) 0;
    text-transform: uppercase;
    letter-spacing: 0.05em;
}

.demo-group {
    margin-bottom: var(--space-6);
}

.demo-group:last-child {
    margin-bottom: 0;
}

.demo-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-3);
}

.demo-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: var(--space-4);
}

/* Theme Switcher */
.theme-switcher {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2);
}

.theme-btn {
    padding: var(--space-2) var(--space-4);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-lg);
    background-color: var(--color-surface);
    color: var(--color-text-primary);
    font-family: var(--font-family);
    font-size: var(--text-sm);
    cursor: pointer;
    transition: all var(--duration-fast) var(--ease-out);
}

.theme-btn:hover {
    border-color: var(--color-border-hover);
    background-color: var(--color-surface-hover);
}

.theme-btn--active {
    border-color: var(--color-primary);
    background-color: var(--color-primary-lighter);
    color: var(--color-primary);
}

/* Icon chevron */
.icon-chevron {
    width: 16px;
    height: 16px;
    transition: transform var(--duration-normal) var(--ease-out);
}

.rotate-180 {
    transform: rotate(180deg);
}

/* Popover content */
.popover-content h4 {
    margin: 0 0 var(--space-2) 0;
    font-size: var(--text-base);
    font-weight: var(--font-semibold);
    color: var(--color-text-primary);
}

.popover-content p {
    margin: 0;
    font-size: var(--text-sm);
    color: var(--color-text-secondary);
}

/* Disclosure group */
.disclosure-group {
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
}

/* Tab content */
.tab-content {
    padding: var(--space-4);
    background-color: var(--color-surface-hover);
    border-radius: var(--radius-lg);
}

.tab-content h4 {
    margin: 0 0 var(--space-2) 0;
    font-size: var(--text-base);
    font-weight: var(--font-semibold);
    color: var(--color-text-primary);
}

.tab-content p {
    margin: 0;
    font-size: var(--text-sm);
    color: var(--color-text-secondary);
}

/* Transition demo */
.transition-demo {
    margin-top: var(--space-4);
    min-height: 100px;
}

.transition-box {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: var(--space-6) var(--space-8);
    background-color: var(--color-primary);
    color: var(--color-text-on-primary);
    border-radius: var(--radius-xl);
    font-weight: var(--font-medium);
}
</style>

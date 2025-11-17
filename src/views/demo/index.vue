<template>
  <div
    class="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 py-12 px-4"
  >
    <div class="max-w-7xl mx-auto">
      <!-- Header -->
      <div class="text-center mb-12">
        <h1 class="text-5xl font-bold text-gradient mb-4">
          Modern UI Component Library
        </h1>
        <p class="text-xl text-gray-600 dark:text-gray-400">
          科技感十足的扁平化设计系统
        </p>
        <div class="mt-6 flex justify-center gap-4">
          <UiButton @click="toggleTheme" variant="outline">
            <component :is="isDark ? Sun : Moon" class="h-5 w-5" />
            {{ isDark ? "Light Mode" : "Dark Mode" }}
          </UiButton>
        </div>
      </div>

      <!-- Buttons Section -->
      <Section title="Buttons" description="多种变体和尺寸的按钮组件">
        <div class="space-y-6">
          <div class="flex flex-wrap gap-4 items-center">
            <UiButton variant="primary">Primary</UiButton>
            <UiButton variant="secondary">Secondary</UiButton>
            <UiButton variant="outline">Outline</UiButton>
            <UiButton variant="ghost">Ghost</UiButton>
            <UiButton variant="danger">Danger</UiButton>
          </div>

          <div class="flex flex-wrap gap-4 items-center">
            <UiButton size="sm" variant="primary">Small</UiButton>
            <UiButton size="md" variant="primary">Medium</UiButton>
            <UiButton size="lg" variant="primary">Large</UiButton>
          </div>

          <div class="flex flex-wrap gap-4 items-center">
            <UiButton :left-icon="Zap" variant="primary">With Icon</UiButton>
            <UiButton :right-icon="ArrowRight" variant="outline">Next</UiButton>
            <UiButton :loading="true" variant="primary">Loading</UiButton>
            <UiButton disabled variant="primary">Disabled</UiButton>
          </div>
        </div>
      </Section>

      <!-- Inputs Section -->
      <Section title="Inputs" description="输入框组件，支持图标和错误状态">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <UiInput
            v-model="formData.email"
            label="Email"
            type="email"
            placeholder="Enter your email"
            :left-icon="Mail"
            hint="We'll never share your email"
          />
          <UiInput
            v-model="formData.password"
            label="Password"
            type="password"
            placeholder="Enter password"
            :left-icon="Lock"
            required
          />
          <UiInput
            v-model="formData.search"
            placeholder="Search..."
            :left-icon="Search"
            :right-icon="X"
          />
          <UiInput
            label="Error State"
            placeholder="Invalid input"
            error="This field is required"
          />
        </div>
      </Section>

      <!-- Textarea Section -->
      <Section title="Textarea" description="多行文本输入组件">
        <UiTextarea
          v-model="formData.message"
          label="Message"
          placeholder="Enter your message..."
          :rows="5"
          hint="Maximum 500 characters"
        />
      </Section>

      <!-- Checkboxes and Switches Section -->
      <Section title="Checkboxes & Switches" description="复选框和开关组件">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div class="space-y-4">
            <h3 class="font-semibold text-gray-900 dark:text-gray-100">
              Checkboxes
            </h3>
            <div class="space-y-3">
              <UiCheckbox
                v-model="formData.terms"
                label="I accept the terms and conditions"
              />
              <UiCheckbox
                v-model="formData.newsletter"
                label="Subscribe to newsletter"
                size="sm"
              />
              <UiCheckbox
                v-model="formData.updates"
                label="Receive product updates"
                size="lg"
              />
              <UiCheckbox disabled label="Disabled checkbox" />
            </div>
          </div>

          <div class="space-y-4">
            <h3 class="font-semibold text-gray-900 dark:text-gray-100">
              Switches
            </h3>
            <div class="space-y-3">
              <div class="flex items-center gap-3">
                <UiSwitch
                  v-model="formData.notifications"
                  label="Notifications"
                />
                <span class="text-sm text-gray-600 dark:text-gray-400"
                  >Enable notifications</span
                >
              </div>
              <div class="flex items-center gap-3">
                <UiSwitch v-model="formData.marketing" size="sm" />
                <span class="text-sm text-gray-600 dark:text-gray-400"
                  >Marketing emails (Small)</span
                >
              </div>
              <div class="flex items-center gap-3">
                <UiSwitch v-model="formData.analytics" size="lg" />
                <span class="text-sm text-gray-600 dark:text-gray-400"
                  >Analytics (Large)</span
                >
              </div>
            </div>
          </div>
        </div>
      </Section>

      <!-- Radio Group Section -->
      <Section title="Radio Group" description="单选按钮组">
        <div class="space-y-6">
          <UiRadioGroup
            v-model="formData.plan"
            label="Select a plan"
            :options="planOptions"
          />
          <UiRadioGroup
            v-model="formData.color"
            label="Choose a color"
            :options="['Red', 'Blue', 'Green']"
            orientation="horizontal"
          />
        </div>
      </Section>

      <!-- Listbox Section -->
      <Section title="Listbox (Select)" description="下拉选择组件">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <UiListbox
            v-model="formData.country"
            label="Country"
            placeholder="Select a country"
            :options="countries"
          />
          <UiListbox
            v-model="formData.language"
            label="Language"
            :options="['English', 'Chinese', 'Spanish', 'French']"
            required
          />
        </div>
      </Section>

      <!-- Combobox Section -->
      <Section title="Combobox" description="可搜索的下拉选择组件">
        <UiCombobox
          v-model="formData.framework"
          label="Framework"
          placeholder="Search frameworks..."
          :options="frameworks"
        />
      </Section>

      <!-- Tabs Section -->
      <Section title="Tabs" description="标签页组件">
        <UiTabs v-model="activeTab" :tabs="tabItems">
          <template #panel-0>
            <div class="p-6 bg-white dark:bg-gray-800 rounded-lg">
              <h3 class="text-lg font-semibold mb-2">Vue 3 Content</h3>
              <p class="text-gray-600 dark:text-gray-400">
                The Progressive JavaScript Framework. An approachable,
                performant and versatile framework for building web user
                interfaces.
              </p>
            </div>
          </template>
          <template #panel-1>
            <div class="p-6 bg-white dark:bg-gray-800 rounded-lg">
              <h3 class="text-lg font-semibold mb-2">React Content</h3>
              <p class="text-gray-600 dark:text-gray-400">
                A JavaScript library for building user interfaces with
                component-based architecture.
              </p>
            </div>
          </template>
          <template #panel-2>
            <div class="p-6 bg-white dark:bg-gray-800 rounded-lg">
              <h3 class="text-lg font-semibold mb-2">Svelte Content</h3>
              <p class="text-gray-600 dark:text-gray-400">
                Cybernetically enhanced web apps with truly reactive framework.
              </p>
            </div>
          </template>
        </UiTabs>
      </Section>

      <!-- Dialog Section -->
      <Section title="Dialog" description="模态对话框组件">
        <div class="flex gap-4">
          <UiButton @click="isDialogOpen = true" variant="primary">
            Open Dialog
          </UiButton>
        </div>

        <UiDialog
          :is-open="isDialogOpen"
          @update:is-open="isDialogOpen = $event"
          title="Welcome"
          description="This is a beautiful dialog component"
        >
          <p class="text-gray-600 dark:text-gray-400">
            This dialog component features smooth animations, backdrop blur, and
            a modern design.
          </p>
          <template #footer>
            <UiButton @click="isDialogOpen = false" variant="ghost"
              >Cancel</UiButton
            >
            <UiButton @click="isDialogOpen = false" variant="primary"
              >Confirm</UiButton
            >
          </template>
        </UiDialog>
      </Section>

      <!-- Dropdown Menu Section -->
      <Section title="Dropdown Menu" description="下拉菜单组件">
        <UiDropdownMenu>
          <template #trigger>
            <span>Actions</span>
          </template>
          <UiDropdownMenuItem
            :icon="User"
            label="Profile"
            @click="handleAction('profile')"
          />
          <UiDropdownMenuItem
            :icon="Settings"
            label="Settings"
            shortcut="⌘S"
            @click="handleAction('settings')"
          />
          <UiDropdownMenuItem
            :icon="LogOut"
            label="Logout"
            variant="danger"
            @click="handleAction('logout')"
          />
        </UiDropdownMenu>
      </Section>

      <!-- Popover Section -->
      <Section title="Popover" description="弹出层组件">
        <UiPopover align="center" width="md">
          <template #trigger>
            <span>Show Popover</span>
          </template>
          <div class="space-y-3">
            <h3 class="font-semibold text-gray-900 dark:text-gray-100">
              Popover Title
            </h3>
            <p class="text-sm text-gray-600 dark:text-gray-400">
              This is a popover component with smooth transitions and flexible
              positioning.
            </p>
            <UiButton size="sm" variant="primary" full-width>Action</UiButton>
          </div>
        </UiPopover>
      </Section>

      <!-- Disclosure Section -->
      <Section title="Disclosure" description="可折叠面板组件">
        <div class="space-y-3">
          <UiDisclosure title="What is Vue.js?" variant="bordered">
            <p>
              Vue.js is a progressive JavaScript framework for building user
              interfaces. It's designed to be incrementally adoptable.
            </p>
          </UiDisclosure>
          <UiDisclosure title="What is UnoCSS?" variant="bordered">
            <p>
              UnoCSS is an instant on-demand atomic CSS engine that provides
              ultimate flexibility and performance.
            </p>
          </UiDisclosure>
          <UiDisclosure title="What is Headless UI?" variant="bordered">
            <p>
              Headless UI provides completely unstyled, fully accessible UI
              components, designed to integrate beautifully with Tailwind CSS.
            </p>
          </UiDisclosure>
        </div>
      </Section>

      <!-- Fieldset Section -->
      <Section title="Fieldset" description="表单字段集组件">
        <UiFieldset
          legend="User Information"
          description="Please fill in your details"
        >
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <UiInput label="First Name" placeholder="John" />
            <UiInput label="Last Name" placeholder="Doe" />
            <UiInput
              label="Email"
              type="email"
              placeholder="john@example.com"
            />
            <UiInput label="Phone" type="tel" placeholder="+1 (555) 000-0000" />
          </div>
        </UiFieldset>
      </Section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useDark } from "@vueuse/core";
import {
  Zap,
  ArrowRight,
  Mail,
  Lock,
  Search,
  X,
  User,
  Settings,
  LogOut,
  Sun,
  Moon,
} from "lucide-vue-next";

import Section from "@/components/Section.vue";
import Button from "@/components/ui/Button.vue";
import Input from "@/components/ui/Input.vue";
import Textarea from "@/components/ui/Textarea.vue";
import Checkbox from "@/components/ui/Checkbox.vue";
import Switch from "@/components/ui/Switch.vue";
import RadioGroup from "@/components/ui/RadioGroup.vue";
import Listbox from "@/components/ui/Listbox.vue";
import Combobox from "@/components/ui/Combobox.vue";
import Tabs from "@/components/ui/Tabs.vue";
import Dialog from "@/components/ui/Dialog.vue";
import DropdownMenu from "@/components/ui/DropdownMenu.vue";
import DropdownMenuItem from "@/components/ui/DropdownMenuItem.vue";
import Popover from "@/components/ui/Popover.vue";
import Disclosure from "@/components/ui/Disclosure.vue";
import Fieldset from "@/components/ui/Fieldset.vue";

import type { RadioOption, SelectOption, TabItem } from "@/components/ui";

// Alias components with Ui prefix
const UiButton = Button;
const UiInput = Input;
const UiTextarea = Textarea;
const UiCheckbox = Checkbox;
const UiSwitch = Switch;
const UiRadioGroup = RadioGroup;
const UiListbox = Listbox;
const UiCombobox = Combobox;
const UiTabs = Tabs;
const UiDialog = Dialog;
const UiDropdownMenu = DropdownMenu;
const UiDropdownMenuItem = DropdownMenuItem;
const UiPopover = Popover;
const UiDisclosure = Disclosure;
const UiFieldset = Fieldset;

// Theme
const isDark = useDark();
console.log(isDark.value)
const toggleTheme = () => {
  isDark.value = !isDark.value
};

// Form Data
const formData = ref({
  email: "",
  password: "",
  search: "",
  message: "",
  terms: false,
  newsletter: true,
  updates: false,
  notifications: true,
  marketing: false,
  analytics: true,
  plan: "pro",
  color: "Blue",
  country: "us",
  language: "English",
  framework: null,
});

// Options
const planOptions: RadioOption[] = [
  { label: "Free", value: "free", description: "For personal projects" },
  { label: "Pro", value: "pro", description: "For professional use" },
  {
    label: "Enterprise",
    value: "enterprise",
    description: "For large organizations",
  },
];

const countries: SelectOption[] = [
  { label: "United States", value: "us" },
  { label: "China", value: "cn" },
  { label: "Japan", value: "jp" },
  { label: "Germany", value: "de" },
  { label: "France", value: "fr" },
];

const frameworks: SelectOption[] = [
  { label: "Vue.js", value: "vue" },
  { label: "React", value: "react" },
  { label: "Svelte", value: "svelte" },
  { label: "Angular", value: "angular" },
  { label: "Solid", value: "solid" },
];

const tabItems: TabItem[] = [
  { label: "Vue" },
  { label: "React" },
  { label: "Svelte" },
];

const activeTab = ref(0);
const isDialogOpen = ref(false);

const handleAction = (action: string) => {
  console.log("Action:", action);
};
</script>

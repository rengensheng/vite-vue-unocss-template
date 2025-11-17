# UI Components Usage Guide

## 导入组件

### 方式一：从 index.ts 统一导入

```typescript
import {
  Button,
  Input,
  Textarea,
  Checkbox,
  Switch,
  RadioGroup,
  Listbox,
  Combobox,
  Dialog,
  DropdownMenu,
  DropdownMenuItem,
  Tabs,
  Popover,
  Disclosure,
  Fieldset,
} from '@/components/ui'

// 导入类型
import type { Size, Variant, RadioOption, SelectOption, TabItem } from '@/components/ui'
```

### 方式二：单独导入组件

```typescript
import Button from '@/components/ui/Button.vue'
import Input from '@/components/ui/Input.vue'
```

## 组件 API

### Button

**Props:**
- `variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'` - 按钮变体（默认: 'primary'）
- `size?: 'sm' | 'md' | 'lg'` - 按钮尺寸（默认: 'md'）
- `disabled?: boolean` - 禁用状态
- `loading?: boolean` - 加载状态
- `leftIcon?: Component` - 左侧图标组件
- `rightIcon?: Component` - 右侧图标组件
- `fullWidth?: boolean` - 全宽显示

**示例:**
```vue
<Button variant="primary" size="lg" :left-icon="Zap">
  Click Me
</Button>
```

---

### Input

**Props:**
- `modelValue?: string | number` - 双向绑定值
- `type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search'` - 输入类型
- `label?: string` - 标签文本
- `placeholder?: string` - 占位符
- `size?: 'sm' | 'md' | 'lg'` - 尺寸
- `disabled?: boolean` - 禁用状态
- `required?: boolean` - 必填标记
- `error?: string` - 错误提示
- `hint?: string` - 提示文本
- `leftIcon?: Component` - 左侧图标
- `rightIcon?: Component` - 右侧图标

**Events:**
- `update:modelValue` - 值更新事件

**示例:**
```vue
<Input
  v-model="email"
  label="Email"
  type="email"
  placeholder="Enter your email"
  :left-icon="Mail"
  hint="We'll never share your email"
  required
/>
```

---

### Textarea

**Props:**
- `modelValue?: string` - 双向绑定值
- `label?: string` - 标签文本
- `placeholder?: string` - 占位符
- `size?: 'sm' | 'md' | 'lg'` - 尺寸
- `rows?: number` - 行数（默认: 4）
- `disabled?: boolean` - 禁用状态
- `required?: boolean` - 必填标记
- `error?: string` - 错误提示
- `hint?: string` - 提示文本

**Events:**
- `update:modelValue` - 值更新事件

---

### Checkbox

**Props:**
- `modelValue?: boolean` - 双向绑定值
- `label?: string` - 标签文本
- `disabled?: boolean` - 禁用状态
- `size?: 'sm' | 'md' | 'lg'` - 尺寸

**Events:**
- `update:modelValue` - 值更新事件

---

### Switch

**Props:**
- `modelValue?: boolean` - 双向绑定值
- `label?: string` - 标签文本
- `disabled?: boolean` - 禁用状态
- `size?: 'sm' | 'md' | 'lg'` - 尺寸

**Events:**
- `update:modelValue` - 值更新事件

---

### RadioGroup

**Props:**
- `modelValue?: any` - 双向绑定值
- `options: RadioOption[] | string[] | number[]` - 选项数组
- `label?: string` - 标签文本
- `disabled?: boolean` - 禁用状态
- `orientation?: 'horizontal' | 'vertical'` - 布局方向（默认: 'vertical'）

**RadioOption 类型:**
```typescript
interface RadioOption<T = any> {
  label: string
  value: T
  description?: string
  disabled?: boolean
}
```

**示例:**
```vue
<RadioGroup
  v-model="selectedPlan"
  label="Select a plan"
  :options="[
    { label: 'Free', value: 'free', description: 'For personal use' },
    { label: 'Pro', value: 'pro', description: 'For professionals' },
  ]"
/>
```

---

### Listbox (Select)

**Props:**
- `modelValue?: any` - 双向绑定值
- `options: SelectOption[] | string[] | number[]` - 选项数组
- `label?: string` - 标签文本
- `placeholder?: string` - 占位符（默认: 'Select an option'）
- `size?: 'sm' | 'md' | 'lg'` - 尺寸
- `disabled?: boolean` - 禁用状态
- `required?: boolean` - 必填标记
- `error?: string` - 错误提示

**SelectOption 类型:**
```typescript
interface SelectOption<T = any> {
  label: string
  value: T
  disabled?: boolean
}
```

---

### Combobox

**Props:**
与 Listbox 相同，但支持搜索功能

**示例:**
```vue
<Combobox
  v-model="selectedFramework"
  label="Framework"
  placeholder="Search frameworks..."
  :options="frameworks"
/>
```

---

### Dialog

**Props:**
- `isOpen: boolean` - 对话框打开状态
- `title?: string` - 标题
- `description?: string` - 描述
- `size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full'` - 尺寸（默认: 'md'）
- `showClose?: boolean` - 显示关闭按钮（默认: true）

**Events:**
- `update:isOpen` - 打开状态更新
- `close` - 关闭事件

**Slots:**
- `default` - 主内容
- `header` - 自定义头部
- `footer` - 底部按钮区域

**示例:**
```vue
<Dialog
  :is-open="isOpen"
  @update:is-open="isOpen = $event"
  title="Confirm Action"
>
  <p>Are you sure?</p>

  <template #footer>
    <Button @click="isOpen = false" variant="ghost">Cancel</Button>
    <Button @click="confirm" variant="primary">Confirm</Button>
  </template>
</Dialog>
```

---

### DropdownMenu

**Props:**
- `align?: 'left' | 'right'` - 对齐方式（默认: 'right'）

**Slots:**
- `trigger` - 触发按钮内容
- `default` - 菜单项（使用 DropdownMenuItem）

**示例:**
```vue
<DropdownMenu>
  <template #trigger>
    <span>Options</span>
  </template>

  <DropdownMenuItem :icon="User" label="Profile" @click="goToProfile" />
  <DropdownMenuItem :icon="Settings" label="Settings" @click="openSettings" />
  <DropdownMenuItem :icon="LogOut" label="Logout" variant="danger" @click="logout" />
</DropdownMenu>
```

### DropdownMenuItem

**Props:**
- `label: string` - 菜单项文本
- `icon?: Component` - 图标组件
- `shortcut?: string` - 快捷键提示
- `disabled?: boolean` - 禁用状态
- `variant?: 'default' | 'danger'` - 变体

**Events:**
- `click` - 点击事件

---

### Tabs

**Props:**
- `tabs: TabItem[]` - 标签页配置数组
- `modelValue?: number` - 当前激活的标签页索引
- `variant?: 'pills' | 'underline'` - 样式变体（默认: 'pills'）

**TabItem 类型:**
```typescript
interface TabItem {
  label: string
  icon?: Component
  disabled?: boolean
}
```

**Slots:**
- `panel-{index}` - 对应索引的面板内容

**示例:**
```vue
<Tabs v-model="activeTab" :tabs="[
  { label: 'Tab 1' },
  { label: 'Tab 2' },
  { label: 'Tab 3' },
]">
  <template #panel-0>Content 1</template>
  <template #panel-1>Content 2</template>
  <template #panel-2>Content 3</template>
</Tabs>
```

---

### Popover

**Props:**
- `align?: 'left' | 'center' | 'right'` - 对齐方式（默认: 'center'）
- `width?: 'sm' | 'md' | 'lg' | 'xl'` - 宽度（默认: 'md'）

**Slots:**
- `trigger` - 触发按钮内容
- `default` - 弹出层内容

**示例:**
```vue
<Popover align="center" width="md">
  <template #trigger>
    <span>Show Info</span>
  </template>

  <div class="space-y-3">
    <h3>Popover Title</h3>
    <p>Some information here...</p>
  </div>
</Popover>
```

---

### Disclosure

**Props:**
- `title?: string` - 标题文本
- `variant?: 'default' | 'bordered'` - 样式变体（默认: 'default'）

**Slots:**
- `trigger` - 自定义触发按钮（接收 `{ open }` 参数）
- `default` - 可折叠内容

**示例:**
```vue
<Disclosure title="Click to expand" variant="bordered">
  <p>Hidden content that can be expanded...</p>
</Disclosure>
```

---

### Fieldset

**Props:**
- `legend?: string` - 字段集标题
- `description?: string` - 描述文本
- `disabled?: boolean` - 禁用整个字段集

**示例:**
```vue
<Fieldset legend="Personal Information" description="Please fill in your details">
  <Input label="Name" />
  <Input label="Email" type="email" />
</Fieldset>
```

---

## 主题定制

所有组件都支持深色模式，并且可以通过 UnoCSS 配置文件自定义主题颜色。

### 修改主色调

编辑 `uno.config.ts`:

```typescript
export default defineConfig({
  theme: {
    colors: {
      tech: {
        500: '#your-color',
        // ...
      },
    },
  },
})
```

### 使用深色模式

```vue
<script setup lang="ts">
import { useDark, useToggle } from '@vueuse/core'

const isDark = useDark()
const toggleDark = useToggle(isDark)
</script>

<template>
  <button @click="toggleDark">
    Toggle {{ isDark ? 'Light' : 'Dark' }} Mode
  </button>
</template>
```

## 图标使用

组件库使用 `lucide-vue-next` 图标库：

```vue
<script setup lang="ts">
import { Mail, Lock, User, Settings } from 'lucide-vue-next'
</script>

<template>
  <Button :left-icon="Mail">Send Email</Button>
</template>
```

查看所有可用图标: https://lucide.dev/icons/

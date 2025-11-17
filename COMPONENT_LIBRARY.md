# Modern UI Component Library

一个基于 Vue 3、UnoCSS 和 Headless UI 的现代化、科技感十足的扁平化 UI 组件库。

## 特性

✨ **现代化设计** - 优雅的极简主义美学与功能的完美平衡
🎨 **科技蓝主色调** - 清新柔和的渐变配色
🌗 **深色模式** - 支持亮色与暗色主题自动切换
⚡ **高性能动画** - 使用 @vueuse/motion 实现流畅的微交互
📦 **完整组件集** - 包含所有常用的表单和UI组件
🎯 **TypeScript** - 完整的类型支持
🔧 **灵活可定制** - 基于 UnoCSS 的原子化 CSS

## 技术栈

- **Vue 3** - 渐进式 JavaScript 框架
- **TypeScript** - 类型安全
- **UnoCSS** - 即时按需原子化 CSS 引擎
- **Headless UI** - 无样式、完全可访问的 UI 组件
- **@vueuse/motion** - Vue 组合式 API 的动画库
- **@vueuse/core** - Vue 组合式工具集
- **lucide-vue-next** - 精美的图标库

## 快速开始

### 安装依赖

```bash
pnpm install
```

### 启动开发服务器

```bash
pnpm dev
```

访问 http://localhost:5173/ 查看组件展示页面

### 构建生产版本

```bash
pnpm build
```

### 预览生产构建

```bash
pnpm preview
```

## 组件列表

### 表单组件 (Forms)

- **Button** - 按钮组件，支持多种变体、尺寸、图标和加载状态
- **Input** - 输入框组件，支持图标、错误提示和验证
- **Textarea** - 多行文本输入组件
- **Checkbox** - 复选框组件，带动画效果
- **Switch** - 开关组件，支持多种尺寸
- **Radio Group** - 单选按钮组，支持横向和纵向布局
- **Listbox** - 下拉选择组件
- **Combobox** - 可搜索的下拉选择组件
- **Fieldset** - 表单字段集组件

### UI 组件 (Components)

- **Dialog** - 模态对话框，带背景模糊效果
- **Dropdown Menu** - 下拉菜单组件
- **Popover** - 弹出层组件
- **Tabs** - 标签页组件，支持 pills 和 underline 两种风格
- **Disclosure** - 可折叠面板组件

## 使用示例

### 按钮

```vue
<script setup lang="ts">
import { Button } from '@/components/ui'
import { Zap } from 'lucide-vue-next'

const handleClick = () => {
  console.log('Clicked!')
}
</script>

<template>
  <Button variant="primary" @click="handleClick">
    Click Me
  </Button>

  <Button
    variant="primary"
    :left-icon="Zap"
    :loading="isLoading"
  >
    With Icon
  </Button>
</template>
```

### 输入框

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Input } from '@/components/ui'
import { Mail } from 'lucide-vue-next'

const email = ref('')
</script>

<template>
  <Input
    v-model="email"
    label="Email"
    type="email"
    placeholder="Enter your email"
    :left-icon="Mail"
    hint="We'll never share your email"
  />
</template>
```

### 对话框

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Dialog, Button } from '@/components/ui'

const isOpen = ref(false)
</script>

<template>
  <Button @click="isOpen = true">Open Dialog</Button>

  <Dialog
    :is-open="isOpen"
    @update:is-open="isOpen = $event"
    title="Welcome"
    description="This is a beautiful dialog"
  >
    <p>Dialog content goes here...</p>

    <template #footer>
      <Button @click="isOpen = false" variant="ghost">Cancel</Button>
      <Button @click="isOpen = false" variant="primary">Confirm</Button>
    </template>
  </Dialog>
</template>
```

### 标签页

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Tabs } from '@/components/ui'
import type { TabItem } from '@/components/ui'

const activeTab = ref(0)
const tabs: TabItem[] = [
  { label: 'Tab 1' },
  { label: 'Tab 2' },
  { label: 'Tab 3' },
]
</script>

<template>
  <Tabs v-model="activeTab" :tabs="tabs">
    <template #panel-0>Content 1</template>
    <template #panel-1>Content 2</template>
    <template #panel-2>Content 3</template>
  </Tabs>
</template>
```

## 设计系统

### 颜色系统

主要使用科技蓝（tech）和 primary 蓝色作为主色调：

- **Primary**: `#3b82f6` - `#1e3a8a`
- **Tech**: `#0ea5e9` - `#0c4a6e`

### 间距体系

- `spacing-xs`: `0.5rem` (8px)
- `spacing-sm`: `0.75rem` (12px)
- `spacing-md`: `1rem` (16px)
- `spacing-lg`: `1.5rem` (24px)
- `spacing-xl`: `2rem` (32px)

### 圆角

- `sm`: `0.375rem`
- `md`: `0.625rem`
- `lg`: `0.75rem`
- `xl`: `1rem`
- `2xl`: `1.5rem`

### 阴影

- `shadow-sm`: 细微阴影
- `shadow-md`: 中等阴影
- `shadow-lg`: 较大阴影
- `shadow-xl`: 超大阴影

## 主题切换

组件库内置了深色模式支持，使用 `@vueuse/core` 的 `useDark` 实现：

```vue
<script setup lang="ts">
import { useDark, useToggle } from '@vueuse/core'

const isDark = useDark()
const toggleTheme = useToggle(isDark)
</script>

<template>
  <button @click="toggleTheme">
    Toggle Theme
  </button>
</template>
```

## 项目结构

```
src/
├── components/
│   └── ui/
│       ├── Button.vue
│       ├── Input.vue
│       ├── Textarea.vue
│       ├── Checkbox.vue
│       ├── Switch.vue
│       ├── RadioGroup.vue
│       ├── Listbox.vue
│       ├── Combobox.vue
│       ├── Fieldset.vue
│       ├── Dialog.vue
│       ├── DropdownMenu.vue
│       ├── DropdownMenuItem.vue
│       ├── Popover.vue
│       ├── Tabs.vue
│       ├── Disclosure.vue
│       ├── types.ts
│       └── index.ts
├── App.vue          # 组件展示页面
├── main.ts
└── style.css
```

## 自定义配置

### UnoCSS 配置

编辑 `uno.config.ts` 来自定义颜色、间距等：

```typescript
export default defineConfig({
  theme: {
    colors: {
      primary: {
        // 自定义主色调
      },
    },
  },
})
```

## License

MIT

## 作者

Created with ❤️ using Vue 3 + UnoCSS + Headless UI

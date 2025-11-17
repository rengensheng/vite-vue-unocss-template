import { defineConfig, presetAttributify, presetIcons } from 'unocss'
import presetUno from '@unocss/preset-uno'

export default defineConfig({
  presets: [
    presetUno(),
    presetAttributify(),
    presetIcons({
      scale: 1.2,
      warn: true,
    }),
  ],
  theme: {
    colors: {
      primary: {
        50: '#eff6ff',
        100: '#dbeafe',
        200: '#bfdbfe',
        300: '#93c5fd',
        400: '#60a5fa',
        500: '#3b82f6',
        600: '#2563eb',
        700: '#1d4ed8',
        800: '#1e40af',
        900: '#1e3a8a',
      },
      tech: {
        50: '#f0f9ff',
        100: '#e0f2fe',
        200: '#bae6fd',
        300: '#7dd3fc',
        400: '#38bdf8',
        500: '#0ea5e9',
        600: '#0284c7',
        700: '#0369a1',
        800: '#075985',
        900: '#0c4a6e',
      },
    },
    borderRadius: {
      'sm': '0.375rem',
      'DEFAULT': '0.5rem',
      'md': '0.625rem',
      'lg': '0.75rem',
      'xl': '1rem',
      '2xl': '1.5rem',
    },
    boxShadow: {
      'sm': '0 1px 2px 0 rgb(0 0 0 / 0.05)',
      'DEFAULT': '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
      'md': '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
      'lg': '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
      'xl': '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
      'inner': 'inset 0 2px 4px 0 rgb(0 0 0 / 0.05)',
    },
  },
  shortcuts: {
    // 基础间距
    'spacing-xs': 'p-2',
    'spacing-sm': 'p-3',
    'spacing-md': 'p-4',
    'spacing-lg': 'p-6',
    'spacing-xl': 'p-8',

    // 卡片样式
    'card-base': 'bg-white dark:bg-gray-800 rounded-lg shadow-md',
    'card-hover': 'transition-all duration-300 hover:shadow-lg hover:-translate-y-1',

    // 渐变背景
    'gradient-primary': 'bg-gradient-to-r from-tech-500 to-primary-600',
    'gradient-secondary': 'bg-gradient-to-r from-tech-400 to-primary-500',

    // 文字样式
    'text-gradient': 'bg-clip-text text-transparent bg-gradient-to-r from-tech-500 to-primary-600',
  },
  safelist: [
    'dark',
    // 确保这些工具类被生成
    'pointer-events-none',
    'z-10',
    'absolute',
    'relative',
    'translate-y-1/2',
    '-translate-y-1/2',
    'translate-x-0.5',
    'translate-x-4',
    'translate-x-5',
    'translate-x-7',
  ],
})

import { createApp } from 'vue'
import { MotionPlugin } from '@vueuse/motion'
import router from "@/router"
import 'virtual:uno.css'
import '@unocss/reset/tailwind-compat.css'
import '@/components/ui/theme.css'
import './style.css'
import App from './App.vue'

const app = createApp(App)
app.use(MotionPlugin)
app.use(router)
app.mount('#app')

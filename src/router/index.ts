import { createRouter, createWebHashHistory } from "vue-router";

const router = createRouter({
  routes: [{
    path: '/',
    component: () => import("@/views/demo/index.vue")
  }],
  history: createWebHashHistory()
})

export default router
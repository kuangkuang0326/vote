import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import { isAuthenticated } from '../utils/auth'

import Home from '../views/Home.vue'
import PollList from '../views/PollList.vue'
import PollDetail from '../views/PollDetail.vue'
import Login from '../views/Login.vue'
import MyPolls from '../views/MyPolls.vue'
import CreatePoll from '../views/CreatePoll.vue'
import EditPoll from '../views/EditPoll.vue'
import PollStats from '../views/PollStats.vue'

declare module 'vue-router' {
  interface RouteMeta {
    title: string
    requiresAuth?: boolean
  }
}

const routes: RouteRecordRaw[] = [
  { path: '/', name: 'Home', component: Home, meta: { title: '首页' } },
  { path: '/polls', name: 'PollList', component: PollList, meta: { title: '投票列表' } },
  { path: '/polls/:id', name: 'PollDetail', component: PollDetail, meta: { title: '投票详情' } },
  { path: '/login', name: 'Login', component: Login, meta: { title: '登录' } },
  { path: '/my-polls', name: 'MyPolls', component: MyPolls, meta: { title: '我的投票', requiresAuth: true } },
  { path: '/create-poll', name: 'CreatePoll', component: CreatePoll, meta: { title: '创建投票', requiresAuth: true } },
  { path: '/edit-poll/:id', name: 'EditPoll', component: EditPoll, meta: { title: '编辑投票', requiresAuth: true } },
  { path: '/stats/:id', name: 'PollStats', component: PollStats, meta: { title: '投票统计', requiresAuth: true } }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, _from, next) => {
  document.title = `${to.meta.title} - 班级投票平台`

  if (to.meta.requiresAuth && !isAuthenticated()) {
    next({ name: 'Login', query: { redirect: to.fullPath } })
  } else {
    next()
  }
})

export default router

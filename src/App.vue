<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { isAuthenticated, getCurrentUserId, logout } from './utils/auth'

const router = useRouter()
const authed = ref(isAuthenticated())
const userId = ref(getCurrentUserId())

router.afterEach(() => {
  authed.value = isAuthenticated()
  userId.value = getCurrentUserId()
})

function handleLogout() {
  logout()
  authed.value = false
  userId.value = null
  router.push('/')
}
</script>

<template>
  <nav class="navbar">
    <div class="navbar-inner">
      <RouterLink to="/" class="brand">️ 班级投票平台</RouterLink>
      <div class="linking">
        <RouterLink to="/polls" active-class="active-link">投票列表</RouterLink>
        <RouterLink v-if="authed" to="/my-polls" active-class="active-link">我的投票</RouterLink>
        <RouterLink v-if="authed" to="/create-poll" active-class="active-link">+ 创建投票</RouterLink>
      </div>
      <div class="nav-auth">
        <template v-if="authed">
          <span class="user-chip">{{ userId }}</span>
          <button class="btn btn-outline btn-sm" @click="handleLogout">退出</button>
        </template>
        <RouterLink v-else to="/login" class="btn btn-primary btn-sm">登录</RouterLink>
      </div>
    </div>
  </nav>

  <main class="page-main">
    <RouterView />
  </main>
</template>

<style scoped>
.navbar {
  position: sticky;
  top: 0;
  z-index: 100;
  background: white;
  border-bottom: 1px solid #eeeeee;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05), 0 1px 2px rgba(0, 0, 0, 0.02);
}

.navbar-inner {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 20px;
  height: 64px;
  display: flex;
  align-items: center;
  gap: 24px;
}

.brand {
  font-size: 18px;
  font-weight: 700;
  color: #61b292;
  text-decoration: none;
  white-space: nowrap;
}

.linking {
  display: flex;
  align-items: center;
  gap: 4px;
  flex: 1;
}

.linking a {
  padding: 6px 14px;
  border-radius: 4px;
  color: #888888;
  font-size: 14px;
  font-weight: 500;
  text-decoration: none;
  transition: all 0.15s;
}

.linking a:hover,
.linking a.active-link {
  color: #61b292;
  background: #e8f5e9;
}

.nav-auth {
  display: flex;
  align-items: center;
  gap: 10px;
}

.user-chip {
  background: #e8f5e9;
  color: #61b292;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 600;
}

.page-main {
  flex: 1;
  padding: 32px 0 60px;
}
</style>

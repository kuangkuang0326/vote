<script setup lang="ts">
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { login, isAuthenticated } from '../utils/auth'

const router = useRouter()
const route = useRoute()

if (isAuthenticated()) router.replace('/')

const userId = ref('')
const error = ref('')

function handleLogin() {
  error.value = ''
  if (!userId.value.trim()) {
    error.value = '用户ID不能为空'
    return
  }
  login(userId.value.trim())
  const redirect = route.query.redirect as string
  router.push(redirect || '/')
}
</script>

<template>
  <div class="login-page">
    <div class="login-card card">
      <div class="login-header">
        <div class="login-icon">️</div>
        <h1>欢迎登录</h1>
        <p>班级投票平台</p>
      </div>

      <form @submit.prevent="handleLogin">
        <div class="form-group">
          <label class="form-label">用户ID</label>
          <input
            v-model="userId"
            class="form-input"
            placeholder="输入任意用户ID，如：user1、张三"
            autofocus
            maxlength="50"
          />
          <p v-if="error" class="form-error">{{ error }}</p>
          <p class="form-hint">输入任意用户名即可登录（无需密码）</p>
        </div>

        <button type="submit" class="btn btn-primary btn-lg full-btn">登录</button>
      </form>

      <div class="quick-ids">
        <span class="quick-label">快速登录：</span>
        <button
          v-for="id in ['user1', 'user2', 'admin']"
          :key="id"
          class="quick-btn"
          @click="userId = id"
        >{{ id }}</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.login-page {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 40px 20px;
}

.login-card {
  width: 100%;
  max-width: 420px;
}

.login-header {
  text-align: center;
  margin-bottom: 28px;
}

.login-icon {
  font-size: 48px;
  margin-bottom: 12px;
}

.login-header h1 {
  font-size: 24px;
  font-weight: 700;
  color: #333333;
  margin-bottom: 4px;
}

.login-header p {
  color: #888888;
  font-size: 14px;
}

.form-hint {
  color: #888888;
  font-size: 12px;
  margin-top: 4px;
}

.full-btn {
  width: 100%;
  justify-content: center;
}

.quick-ids {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid #eeeeee;
  flex-wrap: wrap;
}

.quick-label {
  font-size: 13px;
  color: #888888;
}

.quick-btn {
  padding: 4px 12px;
  border: 1px solid #eeeeee;
  border-radius: 20px;
  background: white;
  font-size: 13px;
  color: #61b292;
  cursor: pointer;
  transition: all 0.15s;
}

.quick-btn:hover {
  background: #e8f5e9;
  border-color: #61b292;
}
</style>

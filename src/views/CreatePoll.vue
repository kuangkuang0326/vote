<script setup lang="ts">
import { useRouter } from 'vue-router'
import PollForm from '../components/PollForm.vue'
import { createPoll, type Poll } from '../utils/polls'
import { getCurrentUserId } from '../utils/auth'

const router = useRouter()

function handleSubmit(data: Partial<Poll>) {
  const creatorId = getCurrentUserId()!
  createPoll({
    title: data.title,
    description: data.description,
    options: data.options,
    deadline: new Date(data.deadline || Date.now()).getTime(),
    creatorId
  })
  router.push('/my-polls')
}
</script>

<template>
  <div class="container">
    <div class="page-header">
      <RouterLink to="/my-polls" class="back-link">← 返回我的投票</RouterLink>
      <h1 class="page-title" style="margin-top:8px">创建投票</h1>
      <p class="page-subtitle">发起一个新的投票，收集大家的意见</p>
    </div>

    <div class="card form-card">
      <PollForm submit-text="发布投票" @submit="handleSubmit" />
    </div>
  </div>
</template>

<style scoped>
.back-link {
  font-size: 14px;
  color: #888888;
}

.form-card {
  max-width: 640px;
}
</style>

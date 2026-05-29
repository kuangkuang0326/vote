<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import PollForm from '../components/PollForm.vue'
import { getPollById, updatePoll } from '../utils/polls'
import { getCurrentUserId } from '../utils/auth'
import type { Poll } from '../utils/polls'

const route = useRoute()
const router = useRouter()
const poll = ref<Poll | null>(null)
const unauthorized = ref(false)

onMounted(() => {
  const id = Number(route.params.id)
  const found = getPollById(id)
  if (!found) { router.push('/my-polls'); return }
  if (found.creatorId !== getCurrentUserId()) {
    unauthorized.value = true
    return
  }
  poll.value = found
})

// datetime-local format: YYYY-MM-DDTHH:mm
function toDatetimeLocal(ts: number): string {
  const d = new Date(ts)
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`
}

const initialData = computed(() =>
  poll.value
    ? {
        title: poll.value.title,
        description: poll.value.description,
        options: poll.value.options,
        deadline: toDatetimeLocal(poll.value.deadline)
      } as any
    : undefined
)

function handleSubmit(data: Partial<Poll>) {
  if (!poll.value || !data.deadline) return
  updatePoll(poll.value.id, {
    title: data.title,
    description: data.description,
    deadline: new Date(data.deadline).getTime()
  })
  router.push('/my-polls')
}
</script>

<template>
  <div class="container">
    <div class="page-header">
      <RouterLink to="/my-polls" class="back-link">← 返回我的投票</RouterLink>
      <h1 class="page-title" style="margin-top:8px">编辑投票</h1>
    </div>

    <div v-if="unauthorized" class="alert alert-danger">
      您没有权限编辑这个投票
      <RouterLink to="/my-polls" style="margin-left:8px">返回我的投票</RouterLink>
    </div>

    <div v-else-if="poll" class="card form-card">
      <PollForm
        :initial-data="initialData"
        :edit-mode="true"
        submit-text="保存修改"
        @submit="handleSubmit"
      />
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

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import type { Poll } from '../utils/polls'
import { formatDate } from '../utils/polls'

const props = defineProps<{ poll: Poll }>()
const router = useRouter()

const desc = computed(() =>
  props.poll.description.length > 100
    ? props.poll.description.slice(0, 100) + '...'
    : props.poll.description
)
</script>

<template>
  <div class="poll-card" @click="router.push(`/polls/${poll.id}`)">
    <div class="card-top">
      <span :class="['badge', poll.status === 'active' ? 'badge-active' : 'badge-ended']">
        {{ poll.status === 'active' ? '进行中' : '已结束' }}
      </span>
      <span class="vote-count">{{ poll.totalVotes }} 票</span>
    </div>
    <h3 class="card-title">{{ poll.title }}</h3>
    <p class="card-desc">{{ desc }}</p>
    <div class="card-footer">
      <span class="options-count">{{ poll.options.length }} 个选项</span>
      <span class="deadline">截止：{{ formatDate(poll.deadline) }}</span>
    </div>
  </div>
</template>

<style scoped>
.poll-card {
  background: #ffffff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05), 0 1px 2px rgba(0, 0, 0, 0.02);
  padding: 20px;
  cursor: pointer;
  transition: all 0.2s;
  border: 1px solid transparent;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.poll-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05), 0 2px 4px rgba(0, 0, 0, 0.02);
  border-color: #e8f5e9;
}

.card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.vote-count {
  font-size: 13px;
  color: #888888;
  font-weight: 600;
}

.card-title {
  font-size: 16px;
  font-weight: 700;
  color: #333333;
  line-height: 1.4;
}

.card-desc {
  font-size: 13px;
  color: #888888;
  line-height: 1.5;
  flex: 1;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: #888888;
  padding-top: 10px;
  border-top: 1px solid #eeeeee;
}
</style>

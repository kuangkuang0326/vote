<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import VoteOption from '../components/VoteOption.vue'
import ResultChart from '../components/ResultChart.vue'
import { getPollById, vote, hasVoted, isCreator, deletePoll, formatDate } from '../utils/polls'
import { isAuthenticated } from '../utils/auth'
import type { Poll } from '../utils/polls'

const route = useRoute()
const router = useRouter()

const poll = ref<Poll | null>(null)
const message = ref('')
const msgType = ref<'success' | 'danger' | 'info'>('info')
const authed = ref(isAuthenticated())
const voted = ref(false)
const creator = ref(false)

function loadPoll() {
  const id = Number(route.params.id)
  poll.value = getPollById(id) || null
  if (poll.value) {
    voted.value = hasVoted(id)
    creator.value = isCreator(id)
  }
}

onMounted(loadPoll)

const showOptions = computed(() =>
  poll.value?.status === 'active' && authed.value && !voted.value
)

const showChart = computed(() =>
  voted.value || poll.value?.status === 'ended'
)

function handleVote(optionId: number) {
  if (!poll.value) return
  const result = vote(poll.value.id, optionId)
  message.value = result.message
  msgType.value = result.success ? 'success' : 'danger'
  if (result.success) loadPoll()
}

function handleDelete() {
  if (!poll.value || !confirm('确定要删除这个投票吗？')) return
  deletePoll(poll.value.id)
  router.push('/my-polls')
}

function timeLeft(deadline: number): string {
  const diff = deadline - Date.now()
  if (diff <= 0) return '已结束'
  const d = Math.floor(diff / 86400000)
  const h = Math.floor((diff % 86400000) / 3600000)
  if (d > 0) return `剩余 ${d} 天 ${h} 小时`
  const m = Math.floor((diff % 3600000) / 60000)
  return `剩余 ${h} 小时 ${m} 分钟`
}
</script>

<template>
  <div class="container">
    <div v-if="!poll" class="empty-state">
      <div class="empty-state-icon"></div>
      <p class="empty-state-title">投票不存在</p>
      <RouterLink to="/polls" class="btn btn-primary" style="margin-top:16px">返回列表</RouterLink>
    </div>

    <template v-else>
      <div class="back-row">
        <RouterLink to="/polls" class="back-link">← 返回列表</RouterLink>
        <div v-if="creator" class="creator-actions">
          <RouterLink :to="`/edit-poll/${poll.id}`" class="btn btn-outline btn-sm">编辑</RouterLink>
          <button class="btn btn-danger btn-sm" @click="handleDelete">删除</button>
          <RouterLink :to="`/stats/${poll.id}`" class="btn btn-outline btn-sm">统计</RouterLink>
        </div>
      </div>

      <div class="detail-card card">
        <div class="poll-header">
          <div class="title-row">
            <h1 class="poll-title">{{ poll.title }}</h1>
            <span :class="['badge', poll.status === 'active' ? 'badge-active' : 'badge-ended']">
              {{ poll.status === 'active' ? '进行中' : '已结束' }}
            </span>
          </div>
          <p class="poll-desc">{{ poll.description }}</p>
          <div class="poll-meta">
            <span>截止：{{ formatDate(poll.deadline) }}</span>
            <span v-if="poll.status === 'active'" class="time-left">{{ timeLeft(poll.deadline) }}</span>
            <span>共 {{ poll.totalVotes }} 票</span>
          </div>
        </div>

        <hr class="divider" />

        <div v-if="message" :class="['alert', `alert-${msgType}`]">{{ message }}</div>

        <!-- Not logged in -->
        <div v-if="!authed && poll.status === 'active'" class="alert alert-info">
          请 <RouterLink to="/login">登录</RouterLink> 后参与投票
        </div>

        <!-- Voting options -->
        <div v-if="showOptions" class="vote-section">
          <h3 class="section-label">请选择你支持的选项：</h3>
          <div class="options-list">
            <VoteOption
              v-for="opt in poll.options"
              :key="opt.id"
              :option="opt"
              @vote="handleVote"
            />
          </div>
        </div>

        <!-- Disabled options (not logged in) -->
        <div v-else-if="!authed" class="vote-section">
          <h3 class="section-label">投票选项：</h3>
          <div class="options-list">
            <VoteOption
              v-for="opt in poll.options"
              :key="opt.id"
              :option="opt"
              :disabled="true"
            />
          </div>
        </div>

        <!-- Results chart -->
        <div v-if="showChart" class="result-section">
          <h3 class="section-label">
            {{ voted ? '您已投票，当前结果：' : '投票结果：' }}
          </h3>
          <ResultChart :options="poll.options" :total="poll.totalVotes" />
          <p class="total-votes">共 {{ poll.totalVotes }} 人参与投票</p>
        </div>
      </div>
    </template>
  </div>
</template>

<style scoped>
.back-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.back-link {
  font-size: 14px;
  color: #888888;
}

.creator-actions {
  display: flex;
  gap: 8px;
}

.detail-card {
  max-width: 720px;
}

.poll-header {
  margin-bottom: 4px;
}

.title-row {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 12px;
}

.poll-title {
  font-size: 22px;
  font-weight: 700;
  flex: 1;
  line-height: 1.3;
}

.poll-desc {
  color: #888888;
  font-size: 15px;
  margin-bottom: 14px;
  line-height: 1.6;
}

.poll-meta {
  display: flex;
  gap: 20px;
  font-size: 13px;
  color: #888888;
  flex-wrap: wrap;
}

.time-left {
  color: #ffb74d;
  font-weight: 600;
}

.section-label {
  font-size: 15px;
  font-weight: 600;
  color: #333333;
  margin-bottom: 14px;
}

.vote-section, .result-section {
  margin-top: 20px;
}

.options-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.total-votes {
  text-align: center;
  color: #888888;
  font-size: 14px;
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid #eeeeee;
}
</style>

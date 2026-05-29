<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import ResultChart from '../components/ResultChart.vue'
import { getPollById, isCreator, formatDate } from '../utils/polls'
import type { Poll } from '../utils/polls'

const route = useRoute()
const router = useRouter()
const poll = ref<Poll | null>(null)
const unauthorized = ref(false)

onMounted(() => {
  const id = Number(route.params.id)
  const found = getPollById(id)
  if (!found) { router.push('/my-polls'); return }
  if (!isCreator(id)) { unauthorized.value = true; return }
  poll.value = found
})

function participation(poll: Poll): string {
  return poll.totalVotes > 0 ? `${poll.voters.length} 人` : '0 人'
}

function topOption(poll: Poll) {
  return poll.options.reduce((a, b) => (a.votes >= b.votes ? a : b))
}
</script>

<template>
  <div class="container">
    <div class="page-header">
      <RouterLink to="/my-polls" class="back-link">← 返回我的投票</RouterLink>
      <h1 class="page-title" style="margin-top:8px">投票统计</h1>
    </div>

    <div v-if="unauthorized" class="alert alert-danger">
      您没有权限查看此投票的统计数据
    </div>

    <template v-else-if="poll">
      <!-- Summary cards -->
      <div class="stats-summary grid-3" style="margin-bottom:24px">
        <div class="stat-card card">
          <div class="stat-value">{{ poll.totalVotes }}</div>
          <div class="stat-label">总票数</div>
        </div>
        <div class="stat-card card">
          <div class="stat-value">{{ participation(poll) }}</div>
          <div class="stat-label">参与人数</div>
        </div>
        <div class="stat-card card">
          <div class="stat-value">{{ poll.options.length }}</div>
          <div class="stat-label">选项数量</div>
        </div>
      </div>

      <!-- Main card -->
      <div class="card">
        <div class="poll-info">
          <div class="info-row">
            <h2 class="poll-title">{{ poll.title }}</h2>
            <span :class="['badge', poll.status === 'active' ? 'badge-active' : 'badge-ended']">
              {{ poll.status === 'active' ? '进行中' : '已结束' }}
            </span>
          </div>
          <p class="poll-desc">{{ poll.description }}</p>
          <div class="meta-row">
            <span>创建时间：{{ formatDate(poll.createTime) }}</span>
            <span>截止时间：{{ formatDate(poll.deadline) }}</span>
          </div>
        </div>

        <hr class="divider" />

        <h3 class="section-label">投票结果分布</h3>
        <ResultChart :options="poll.options" :total="poll.totalVotes" />

        <hr class="divider" />

        <div v-if="poll.totalVotes > 0" class="winner-section">
          <h3 class="section-label">领先选项</h3>
          <div class="winner-card">
            <span class="winner-icon"></span>
            <div>
              <div class="winner-text">{{ topOption(poll).text }}</div>
              <div class="winner-stats">
                {{ topOption(poll).votes }} 票 ·
                {{ poll.totalVotes > 0 ? Math.round(topOption(poll).votes / poll.totalVotes * 100) : 0 }}%
              </div>
            </div>
          </div>
        </div>

        <div v-if="poll.voters.length > 0" class="voters-section">
          <hr class="divider" />
          <h3 class="section-label">已参与用户（{{ poll.voters.length }}人）</h3>
          <div class="voters-list">
            <span v-for="v in poll.voters" :key="v" class="voter-chip">{{ v }}</span>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<style scoped>
.back-link {
  font-size: 14px;
  color: #888888;
}

.stat-card {
  text-align: center;
}

.stat-value {
  font-size: 32px;
  font-weight: 800;
  color: #61b292;
  line-height: 1;
  margin-bottom: 6px;
}

.stat-label {
  font-size: 14px;
  color: #888888;
}

.poll-info {
  margin-bottom: 4px;
}

.info-row {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 10px;
}

.poll-title {
  font-size: 20px;
  font-weight: 700;
  flex: 1;
}

.poll-desc {
  color: #888888;
  font-size: 14px;
  margin-bottom: 12px;
}

.meta-row {
  display: flex;
  gap: 24px;
  font-size: 13px;
  color: #888888;
  flex-wrap: wrap;
}

.section-label {
  font-size: 15px;
  font-weight: 600;
  margin-bottom: 14px;
}

.winner-card {
  display: flex;
  align-items: center;
  gap: 16px;
  background: #e8f5e9;
  border-radius: 4px;
  padding: 16px 20px;
}

.winner-icon {
  font-size: 28px;
}

.winner-text {
  font-size: 16px;
  font-weight: 700;
  color: #61b292;
}

.winner-stats {
  font-size: 14px;
  color: #888888;
  margin-top: 4px;
}

.voters-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.voter-chip {
  background: #fcfcfc;
  border: 1px solid #eeeeee;
  border-radius: 20px;
  padding: 3px 12px;
  font-size: 13px;
  color: #888888;
}
</style>

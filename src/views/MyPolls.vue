<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getMyPolls, deletePoll, formatDate } from '../utils/polls'
import type { Poll } from '../utils/polls'

const polls = ref<Poll[]>([])

function load() {
  polls.value = getMyPolls()
}

onMounted(load)

function handleDelete(poll: Poll) {
  if (!confirm(`确定删除"${poll.title}"吗？此操作不可撤销。`)) return
  deletePoll(poll.id)
  load()
}
</script>

<template>
  <div class="container">
    <div class="page-header">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px">
        <div>
          <h1 class="page-title">我的投票</h1>
          <p class="page-subtitle">管理你创建的所有投票</p>
        </div>
        <RouterLink to="/create-poll" class="btn btn-primary">+ 创建新投票</RouterLink>
      </div>
    </div>

    <div v-if="polls.length === 0" class="empty-state">
      <div class="empty-state-icon"></div>
      <p class="empty-state-title">还没有创建投票</p>
      <p>点击右上角按钮创建你的第一个投票</p>
      <RouterLink to="/create-poll" class="btn btn-primary" style="margin-top:16px">立即创建</RouterLink>
    </div>

    <div v-else class="polls-table card">
      <table>
        <thead>
          <tr>
            <th>投票标题</th>
            <th>状态</th>
            <th>总票数</th>
            <th>截止时间</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="poll in polls" :key="poll.id">
            <td class="title-cell">
              <RouterLink :to="`/polls/${poll.id}`" class="poll-link">{{ poll.title }}</RouterLink>
            </td>
            <td>
              <span :class="['badge', poll.status === 'active' ? 'badge-active' : 'badge-ended']">
                {{ poll.status === 'active' ? '进行中' : '已结束' }}
              </span>
            </td>
            <td class="center">{{ poll.totalVotes }}</td>
            <td class="date-cell">{{ formatDate(poll.deadline) }}</td>
            <td>
              <div class="action-btns">
                <RouterLink :to="`/stats/${poll.id}`" class="btn btn-outline btn-sm">统计</RouterLink>
                <RouterLink :to="`/edit-poll/${poll.id}`" class="btn btn-outline btn-sm">编辑</RouterLink>
                <button class="btn btn-danger btn-sm" @click="handleDelete(poll)">删除</button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.polls-table {
  padding: 0;
  overflow: hidden;
}

table {
  width: 100%;
  border-collapse: collapse;
}

thead {
  background: #fcfcfc;
}

th {
  padding: 12px 16px;
  font-size: 13px;
  font-weight: 600;
  color: #888888;
  text-align: left;
  border-bottom: 1px solid #eeeeee;
}

td {
  padding: 14px 16px;
  font-size: 14px;
  border-bottom: 1px solid #eeeeee;
  vertical-align: middle;
}

tr:last-child td {
  border-bottom: none;
}

tr:hover td {
  background: #fcfcfc;
}

.title-cell {
  max-width: 280px;
}

.poll-link {
  font-weight: 600;
  color: #333333;
}

.poll-link:hover {
  color: #61b292;
}

.center {
  text-align: center;
}

.date-cell {
  color: #888888;
  font-size: 13px;
}

.action-btns {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}
</style>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import PollCard from '../components/PollCard.vue'
import { getPolls } from '../utils/polls'
import type { Poll } from '../utils/polls'
import { isAuthenticated } from '../utils/auth'

const hotPolls = ref<Poll[]>([])
const newPolls = ref<Poll[]>([])
const authed = ref(isAuthenticated())

onMounted(() => {
  const polls = getPolls()
  hotPolls.value = [...polls].sort((a, b) => b.totalVotes - a.totalVotes).slice(0, 3)
  newPolls.value = [...polls].sort((a, b) => b.createTime - a.createTime).slice(0, 3)
})
</script>

<template>
  <div class="container">
    <!-- Hero -->
    <section class="hero">
      <div class="hero-content">
        <h1>快来投票</h1>
        <p>快来快来快来投票</p>
        <div class="hero-actions">
          <RouterLink to="/polls" class="btn btn-primary btn-lg">浏览投票</RouterLink>
          <RouterLink v-if="authed" to="/create-poll" class="btn btn-outline btn-lg">创建投票</RouterLink>
          <RouterLink v-else to="/login" class="btn btn-outline btn-lg">登录参与</RouterLink>
        </div>
      </div>
      <div class="hero-stats">
        <div class="stat-box">
          <span class="stat-num">{{ hotPolls.length + newPolls.length }}</span>
          <span class="stat-label">当前投票</span>
        </div>
        <div class="stat-box">
          <span class="stat-num">
            {{ hotPolls.reduce((s, p) => s + p.totalVotes, 0) + newPolls.filter(p => !hotPolls.includes(p)).reduce((s, p) => s + p.totalVotes, 0) }}
          </span>
          <span class="stat-label">总投票数</span>
        </div>
      </div>
    </section>

    <!-- Hot polls -->
    <section class="section">
      <div class="section-header">
        <h2 class="section-title"> 热门投票</h2>
        <RouterLink to="/polls" class="see-all">查看全部</RouterLink>
      </div>
      <div class="grid-3">
        <PollCard v-for="p in hotPolls" :key="p.id" :poll="p" />
      </div>
    </section>

    <!-- New polls -->
    <section class="section">
      <div class="section-header">
        <h2 class="section-title"> 最新投票</h2>
        <RouterLink to="/polls" class="see-all">查看全部</RouterLink>
      </div>
      <div class="grid-3">
        <PollCard v-for="p in newPolls" :key="p.id" :poll="p" />
      </div>
    </section>

    <!-- CTA -->
    <section v-if="!authed" class="cta-section">
      <h2>想参与投票？</h2>
      <p>登录后即可投票、创建和管理属于你的投票</p>
      <RouterLink to="/login" class="btn btn-primary btn-lg">立即登录</RouterLink>
    </section>
  </div>
</template>

<style scoped>
.hero {
  background: #61b292;
  border-radius: 8px;
  padding: 48px 40px;
  color: white;
  margin-bottom: 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
  flex-wrap: wrap;
}

.hero-badge {
  display: inline-block;
  background: rgba(255,255,255,0.2);
  padding: 4px 14px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 600;
  margin-bottom: 12px;
}

.hero h1 {
  font-size: 32px;
  font-weight: 800;
  color: white;
  margin-bottom: 12px;
  line-height: 1.2;
}

.hero p {
  font-size: 15px;
  color: rgba(255,255,255,0.85);
  margin-bottom: 24px;
  max-width: 420px;
}

.hero-actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.hero-actions .btn-primary {
  background: white;
  color: #61b292;
}

.hero-actions .btn-outline {
  border-color: rgba(255,255,255,0.5);
  color: white;
  background: transparent;
}

.hero-stats {
  display: flex;
  gap: 20px;
}

.stat-box {
  background: rgba(255,255,255,0.15);
  border-radius: 4px;
  padding: 16px 24px;
  text-align: center;
}

.stat-num {
  display: block;
  font-size: 28px;
  font-weight: 800;
  color: white;
}

.stat-label {
  font-size: 13px;
  color: rgba(255,255,255,0.8);
}

.section {
  margin-bottom: 40px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.section-title {
  font-size: 20px;
  font-weight: 700;
}

.see-all {
  font-size: 14px;
  color: #61b292;
}

.cta-section {
  background: #ffffff;
  border-radius: 8px;
  padding: 48px;
  text-align: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05), 0 1px 2px rgba(0, 0, 0, 0.02);
}

.cta-section h2 {
  font-size: 24px;
  font-weight: 700;
  margin-bottom: 8px;
}

.cta-section p {
  color: #888888;
  margin-bottom: 20px;
}
</style>

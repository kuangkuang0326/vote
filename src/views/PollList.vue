<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import PollCard from '../components/PollCard.vue'
import { getPolls } from '../utils/polls'
import type { Poll } from '../utils/polls'

type FilterType = 'all' | 'active' | 'ended'

const allPolls = ref<Poll[]>([])
const filter = ref<FilterType>('all')
const search = ref('')

onMounted(() => {
  allPolls.value = getPolls()
})

const filtered = computed(() => {
  let list = allPolls.value
  if (filter.value !== 'all') list = list.filter(p => p.status === filter.value)
  if (search.value.trim()) {
    const q = search.value.trim().toLowerCase()
    list = list.filter(p => p.title.toLowerCase().includes(q))
  }
  return list
})
</script>

<template>
  <div class="container">
    <div class="page-header">
      <h1 class="page-title">投票列表</h1>
      <p class="page-subtitle">参与进行中的投票，查看已结束的投票结果</p>
    </div>

    <div class="toolbar">
      <div class="filter-tabs">
        <button
          v-for="tab in [
            { key: 'all', label: '全部' },
            { key: 'active', label: '进行中' },
            { key: 'ended', label: '已结束' }
          ]"
          :key="tab.key"
          class="tab-btn"
          :class="{ active: filter === tab.key }"
          @click="filter = tab.key as FilterType"
        >{{ tab.label }}</button>
      </div>
      <input
        v-model="search"
        class="form-input search-input"
        placeholder="搜索投票标题..."
      />
    </div>

    <div v-if="filtered.length > 0" class="grid-3">
      <PollCard v-for="p in filtered" :key="p.id" :poll="p" />
    </div>

    <div v-else class="empty-state">
      <div class="empty-state-icon">️</div>
      <p class="empty-state-title">暂无投票</p>
      <p>{{ search ? '没有找到匹配的投票' : '还没有任何投票' }}</p>
    </div>
  </div>
</template>

<style scoped>
.toolbar {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 24px;
  flex-wrap: wrap;
}

.filter-tabs {
  display: flex;
  background: white;
  border: 1px solid #eeeeee;
  border-radius: 4px;
  padding: 3px;
  gap: 2px;
}

.tab-btn {
  padding: 6px 16px;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  color: #888888;
  background: transparent;
  cursor: pointer;
  transition: all 0.15s;
  font-weight: 500;
}

.tab-btn.active {
  background: #61b292;
  color: white;
}

.search-input {
  flex: 1;
  min-width: 200px;
  max-width: 320px;
}
</style>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import type { PollOption } from '../utils/polls'

const props = defineProps<{
  options: PollOption[]
  total: number
}>()

const COLORS = ['red', 'green', 'blue', 'orange', 'purple', 'black', 'white',]
const items = ref<any>(props.options.map((o, i) => ({
  ...o,
  pct: 0,
  color: COLORS[i % COLORS.length]
})))
onMounted(() => {
  setTimeout(() => {
    items.value = props.options.map((o, i) => ({
      ...o,
      pct: props.total > 0 ? Math.round((o.votes / props.total) * 100) : 0,
      color: COLORS[i % COLORS.length]
    }))
 }, 0)
})
</script>

<template>
  <div class="chart">
    <div v-for="item in items" :key="item.id" class="chart-row">
      <div class="row-label">
        <span class="dot" :style="{ background: item.color }"></span>
        <span class="label-text">{{ item.text }}</span>
        <span class="label-pct">{{ item.pct }}%</span>
      </div>
      <div class="bar-track">
        <div
          class="bar-fill"
          :style="{ width: (item.pct ?? 0 )+ '%', background: item.color }"
        ></div>
      </div>
      <span class="votes-count">{{ item.votes }} 票</span>
    </div>
  </div>
</template>

<style scoped>
.chart {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.chart-row {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.row-label {
  display: flex;
  align-items: center;
  gap: 8px;
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  flex-shrink: 0;
}

.label-text {
  flex: 1;
  font-size: 14px;
  color: #333333;
  font-weight: 500;
}

.label-pct {
  font-size: 13px;
  color: #888888;
  font-weight: 600;
  min-width: 36px;
  text-align: right;
}

.bar-track {
  height: 10px;
  background: #fcfcfc;
  border-radius: 10px;
  overflow: hidden;
}

.bar-fill {
  height: 100%;
  width: 0%;
  border-radius: 10px;
  transition: all 0.6s ease-in-out;
}

.votes-count {
  font-size: 13px;
  color: #888888;
  text-align: right;
}
</style>

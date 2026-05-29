<script setup lang="ts">
import type { PollOption } from '../utils/polls'

defineProps<{
  option: PollOption
  disabled?: boolean
}>()

const emit = defineEmits<{
  vote: [optionId: number]
}>()
</script>

<template>
  <button
    class="vote-option"
    :class="{ disabled }"
    :disabled="disabled"
    @click="!disabled && emit('vote', option.id)"
  >
    <span class="option-text">{{ option.text }}</span>
    <span class="arrow">→</span>
  </button>
</template>

<style scoped>
.vote-option {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 18px;
  background: white;
  border: 2px solid #eeeeee;
  border-radius: 4px;
  font-size: 15px;
  color: #333333;
  cursor: pointer;
  transition: all 0.15s;
  text-align: left;
}

.vote-option:hover:not(.disabled) {
  border-color: #61b292;
  background: #e8f5e9;
  color: #61b292;
}

.vote-option.disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.arrow {
  color: #888888;
  font-size: 18px;
}

.vote-option:hover:not(.disabled) .arrow {
  color: #61b292;
}
</style>

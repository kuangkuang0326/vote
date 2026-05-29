<script setup lang="ts">
import { ref, watch } from 'vue'
import type { Poll } from '../utils/polls'

const props = defineProps<{
  initialData?: Partial<Poll>
  submitText?: string
  editMode?: boolean
}>()

const emit = defineEmits<{
  submit: [data: Partial<Poll>]
}>()

const defaultData: Partial<Poll> = {
  title: '',
  description: '',
  options: [{ id: 0, votes: 0, text: '' }],
  deadline: Infinity
}

const form = ref<Partial<Poll>>(
  JSON.parse(JSON.stringify(props.initialData ?? defaultData))
)

watch(() => props.initialData, (val) => {
  if (val) form.value = JSON.parse(JSON.stringify(val))
})
const errors = ref<Record<string, string>>({})

function addOption() {
  const optionLength = form.value.options?.length ?? -1;
  if (optionLength < 10) {
    form.value.options!.push({ text: '', id: Math.random(), votes: 0 })
  }
}

function removeOption(idx: number) {
  const optionLength = form.value.options?.length ?? -1;
  if (optionLength > 2) {
    form.value.options!.splice(idx, 1)
  }
}

function validate(): boolean {
  errors.value = {}
  if (!form.value.title?.trim()) errors.value.title = '标题不能为空'
  if (!form.value.description?.trim()) errors.value.description = '描述不能为空'
  if (!form.value.deadline) {
    errors.value.deadline = '截止时间不能为空'
  } else if (new Date(form.value.deadline).getTime() <= Date.now()) {
    errors.value.deadline = '截止时间必须在未来'
  }
  if (!props.editMode) {
    form.value.options!.forEach((o, i) => {
      if (!o.text.trim()) errors.value[`option_${i}`] = '选项不能为空'
    })
  }
  return Object.keys(errors.value).length === 0
}

function handleSubmit() {
  if (validate()) emit('submit', JSON.parse(JSON.stringify(form.value)))
}
</script>

<template>
  <form @submit.prevent="handleSubmit">
    <div class="form-group">
      <label class="form-label">投票标题 <span class="required">*</span></label>
      <input v-model="form.title" class="form-input" placeholder="请输入投票标题" maxlength="100" />
      <p v-if="errors.title" class="form-error">{{ errors.title }}</p>
    </div>

    <div class="form-group">
      <label class="form-label">投票描述 <span class="required">*</span></label>
      <textarea v-model="form.description" class="form-textarea" placeholder="请描述本次投票的目的和背景" rows="3" maxlength="500"></textarea>
      <p v-if="errors.description" class="form-error">{{ errors.description }}</p>
    </div>

    <div v-if="!editMode" class="form-group">
      <label class="form-label">投票选项 <span class="required">*</span>（2~10个）</label>
      <div class="options-list">
        <div v-for="(opt, idx) in form.options" :key="idx" class="option-row">
          <span class="option-num">{{ idx + 1 }}</span>
          <input
            v-model="opt.text"
            class="form-input"
            :placeholder="`选项 ${idx + 1}`"
            maxlength="100"
          />
          <button
            type="button"
            class="btn-remove"
            :disabled="Number(form.options?.length) <= 2"
            @click="removeOption(idx)"
            title="删除此选项"
          ></button>
          <p v-if="errors[`option_${idx}`]" class="form-error inline-err">{{ errors[`option_${idx}`] }}</p>
        </div>
      </div>
      <button
        v-if="Number(form.options?.length) < 10"
        type="button"
        class="btn btn-outline btn-sm add-option"
        @click="addOption"
      >+ 添加选项</button>
    </div>

    <div v-if="editMode" class="edit-notice">
      投票已发布后不允许修改选项，以保证数据一致性
    </div>

    <div class="form-group">
      <label class="form-label">截止时间 <span class="required">*</span></label>
      <input v-model="form.deadline" type="datetime-local" class="form-input" />
      <p v-if="errors.deadline" class="form-error">{{ errors.deadline }}</p>
    </div>

    <button type="submit" class="btn btn-primary btn-lg submit-btn">
      {{ submitText || '提交' }}
    </button>
  </form>
</template>

<style scoped>
.required {
  color: #e57373;
}

.options-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 10px;
}

.option-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.option-num {
  width: 24px;
  height: 24px;
  background: #e8f5e9;
  color: #61b292;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 700;
  flex-shrink: 0;
}

.btn-remove {
  width: 28px;
  height: 28px;
  border-radius: 4px;
  background: white;
  font-size: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  cursor: pointer;
}

.btn-remove:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.inline-err {
  width: 100%;
  margin: 0;
}

.add-option {
  margin-top: 4px;
}

.edit-notice {
  color: #92400e;
  border: 1px solid #fcd34d;
  border-radius: 4px;
  padding: 10px 14px;
  font-size: 13px;
  margin-bottom: 18px;
}

.submit-btn {
  width: 100%;
  justify-content: center;
  margin-top: 8px;
}
</style>

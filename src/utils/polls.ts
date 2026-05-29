import { getCurrentUserId } from './auth'

const POLLS_KEY = 'voting_polls'

export interface PollOption {
  id: number
  text: string
  votes: number
}

export interface Poll {
  id: number
  title: string
  description: string
  options: PollOption[]
  creatorId: string
  deadline: number
  status: 'active' | 'ended'
  voters: string[]
  totalVotes: number
  createTime: number
}

function generateSampleData(): Poll[] {
  const now = Date.now()
  return [
    {
      id: 1,
      title: 'test1',
      description: 'clclc',
      options: [
        { id: 1, text: 'abc', votes: 42 },
        { id: 2, text: '32', votes: 38 },
        { id: 3, text: '12', votes: 25 },
        { id: 4, text: '1234', votes: 31 }
      ],
      creatorId: 'admin',
      deadline: now + 7 * 24 * 60 * 60 * 1000,
      status: 'active',
      voters: ['user1', 'user2', 'user3'],
      totalVotes: 136,
      createTime: now - 3 * 24 * 60 * 60 * 1000
    },
    {
      id: 2,
      title: 'test2',
      description: 'kbkbk',
      options: [
        { id: 1, text: '12424', votes: 18 },
        { id: 2, text: 'frg', votes: 22 },
        { id: 3, text: 'des', votes: 30 }
      ],
      creatorId: 'user1',
      deadline: now + 3 * 24 * 60 * 60 * 1000,
      status: 'active',
      voters: [],
      totalVotes: 70,
      createTime: now - 1 * 24 * 60 * 60 * 1000
    },
    {
      id: 3,
      title: 'test3',
      description: 'fjowaiejfoianvbweuovhoaijrev',
      options: [
        { id: 1, text: 'hanbao', votes: 15 },
        { id: 2, text: '菠萝', votes: 20 },
        { id: 3, text: ' tomato', votes: 8 }
      ],
      creatorId: 'user2',
      deadline: now - 2 * 24 * 60 * 60 * 1000,
      status: 'ended',
      voters: ['user1', 'user3'],
      totalVotes: 43,
      createTime: now - 10 * 24 * 60 * 60 * 1000
    },
    {
      id: 4,
      title: 'test4',
      description: 'sygcuscsdvevbdf',
      options: [
        { id: 1, text: '12', votes: 5 },
        { id: 2, text: 'dew', votes: 12 },
        { id: 3, text: '1221312e3', votes: 8 }
      ],
      creatorId: 'user1',
      deadline: now + 5 * 24 * 60 * 60 * 1000,
      status: 'active',
      voters: ['user2'],
      totalVotes: 25,
      createTime: now - 2 * 24 * 60 * 60 * 1000
    }
  ]
}

export function loadPolls(): Poll[] {
  const data = localStorage.getItem(POLLS_KEY)
  if (!data) {
    const sample = generateSampleData()
    savePolls(sample)
    return sample
  }
  return JSON.parse(data) as Poll[]
}

export function savePolls(polls: Poll[]): void {
  localStorage.setItem(POLLS_KEY, JSON.stringify(polls))
}

export function updatePollStatus(): Poll[] {
  const polls = loadPolls()
  const now = Date.now()
  let changed = false
  polls.forEach(poll => {
    if (poll.status === 'active' && now > poll.deadline) {
      poll.status = 'ended'
      changed = true
    }
  })
  if (changed) savePolls(polls)
  return polls
}

export function getPolls(): Poll[] {
  return updatePollStatus()
}

export function getPollById(id: number): Poll | undefined {
  return getPolls().find(p => p.id === id)
}

export function getMyPolls(): Poll[] {
  const userId = getCurrentUserId()
  if (!userId) return []
  return getPolls().filter(p => p.creatorId === userId)
}

export function createPoll(pollData: Partial<Poll>): Poll {
  const polls = loadPolls()
  const newPoll: Poll = {
    id: Date.now(),
    title: pollData.title || '',
    description: pollData.description || '',
    options: (pollData.options || []).map((o, i) => ({ id: i + 1, text: o.text, votes: 0 })),
    creatorId: pollData.creatorId || '',
    deadline: pollData.deadline || Date.now(),
    status: 'active',
    voters: [],
    totalVotes: 0,
    createTime: Date.now()
  }
  polls.push(newPoll)
  savePolls(polls)
  return newPoll
}

export function updatePoll(pollId: number, updates: Partial<Poll>): boolean {
  const polls = loadPolls()
  const idx = polls.findIndex(p => p.id === pollId)
  if (idx === -1) return false
  polls[idx] = { ...polls[idx], ...updates }
  savePolls(polls)
  return true
}

export function deletePoll(pollId: number): boolean {
  const polls = loadPolls()
  const idx = polls.findIndex(p => p.id === pollId)
  if (idx === -1) return false
  polls.splice(idx, 1)
  savePolls(polls)
  return true
}

export function vote(pollId: number, optionId: number): { success: boolean; message: string } {
  const userId = getCurrentUserId()
  if (!userId) return { success: false, message: '请先登录' }

  const polls = loadPolls()
  const poll = polls.find(p => p.id === pollId)
  if (!poll) return { success: false, message: '投票不存在' }
  if (poll.status === 'ended') return { success: false, message: '投票已结束' }
  if (Date.now() > poll.deadline) {
    poll.status = 'ended'
    savePolls(polls)
    return { success: false, message: '投票已过期' }
  }
  if (poll.voters.includes(userId)) return { success: false, message: '您已经投过票了' }

  const option = poll.options.find(o => o.id === optionId)
  if (!option) return { success: false, message: '选项不存在' }

  option.votes++
  poll.totalVotes++
  poll.voters.push(userId)
  savePolls(polls)
  return { success: true, message: '投票成功！' }
}

export function hasVoted(pollId: number): boolean {
  const userId = getCurrentUserId()
  if (!userId) return false
  const poll = getPollById(pollId)
  return poll ? poll.voters.includes(userId) : false
}

export function isCreator(pollId: number): boolean {
  const userId = getCurrentUserId()
  if (!userId) return false
  const poll = getPollById(pollId)
  return poll ? poll.creatorId === userId : false
}

export function formatDate(timestamp: number): string {
  return new Date(timestamp).toLocaleString()
}

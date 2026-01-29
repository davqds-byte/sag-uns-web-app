export interface Question {
  q: string
  sub: string[]
  isNew?: boolean
}

export interface GameRoom {
  id: string
  code: string
  players: string[]
  currentTurnIndex: number
  currentCard: Question
  votedSubs: Record<string, number>
  activeSubReply: number
  createdAt: string
}

export interface Player {
  name: string
  joinedAt: string
}

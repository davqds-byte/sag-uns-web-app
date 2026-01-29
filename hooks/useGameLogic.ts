import { useState, useCallback } from 'react'
import type { Question } from '@/lib/types'
import { allQuestions } from '@/lib/questions'

export const useGameLogic = () => {
  const [seenQuestions, setSeenQuestions] = useState(new Set<string>())
  const [currentCard, setCurrentCard] = useState<Question>({ q: 'Prêt!', sub: [] })
  const [votedSubs, setVotedSubs] = useState<Record<string, number>>({})
  const [activeSubReply, setActiveSubReply] = useState(-1)

  const getUniqueCard = useCallback(() => {
    const unseen = allQuestions.filter((q) => !seenQuestions.has(q.q))

    if (unseen.length === 0) {
      setSeenQuestions(new Set())
      unseen.push(...allQuestions)
    }

    const card = unseen[Math.floor(Math.random() * unseen.length)]
    setSeenQuestions((prev) => new Set([...prev, card.q]))

    return { ...card, isNew: true }
  }, [seenQuestions])

  const drawNewCard = useCallback(() => {
    const newCard = getUniqueCard()
    setCurrentCard(newCard)
    setVotedSubs({})
    setActiveSubReply(-1)
    return newCard
  }, [getUniqueCard])

  const voteSub = useCallback((playerName: string, index: number) => {
    setVotedSubs((prev) => ({
      ...prev,
      [playerName]: index,
    }))
  }, [])

  const selectReply = useCallback((index: number) => {
    setActiveSubReply(index)
  }, [])

  const reset = useCallback(() => {
    setCurrentCard({ q: 'Prêt!', sub: [] })
    setVotedSubs({})
    setActiveSubReply(-1)
  }, [])

  return {
    currentCard,
    setCurrentCard,
    votedSubs,
    setVotedSubs,
    activeSubReply,
    setActiveSubReply,
    drawNewCard,
    voteSub,
    selectReply,
    reset,
    seenQuestions,
  }
}

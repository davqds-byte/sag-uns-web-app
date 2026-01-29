'use client'

import React, { useState, useEffect } from 'react'
import { SetupScreen } from '@/components/SetupScreen'
import { StatusBar } from '@/components/StatusBar'
import { TurnInfo } from '@/components/TurnInfo'
import { QuestionCard } from '@/components/QuestionCard'
import { AnsweringList } from '@/components/AnsweringList'
import { VotingGrid } from '@/components/VotingGrid'
import { Toast } from '@/components/Toast'
import { supabase } from '@/lib/supabase'
import { allQuestions } from '@/lib/questions'
import type { Question, GameRoom } from '@/lib/types'

export default function Home() {
  const [screen, setScreen] = useState<'setup' | 'game'>('setup')
  const [roomCode, setRoomCode] = useState('')
  const [playerName, setPlayerName] = useState('')
  const [players, setPlayers] = useState<string[]>([])
  const [currentTurnIndex, setCurrentTurnIndex] = useState(0)
  const [currentCard, setCurrentCard] = useState<Question>({ q: 'Prêt!', sub: [] })
  const [votedSubs, setVotedSubs] = useState<Record<string, number>>({})
  const [activeSubReply, setActiveSubReply] = useState(-1)
  const [error, setError] = useState('')
  const [toast, setToast] = useState({ message: '', show: false })
  const [seenQuestions, setSeenQuestions] = useState(new Set<string>())
  const [isLoading, setIsLoading] = useState(false)

  const activePlayer = players[currentTurnIndex]
  const isMyTurn = activePlayer === playerName
  const isHost = players[0] === playerName

  // Create room in Supabase
  const handleCreateRoom = async (name: string) => {
    if (!name.trim()) {
      setError('Veuillez entrer votre nom!')
      return
    }

    setIsLoading(true)
    try {
      const code = Math.floor(1000 + Math.random() * 9000).toString()
      
      // Create room in Supabase
      const { data, error: createError } = await supabase
        .from('rooms')
        .insert({
          code,
          created_by: name,
          players: [name],
          current_turn_index: 0,
          is_active: true,
        })
        .select()
        .single()

      if (createError) {
        console.error('Supabase create room error:', createError)
        setError('Erreur lors de la création du salon (Supabase).')
        setIsLoading(false)
        return
      }

      console.log('Room created in Supabase:', data)

      setPlayerName(name)
      setRoomCode(code)
      setPlayers([name])
      setScreen('game')
      showToast('Salon créé! Partagez le code avec vos amis.')
      
      // Start listening to room changes
      subscribeToRoom(code)
    } catch (err) {
      setError('Erreur lors de la création du salon.')
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  // Join room in Supabase
  const handleJoinRoom = async (name: string, code: string) => {
    if (!name.trim()) {
      setError('Veuillez entrer votre nom!')
      return
    }
    if (code.length !== 4) {
      setError('Code invalide. Entrez un code à 4 chiffres.')
      return
    }

    setIsLoading(true)
    try {
      // Fetch room from Supabase
      const { data: room, error: fetchError } = await supabase
        .from('rooms')
        .select('*')
        .eq('code', code)
        .single()

      if (fetchError || !room) {
        console.error('Supabase fetch room error:', fetchError)
        setError('Salon non trouvé. Vérifiez le code.')
        setIsLoading(false)
        return
      }

      const currentPlayers = room.players || []
      
      // Check if player name already exists
      if (currentPlayers.includes(name)) {
        setError('Ce nom est déjà utilisé dans ce salon!')
        return
      }

      // Add player to room
      const updatedPlayers = [...currentPlayers, name]
      const { error: updateError } = await supabase
        .from('rooms')
        .update({ players: updatedPlayers })
        .eq('code', code)

      if (updateError) {
        console.error('Supabase update room players error:', updateError)
        setError('Impossible d\'ajouter le joueur au salon.')
        setIsLoading(false)
        return
      }

      setPlayerName(name)
      setRoomCode(code)
      setPlayers(updatedPlayers)
      setCurrentTurnIndex(room.current_turn_index || 0)
      setScreen('game')
      showToast(`Bienvenue ${name}!`)
      
      // Start listening to room changes
      subscribeToRoom(code)
    } catch (err) {
      setError('Erreur lors de la connexion au salon.')
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  // Subscribe to room changes in real-time
  const subscribeToRoom = (code: string) => {
    const subscription = supabase
      .channel(`room-${code}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'rooms',
          filter: `code=eq.${code}`,
        },
        (payload) => {
          console.log('Realtime payload for room', code, payload)
          const updated = payload.new as any
          if (updated) {
            console.log('Applying updated room state:', updated)
            setPlayers(updated.players || [])
            setCurrentTurnIndex(updated.current_turn_index || 0)
            setVotedSubs(updated.voted_subs || {})
            setActiveSubReply(updated.active_sub_reply ?? -1)
            if (updated.current_card) {
              setCurrentCard(updated.current_card)
            }
          }
        }
      )
      .subscribe()

    return subscription
  }

  // Call subscribeToRoom on mount if room code exists
  useEffect(() => {
    if (roomCode && screen === 'game') {
      console.log('useEffect subscribing to room:', roomCode)
      subscribeToRoom(roomCode)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roomCode, screen])

  // Draw new card
  const handleDrawCard = async () => {
    const unseen = allQuestions.filter((q) => !seenQuestions.has(q.q))
    const pool = unseen.length > 0 ? unseen : allQuestions
    const newCard = pool[Math.floor(Math.random() * pool.length)]

    setSeenQuestions((prev) => new Set([...prev, newCard.q]))
    setCurrentCard({ ...newCard, isNew: true })
    setVotedSubs({})
    setActiveSubReply(-1)

    // Update in Supabase
    try {
      await supabase
        .from('rooms')
        .update({
          current_card: { ...newCard, isNew: true },
          voted_subs: {},
          active_sub_reply: -1,
        })
        .eq('code', roomCode)
    } catch (err) {
      console.error('Error updating card:', err)
    }

    showToast('Nouvelle carte tirée!')
  }

  // Vote for sub-question
  const handleVoteSub = async (index: number) => {
    setVotedSubs((prev) => ({
      ...prev,
      [playerName]: index,
    }))

    // Update in Supabase
    try {
      const { data: room } = await supabase
        .from('rooms')
        .select('voted_subs')
        .eq('code', roomCode)
        .single()

      const updated = { ...(room?.voted_subs || {}), [playerName]: index }
      await supabase
        .from('rooms')
        .update({ voted_subs: updated })
        .eq('code', roomCode)
    } catch (err) {
      console.error('Error recording vote:', err)
    }

    showToast('Vote enregistré!')
  }

  // Select reply
  const handleSelectReply = async (index: number) => {
    setActiveSubReply(index)

    // Update in Supabase
    try {
      await supabase
        .from('rooms')
        .update({ active_sub_reply: index })
        .eq('code', roomCode)
    } catch (err) {
      console.error('Error selecting reply:', err)
    }

    showToast('Réponse sélectionnée!')
  }

  // Next player
  const handleNextPlayer = async () => {
    const nextIdx = (currentTurnIndex + 1) % players.length
    setCurrentTurnIndex(nextIdx)
    setVotedSubs({})
    setActiveSubReply(-1)

    // Update in Supabase
    try {
      await supabase
        .from('rooms')
        .update({
          current_turn_index: nextIdx,
          voted_subs: {},
          active_sub_reply: -1,
        })
        .eq('code', roomCode)
    } catch (err) {
      console.error('Error updating turn:', err)
    }

    showToast(`À ${players[nextIdx]} de jouer!`)
  }

  // Copy room code
  const handleCopyCode = () => {
    navigator.clipboard.writeText(roomCode)
    showToast('Code copié!')
  }

  const showToast = (message: string) => {
    setToast({ message, show: true })
    setTimeout(() => setToast({ message, show: false }), 3000)
  }

  // Format voted sub-questions for display
  const votedSubQuestions = currentCard.sub
    .map((text, index) => {
      const voters = Object.entries(votedSubs)
        .filter(([_, voteIndex]) => voteIndex === index)
        .map(([voter]) => voter)

      return {
        text,
        index,
        votes: voters.length,
        voters,
        isSelected: activeSubReply === index,
      }
    })
    .filter((item) => item.votes > 0)

  // Find my vote
  const myVote = votedSubs[playerName] ?? null

  if (screen === 'setup') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-bg-gradient-1 to-bg-gradient-2 flex flex-col items-center justify-center p-5 relative overflow-hidden">
        {/* Background shapes */}
        <div className="absolute w-96 h-96 bg-pink-300 rounded-full blur-3xl opacity-60 -top-32 -left-32"></div>
        <div className="absolute w-72 h-72 bg-blue-400 rounded-full blur-3xl opacity-60 -bottom-16 -right-16"></div>

        <header className="text-center mb-6 z-10 animate-fade-in-down">
          <h1 className="text-5xl font-bold text-white drop-shadow-lg mb-1">🗨️ Sag uns!</h1>
          <p className="text-white text-lg opacity-90">Das Kartenspiel für eure Runde</p>
        </header>

        <SetupScreen
          onCreateRoom={handleCreateRoom}
          onJoinRoom={handleJoinRoom}
          error={error}
        />

        <Toast message={toast.message} show={toast.show} />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-bg-gradient-1 to-bg-gradient-2 flex flex-col items-center justify-center p-5 relative overflow-hidden">
      {/* Background shapes */}
      <div className="absolute w-96 h-96 bg-pink-300 rounded-full blur-3xl opacity-60 -top-32 -left-32"></div>
      <div className="absolute w-72 h-72 bg-blue-400 rounded-full blur-3xl opacity-60 -bottom-16 -right-16"></div>

      <header className="text-center mb-6 z-10 animate-fade-in-down">
        <h1 className="text-5xl font-bold text-white drop-shadow-lg mb-1">🗨️ Sag uns!</h1>
        <p className="text-white text-lg opacity-90">Das Kartenspiel für eure Runde</p>
      </header>

      <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl relative z-10 animate-fade-in-up">
        <StatusBar roomCode={roomCode} playerCount={players.length} onCopyCode={handleCopyCode} />

        <TurnInfo isActive={isMyTurn} playerName={activePlayer || 'N/A'} />

        <QuestionCard question={currentCard.q} isNew={currentCard.isNew || false} />

        {isMyTurn ? (
          <div>
            {currentCard.sub.length === 0 ? (
              <button
                onClick={handleDrawCard}
                disabled={isLoading}
                className="w-full py-4 rounded-xl border-none font-bold text-base cursor-pointer transition-all font-poppins mb-3 bg-primary text-white shadow-lg hover:bg-primary-dark hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                🎴 Tirer la carte suivante
              </button>
            ) : (
              <div>
                <div className="text-center mb-3 text-sm text-text-light">
                  Choisis une question pour répondre
                </div>
                <AnsweringList subQuestions={votedSubQuestions} onSelect={handleSelectReply} />
                {activeSubReply !== -1 && (
                  <button
                    onClick={handleNextPlayer}
                    className="w-full py-4 rounded-xl border-none font-bold text-base cursor-pointer transition-all font-poppins bg-gray-300 text-text-dark shadow-lg hover:bg-gray-400 hover:-translate-y-0.5"
                  >
                    ➡️ Joueur suivant
                  </button>
                )}
              </div>
            )}
          </div>
        ) : (
          <div>
            <div className="text-center mb-3 text-sm text-text-light">
              📝 Vote pour une question supplémentaire
            </div>
            <VotingGrid subQuestions={currentCard.sub} myVote={myVote} onVote={handleVoteSub} />
            {currentCard.sub.length === 0 && (
              <div className="bg-gray-100 text-text-light p-8 rounded-xl border border-dashed border-gray-300 text-center text-sm">
                Le joueur tire une carte...
              </div>
            )}
          </div>
        )}
      </div>

      <Toast message={toast.message} show={toast.show} />
    </div>
  )
}

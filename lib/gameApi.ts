import { supabase } from './supabase'
import type { GameRoom } from './types'

/**
 * Game API - Supabase integration functions
 * Use these functions to interact with Supabase for multiplayer gameplay
 */

/**
 * Create a new game room
 */
export async function createGameRoom(code: string, createdBy: string, players: string[]) {
  const { data, error } = await supabase
    .from('rooms')
    .insert({
      code,
      created_by: createdBy,
      players,
      current_turn_index: 0,
      current_card: null,
      voted_subs: {},
      active_sub_reply: -1,
      is_active: true,
    })
    .select()
    .single()

  if (error) throw error
  return data
}

/**
 * Get a game room by code
 */
export async function getGameRoom(code: string) {
  const { data, error } = await supabase
    .from('rooms')
    .select('*')
    .eq('code', code)
    .single()

  if (error) throw error
  return data as GameRoom
}

/**
 * Add player to room
 */
export async function addPlayerToRoom(code: string, playerName: string) {
  const room = await getGameRoom(code)

  const { data, error } = await supabase
    .from('rooms')
    .update({
      players: [...(room.players || []), playerName],
    })
    .eq('code', code)
    .select()
    .single()

  if (error) throw error
  return data
}

/**
 * Update current card
 */
export async function updateCurrentCard(code: string, card: any) {
  const { data, error } = await supabase
    .from('rooms')
    .update({
      current_card: card,
      voted_subs: {},
      active_sub_reply: -1,
    })
    .eq('code', code)
    .select()
    .single()

  if (error) throw error
  return data
}

/**
 * Record vote for sub-question
 */
export async function recordVote(code: string, playerName: string, subIndex: number) {
  const room = await getGameRoom(code)
  const votedSubs = room.votedSubs || {}

  const { data, error } = await supabase
    .from('rooms')
    .update({
      voted_subs: {
        ...votedSubs,
        [playerName]: subIndex,
      },
    })
    .eq('code', code)
    .select()
    .single()

  if (error) throw error
  return data
}

/**
 * Select reply for active player
 */
export async function selectReply(code: string, subIndex: number) {
  const { data, error } = await supabase
    .from('rooms')
    .update({
      active_sub_reply: subIndex,
    })
    .eq('code', code)
    .select()
    .single()

  if (error) throw error
  return data
}

/**
 * Move to next player
 */
export async function nextTurn(code: string) {
  const room = await getGameRoom(code)
  const nextIdx = (room.currentTurnIndex + 1) % room.players.length

  const { data, error } = await supabase
    .from('rooms')
    .update({
      current_turn_index: nextIdx,
      voted_subs: {},
      active_sub_reply: -1,
    })
    .eq('code', code)
    .select()
    .single()

  if (error) throw error
  return data
}

/**
 * Log game action (optional, for analytics)
 */
export async function logGameAction(
  roomCode: string,
  playerName: string,
  action: string,
  actionData: any = null
) {
  const { error } = await supabase.from('game_logs').insert({
    room_code: roomCode,
    player_name: playerName,
    action,
    action_data: actionData,
  })

  if (error) console.error('Error logging action:', error)
}

/**
 * Subscribe to room updates (real-time)
 */
export function subscribeToRoom(code: string, callback: (data: GameRoom) => void) {
  const subscription = supabase
    .channel(`room:${code}`)
    .on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'rooms',
        filter: `code=eq.${code}`,
      },
      (payload) => {
        callback(payload.new as GameRoom)
      }
    )
    .subscribe()

  return subscription
}

/**
 * Close room
 */
export async function closeRoom(code: string) {
  const { error } = await supabase.from('rooms').update({ is_active: false }).eq('code', code)

  if (error) throw error
}

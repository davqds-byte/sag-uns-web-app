import React from 'react'

interface TurnInfoProps {
  isActive: boolean
  playerName: string
}

export const TurnInfo: React.FC<TurnInfoProps> = ({ isActive, playerName }) => {
  return (
    <div
      className={`text-center text-lg font-bold mb-5 px-3 py-3 rounded-lg border-2 border-dashed transition-all ${
        isActive
          ? 'text-primary bg-opacity-10 bg-primary border-primary animate-pulse'
          : 'text-text-light bg-gray-100 border-gray-300'
      }`}
    >
      {isActive ? '🎯 Tu es à ton tour!' : `🎤 ${playerName} répond...`}
    </div>
  )
}

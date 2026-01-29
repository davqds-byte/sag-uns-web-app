import React from 'react'
import { Copy } from 'lucide-react'

interface StatusBarProps {
  roomCode: string
  playerCount: number
  onCopyCode: () => void
}

export const StatusBar: React.FC<StatusBarProps> = ({ roomCode, playerCount, onCopyCode }) => {
  return (
    <div className="bg-white px-5 py-3 rounded-full mb-5 flex justify-between items-center shadow-md border border-gray-100">
      <div className="flex items-center gap-2">
        <span className="text-xs text-gray-400 font-medium mr-1">CODE</span>
        <span className="text-lg font-bold text-primary tracking-widest">{roomCode}</span>
        <button
          onClick={onCopyCode}
          className="bg-none border-none p-0 m-0 w-auto text-text-light hover:text-primary cursor-pointer text-sm transition-colors"
          title="Code copier"
        >
          <Copy size={16} />
        </button>
      </div>
      <div className="bg-gradient-to-r from-bg-gradient-1 to-bg-gradient-2 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
        <span>👥</span>
        <span>{playerCount}</span>
      </div>
    </div>
  )
}

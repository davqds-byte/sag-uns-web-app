import React from 'react'

interface SubQuestion {
  text: string
  index: number
  votes: number
  voters: string[]
  isSelected: boolean
}

interface AnsweringListProps {
  subQuestions: SubQuestion[]
  onSelect: (index: number) => void
}

export const AnsweringList: React.FC<AnsweringListProps> = ({ subQuestions, onSelect }) => {
  if (subQuestions.length === 0) {
    return (
      <div className="bg-gray-100 text-text-light p-8 rounded-xl border border-dashed border-gray-300 text-center text-sm">
        Attendre les votes des autres...
      </div>
    )
  }

  return (
    <div className="mb-5 max-h-64 overflow-y-auto pr-1">
      {subQuestions.map((sub) => (
        <div
          key={sub.index}
          onClick={() => onSelect(sub.index)}
          className={`bg-white border-2 rounded-xl p-4 mb-2.5 cursor-pointer transition-all ${
            sub.isSelected
              ? 'bg-green-50 border-accent shadow-lg'
              : 'border-gray-200 hover:border-gray-300 hover:translate-x-1'
          }`}
        >
          <div className="font-bold text-text-dark text-base mb-1 pr-5">{sub.text}</div>
          <div className="text-text-light text-xs font-medium flex items-center gap-1">
            🗳️ {sub.votes} vote{sub.votes > 1 ? 's' : ''} ({sub.voters.join(', ')})
          </div>
          {sub.isSelected && <div className="absolute right-4 top-1/2 -translate-y-1/2 text-xl">💬</div>}
        </div>
      ))}
    </div>
  )
}

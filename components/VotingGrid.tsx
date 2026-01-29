import React from 'react'

interface VotingGridProps {
  subQuestions: string[]
  myVote: number | null
  onVote: (index: number) => void
}

export const VotingGrid: React.FC<VotingGridProps> = ({ subQuestions, myVote, onVote }) => {
  if (subQuestions.length === 0) {
    return (
      <div className="bg-gray-100 text-text-light p-8 rounded-xl border border-dashed border-gray-300 text-center text-sm">
        Le joueur tire une carte...
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-2.5 mb-6">
      {subQuestions.map((text, index) => (
        <button
          key={index}
          onClick={() => onVote(index)}
          className={`bg-white border-2 px-3 py-4 rounded-xl cursor-pointer transition-all text-sm font-medium text-center shadow-sm ${
            myVote === index
              ? 'bg-primary text-white border-primary shadow-lg'
              : 'border-gray-300 text-text-dark hover:border-primary hover:bg-gray-50'
          }`}
        >
          {text}
        </button>
      ))}
    </div>
  )
}

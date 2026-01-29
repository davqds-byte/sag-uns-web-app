import React from 'react'

interface QuestionCardProps {
  question: string
  isNew: boolean
}

export const QuestionCard: React.FC<QuestionCardProps> = ({ question, isNew }) => {
  return (
    <div className="relative">
      <div className="bg-gradient-to-br from-bg-gradient-1 to-bg-gradient-2 text-white rounded-2xl px-5 py-8 my-5 text-xl font-bold text-center shadow-lg min-h-[140px] flex items-center justify-center relative overflow-hidden transition-transform hover:scale-105">
        <div className="absolute text-white opacity-20 text-6xl leading-none -top-4 left-4 font-serif z-0 pointer-events-none">❝</div>
        <span className="relative z-10">{question}</span>
      </div>
      {isNew && (
        <div className="absolute top-3 right-3 bg-danger text-white px-2.5 py-1 rounded-lg text-xs font-bold tracking-wider shadow-md z-20">
          NEU
        </div>
      )}
    </div>
  )
}

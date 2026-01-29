import type { Question } from './types'

const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions'

export async function generateQuestion(): Promise<Question> {
  const apiKey = process.env.NEXT_PUBLIC_GROQ_API_KEY

  if (!apiKey) {
    console.error('GROQ_API_KEY not configured, using fallback questions')
    throw new Error('GROQ API key not configured')
  }

  try {
    const response = await fetch(GROQ_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'mixtral-8x7b-32768',
        messages: [
          {
            role: 'user',
            content: 'Génère 1 question osée et 8 sous-questions en JSON au format: { "q": "...", "sub": ["...", "...", ...] }. Réponds UNIQUEMENT avec le JSON valide, sans texte supplémentaire.',
          },
        ],
        temperature: 0.7,
        max_tokens: 500,
      }),
    })

    if (!response.ok) {
      const error = await response.json()
      console.error('GROQ API error:', error)
      throw new Error('Failed to generate question')
    }

    const data = await response.json()
    const content = data.choices[0].message.content

    // Parse JSON from response
    const jsonMatch = content.match(/\{[\s\S]*\}/)
    if (!jsonMatch) {
      throw new Error('Invalid JSON in response')
    }

    const question: Question = JSON.parse(jsonMatch[0])
    return {
      ...question,
      isNew: true,
    }
  } catch (error) {
    console.error('Error generating question:', error)
    throw error
  }
}

// Fallback for local question generation
export function generateQuestionLocal(): Question {
  const questions: Question[] = [
    {
      q: "Quel est ton plus grand rêve et pourquoi?",
      sub: ["Depuis combien de temps?", "Y as-tu travaillé?", "Qui le sait?", "Possible à réaliser?", "Qu'attends-tu?", "Souvent y penser?", "Y crois-tu vraiment?", "Oseras-tu?"]
    },
  ]

  return {
    ...questions[Math.floor(Math.random() * questions.length)],
    isNew: true,
  }
}

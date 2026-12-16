import { describe, expect, it } from 'vitest'
import { pickQuestion } from './quiz'
import type { Question } from './types'

const mk = (id: string, topic: Question['topic'], level: Question['level']): Question => ({
  id,
  topic,
  level,
  question: id,
  options: ['a', 'b', 'c', 'd'],
  answer: 0,
  explanation: '',
  sources: [],
})

const all = [
  mk('a1', 'algoritmi', 1),
  mk('a2', 'algoritmi', 1),
  mk('a3', 'algoritmi', 2),
  mk('d1', 'database', 1),
]

describe('pickQuestion', () => {
  it('filtra per topic e livello', () => {
    for (let i = 0; i < 20; i++) {
      const q = pickQuestion(all, 'algoritmi', 1)
      expect(['a1', 'a2']).toContain(q?.id)
    }
  })

  it('restituisce undefined se la combinazione è vuota', () => {
    expect(pickQuestion(all, 'sicurezza', 3)).toBeUndefined()
  })

  it('evita la domanda appena vista quando possibile', () => {
    expect(pickQuestion(all, 'algoritmi', 1, 'a1', () => 0)?.id).toBe('a2')
  })

  it('ripete la stessa domanda se è l’unica disponibile', () => {
    expect(pickQuestion(all, 'database', 1, 'd1')?.id).toBe('d1')
  })
})

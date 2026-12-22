import { describe, expect, it } from 'vitest'
import { pickQuestion, shuffleOptions } from './quiz'
import type { Question } from './types'
import algoritmi from './data/algoritmi.json'
import database from './data/database.json'
import networking from './data/networking.json'
import sistemi from './data/sistemi-operativi.json'
import sicurezza from './data/sicurezza.json'
import systemDesign from './data/system-design.json'
import devops from './data/devops.json'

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

  it('evita le domande già viste in sessione', () => {
    expect(pickQuestion(all, 'algoritmi', 1, ['a1'], () => 0)?.id).toBe('a2')
  })

  it('a pool esaurito non ripete subito l’ultima', () => {
    expect(pickQuestion(all, 'algoritmi', 1, ['a1', 'a2'], () => 0)?.id).toBe('a1')
  })

  it('ripete la stessa domanda se è l’unica disponibile', () => {
    expect(pickQuestion(all, 'database', 1, ['d1'])?.id).toBe('d1')
  })
})

describe('shuffleOptions', () => {
  const q: Question = { ...mk('x', 'algoritmi', 1), options: ['uno', 'due', 'tre', 'quattro'], answer: 2 }

  it('mantiene la risposta corretta come testo', () => {
    for (let i = 0; i < 50; i++) {
      const s = shuffleOptions(q)
      expect(s.options[s.answer]).toBe('tre')
      expect([...s.options].sort()).toEqual([...q.options].sort())
    }
  })
})

describe('dati delle domande', () => {
  const data = [...algoritmi, ...database, ...networking, ...sistemi, ...sicurezza, ...systemDesign, ...devops] as Question[]

  it('ogni combinazione argomento/livello ha almeno 10 domande', () => {
    const topics = new Set(data.map((q) => q.topic))
    for (const t of topics) {
      for (const l of [1, 2, 3] as const) {
        const n = data.filter((q) => q.topic === t && q.level === l).length
        expect(n, `${t} livello ${l}`).toBeGreaterThanOrEqual(10)
      }
    }
  })

  // la lunghezza non deve rivelare la risposta (a caso sarebbe il 25%)
  const cells = [...new Set(data.map((q) => `${q.topic}|${q.level}`))]
  it.each(cells)('%s: la risposta corretta è raramente la più lunga', (cell) => {
    const pool = data.filter((q) => `${q.topic}|${q.level}` === cell)
    const longest = pool.filter((q) =>
      q.options.every((o, i) => i === q.answer || o.length < q.options[q.answer].length),
    )
    expect(longest.length / pool.length).toBeLessThan(0.4)
  })

  it('id unici, 4 opzioni, risposta valida, fonti presenti', () => {
    expect(new Set(data.map((q) => q.id)).size).toBe(data.length)
    for (const q of data) {
      expect(q.options, q.id).toHaveLength(4)
      expect(q.answer, q.id).toBeGreaterThanOrEqual(0)
      expect(q.answer, q.id).toBeLessThan(4)
      expect(q.sources.length, q.id).toBeGreaterThan(0)
    }
  })
})

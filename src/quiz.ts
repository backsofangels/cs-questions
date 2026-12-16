import type { Level, Question, Topic } from './types'

// rng iniettabile per i test; in app è Math.random.
// exclude = id già visti in sessione (l'ultimo è la domanda corrente).
// Quando il pool è esaurito si riparte, ma non si ripete subito l'ultima.
export function pickQuestion(
  all: Question[],
  topic: Topic,
  level: Level,
  exclude: string[] = [],
  rng: () => number = Math.random,
): Question | undefined {
  const pool = all.filter((q) => q.topic === topic && q.level === level)
  const last = exclude[exclude.length - 1]
  let candidates = pool.filter((q) => !exclude.includes(q.id))
  if (candidates.length === 0) candidates = pool.filter((q) => q.id !== last)
  if (candidates.length === 0) candidates = pool
  const q = candidates[Math.floor(rng() * candidates.length)]
  return q && shuffleOptions(q, rng)
}

// mescola le opzioni (Fisher-Yates) e aggiorna l'indice della risposta,
// così la posizione della risposta corretta non è prevedibile
export function shuffleOptions(q: Question, rng: () => number = Math.random): Question {
  const order = q.options.map((_, i) => i)
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[order[i], order[j]] = [order[j], order[i]]
  }
  return {
    ...q,
    options: order.map((i) => q.options[i]),
    answer: order.indexOf(q.answer),
  }
}

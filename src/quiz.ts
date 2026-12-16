import type { Level, Question, Topic } from './types'

// rng iniettabile per i test; in app è Math.random.
export function pickQuestion(
  all: Question[],
  topic: Topic,
  level: Level,
  excludeId?: string,
  rng: () => number = Math.random,
): Question | undefined {
  const pool = all.filter((q) => q.topic === topic && q.level === level)
  // evita di ripetere la domanda appena vista, se ce n'è un'alternativa
  const candidates = pool.filter((q) => q.id !== excludeId)
  const list = candidates.length > 0 ? candidates : pool
  return list[Math.floor(rng() * list.length)]
}

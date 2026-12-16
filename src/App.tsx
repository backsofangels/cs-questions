import { useState } from 'react'
import { pickQuestion } from './quiz'
import type { Level, Question, Topic } from './types'

// un file per argomento in src/data
const questions = Object.values(
  import.meta.glob<Question[]>('./data/*.json', { eager: true, import: 'default' }),
).flat()

const TOPICS: Record<Topic, string> = {
  algoritmi: 'Algoritmi e strutture dati',
  database: 'Database e SQL',
  networking: 'Networking',
  'sistemi-operativi': 'Sistemi operativi',
  sicurezza: 'Sicurezza',
  'system-design': 'System design',
  devops: 'DevOps e cloud',
}

const LEVELS: Record<Level, string> = {
  1: 'Junior',
  2: 'Intermedio',
  3: 'Senior',
}

export default function App() {
  const [topic, setTopic] = useState<Topic>('algoritmi')
  const [level, setLevel] = useState<Level>(1)
  const [current, setCurrent] = useState<Question | undefined>()
  const [selected, setSelected] = useState<number | null>(null)
  const [score, setScore] = useState({ ok: 0, total: 0 })
  const [seen, setSeen] = useState<string[]>([])

  function next() {
    const q = pickQuestion(questions, topic, level, seen)
    setCurrent(q)
    if (q) setSeen([...seen, q.id])
    setSelected(null)
  }

  function changeTopic(value: Topic) {
    setTopic(value)
    setCurrent(undefined)
    setSelected(null)
    setSeen([])
  }

  function changeLevel(value: Level) {
    setLevel(value)
    setCurrent(undefined)
    setSelected(null)
    setSeen([])
  }

  function answer(i: number) {
    if (!current || selected !== null) return
    setSelected(i)
    setScore((s) => ({
      ok: s.ok + (i === current.answer ? 1 : 0),
      total: s.total + 1,
    }))
  }

  const answered = selected !== null
  const wrong = answered && selected !== current?.answer

  return (
    <main className="app">
      <h1>Simulatore domande tecniche</h1>

      <div className="controls">
        <label>
          Argomento
          <select value={topic} onChange={(e) => changeTopic(e.target.value as Topic)}>
            {Object.entries(TOPICS).map(([k, label]) => (
              <option key={k} value={k}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <label>
          Livello
          <select
            value={level}
            onChange={(e) => changeLevel(Number(e.target.value) as Level)}
          >
            {Object.entries(LEVELS).map(([k, label]) => (
              <option key={k} value={k}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <button type="button" className="primary" onClick={next}>
          {current ? 'Altra domanda' : 'Inizia'}
        </button>
      </div>

      {current === undefined && (
        <p className="muted">Scegli argomento e livello, poi premi Inizia.</p>
      )}

      {current && (
        <section className="card">
          <h2>{current.question}</h2>
          <ul className="options">
            {current.options.map((opt, i) => {
              const cls =
                answered && i === current.answer
                  ? 'correct'
                  : answered && i === selected
                    ? 'wrong'
                    : ''
              return (
                <li key={i}>
                  <button
                    type="button"
                    className={cls}
                    disabled={answered}
                    onClick={() => answer(i)}
                  >
                    {opt}
                  </button>
                </li>
              )
            })}
          </ul>

          {answered && (
            <div className="feedback" role="status">
              <p className={wrong ? 'verdict ko' : 'verdict ok'}>
                {wrong ? 'Sbagliato.' : 'Corretto!'}
              </p>
              {wrong && (
                <>
                  <p className="explanation">{current.explanation}</p>
                  <h3>Approfondisci</h3>
                  <ul className="sources">
                    {current.sources.map((url) => (
                      <li key={url}>
                        <a href={url} target="_blank" rel="noopener noreferrer">
                          {url}
                        </a>
                      </li>
                    ))}
                  </ul>
                </>
              )}
              <button type="button" className="primary" onClick={next}>
                Domanda successiva
              </button>
            </div>
          )}
        </section>
      )}

      <p className="score">
        Punteggio: {score.ok} / {score.total}
      </p>
    </main>
  )
}

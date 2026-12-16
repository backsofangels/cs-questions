export type Topic =
  | 'algoritmi'
  | 'database'
  | 'networking'
  | 'sistemi-operativi'
  | 'sicurezza'
  | 'system-design'
  | 'devops'

export type Level = 1 | 2 | 3

export interface Question {
  id: string
  topic: Topic
  level: Level
  question: string
  options: string[]
  answer: number // indice 0-based di options
  explanation: string
  sources: string[]
}

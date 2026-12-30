import { TERMS, type TermId } from './terms'

export interface MarkedWord {
  readonly word: string
  readonly termId: TermId
}

const MARK = /\[([^\]]+)\]\((\w+)\)/g

const isTermId = (id: string): id is TermId => Object.hasOwn(TERMS, id)

/** "Go up a [fifth](fifth)." → 'Go up a ', { word: 'fifth', termId: 'fifth' }, '.' */
export const parseMarkedText = (text: string): (string | MarkedWord)[] => {
  const parts: (string | MarkedWord)[] = []
  let end = 0
  for (const match of text.matchAll(MARK)) {
    const [mark, word = '', termId = ''] = match
    if (!isTermId(termId)) throw new Error(`No term "${termId}" in terms.ts, used in: ${text}`)
    if (match.index > end) parts.push(text.slice(end, match.index))
    parts.push({ word, termId })
    end = match.index + mark.length
  }
  if (end < text.length) parts.push(text.slice(end))
  return parts
}

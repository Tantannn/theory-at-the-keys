import { Fragment } from 'react'
import { useTranslate } from '@/core/i18n/locale'
import { parseMusic } from '@/core/theory/musicText'
import { KeyboardPicture } from '@/features/notation'
import { WordHelp } from '@/ui'
import { parseMarkedText } from './parseMarkedText'
import { TERMS } from './terms'
import type { Term } from './types'

interface MarkedTextProps {
  /** Already translated. Words marked `[like this](termId)` can be pressed for their meaning. */
  readonly text: string
}

export const MarkedText = ({ text }: MarkedTextProps) => {
  const t = useTranslate()

  return parseMarkedText(text).map((part, i) => {
    if (typeof part === 'string') return <Fragment key={i}>{part}</Fragment>
    const { name, help, keys, home }: Term = TERMS[part.termId]
    return (
      <WordHelp
        key={i}
        title={t(name)}
        help={t(help)}
        picture={keys !== undefined && <KeyboardPicture notes={parseMusic(keys).flat()} home={home} />}
      >
        {part.word}
      </WordHelp>
    )
  })
}

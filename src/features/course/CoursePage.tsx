import { useState } from 'react'
import { useTranslate } from '@/core/i18n/locale'
import { useStore } from '@/core/state/store'
import { stopMusic, useInstrument, useStopMusicOnLeave } from '@/features/instrument'
import { isTask, stepFor, StepView } from '@/features/step'
import { Button } from '@/ui'
import { locate, type CoursePlace } from './courseNavigation'
import { courseStore, isSolved, markSolved } from './courseProgress'
import { COURSE_TEXT } from './courseText'
import { LessonList } from './lesson-list/LessonList'
import { LESSONS, lessonsFor, stagesFor } from './lessons/catalog'
import { StepProgress } from './StepProgress'

interface CoursePageProps {
  /** Called from the last step of the last lesson. */
  readonly onFinish: () => void
}

export const CoursePage = ({ onFinish }: CoursePageProps) => {
  const t = useTranslate()
  const instrument = useInstrument()
  const progress = useStore(courseStore)
  useStopMusicOnLeave()

  const [hasMoved, setHasMoved] = useState(false)

  const lessons = lessonsFor(instrument)
  const { here, previous, next } = locate(lessons, LESSONS, progress.lessonId, progress.stepId)
  const { lesson, step, stepNumber } = here
  const isPassed = !isTask(step) || isSolved(progress, lesson.id, step.id)

  const goTo = (lessonId: string, stepId = '') => {
    stopMusic()
    setHasMoved(true)
    courseStore.update((current) => ({ ...current, lessonId, stepId }))
  }
  const goToPlace = (place: CoursePlace) => goTo(place.lesson.id, place.step.id)

  const nextLabel = () => {
    if (!isPassed) return t(COURSE_TEXT.skip)
    if (!next) return t(COURSE_TEXT.goToPractice)
    return next.lesson === lesson ? t(COURSE_TEXT.next) : `${t(COURSE_TEXT.next)}: ${t(next.lesson.title)}`
  }

  return (
    <div className="h-full overflow-y-auto roomy:flex roomy:overflow-hidden">
      <LessonList stages={stagesFor(instrument)} currentId={lesson.id} progress={progress} onOpen={(lessonId) => goTo(lessonId)} />
      <div className="min-w-0 flex-1 p-3 roomy:min-h-0 roomy:px-5 roomy:py-3">
      <StepView
        key={`${instrument}/${lesson.id}/${step.id}`}
        step={stepFor(instrument, step)}
        header={
          <StepProgress
            lesson={lesson}
            lessonNumber={lessons.indexOf(lesson) + 1}
            stepNumber={stepNumber}
            onOpen={(stepId) => goTo(lesson.id, stepId)}
          />
        }
        focusTitle={hasMoved}
        onSolved={() => courseStore.update((current) => markSolved(current, lesson.id, step.id))}
        actions={
          <>
            {previous && <Button className="shrink-0 whitespace-nowrap" onClick={() => goToPlace(previous)}>← {t(COURSE_TEXT.back)}</Button>}
            <Button
              variant={isPassed && isTask(step) ? 'primary' : 'outline'}
              className="ml-auto"
              onClick={() => (next ? goToPlace(next) : onFinish())}
            >
              {nextLabel()} →
            </Button>
          </>
        }
      />
      </div>
    </div>
  )
}

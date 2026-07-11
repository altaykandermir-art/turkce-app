import { useMemo, useState } from 'react'
import GrammarIntro from './GrammarIntro.jsx'
import TeachingCards from './TeachingCards.jsx'
import ExerciseRunner from './ExerciseRunner.jsx'
import ReviewSection from './ReviewSection.jsx'
import RewardOverlay from './RewardOverlay.jsx'
import { buildPractice } from '../lib/practice.js'
import { buildReview } from '../lib/review.js'
import { pickReward } from '../rewards.js'

export default function LevelScreen({ level, allLevels, progress, onExitToMap, onCompleted, onGoToLevel }) {
  const [phase, setPhase] = useState(level.grammar ? 'grammar' : 'teach') // grammar | teach | practice | review | reward
  const [tally, setTally] = useState({ correct: 0, total: 0, struggled: [] })
  const [reward, setReward] = useState(null)

  const practice = useMemo(() => buildPractice(level), [level.id])
  const review = useMemo(
    () => buildReview(level, allLevels, progress.struggledWords || {}),
    [level.id],
  )

  const nextLevel = allLevels.find((l) => l.id === level.id + 1)
  const isLast = !nextLevel

  const finishLevel = (finalTally) => {
    const rw = pickReward()
    setReward(rw)
    setPhase('reward')
    onCompleted(level.id, finalTally)
  }

  const onPracticeDone = (res) => {
    setTally(res)
    setPhase('review')
  }

  const onReviewDone = (res) => {
    const combined = {
      correct: tally.correct + res.correct,
      total: tally.total + res.total,
      struggled: [...tally.struggled, ...res.struggled],
    }
    setTally(combined)
    finishLevel(combined)
  }

  const replay = () => {
    setTally({ correct: 0, total: 0, struggled: [] })
    setReward(null)
    setPhase('teach')
  }

  return (
    <>
      {phase === 'grammar' && (
        <GrammarIntro
          level={level}
          onBack={onExitToMap}
          onContinue={() => setPhase('teach')}
        />
      )}

      {phase === 'teach' && (
        <TeachingCards level={level} onBack={onExitToMap} onDone={() => setPhase('practice')} />
      )}

      {phase === 'practice' && (
        <ExerciseRunner
          exercises={practice}
          headerUk={`Практика · ${level.titleUk}`}
          onBack={() => setPhase('teach')}
          onComplete={onPracticeDone}
        />
      )}

      {phase === 'review' && (
        <ReviewSection
          exercises={review}
          onBack={() => setPhase('practice')}
          onComplete={onReviewDone}
        />
      )}

      {phase === 'reward' && reward && (
        <RewardOverlay
          reward={reward}
          score={tally.correct}
          total={tally.total}
          isLast={isLast}
          onReplay={replay}
          onContinue={() => (isLast ? onExitToMap() : onGoToLevel(nextLevel.id))}
        />
      )}
    </>
  )
}

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import PracticeExercise from './PracticeExercise.jsx'
import ProgressBar from './ProgressBar.jsx'

// The Turkish word a miss should be attributed to, for smarter future review.
function focusWord(ex) {
  if (ex.kind === 'mc') {
    // tr2uk shows Turkish as the question; uk2tr's answer is Turkish.
    return /турецькою/.test(ex.promptUk) ? ex.answer : ex.question
  }
  if (ex.kind === 'fill' || ex.kind === 'dialogue' || ex.kind === 'type') return ex.answer
  if (ex.kind === 'listen') return ex.answer
  if (ex.kind === 'rtype') return ex.question
  return null
}

// Sequences a list of exercises, tracks score + struggled words, then
// reports the summary via onComplete.
export default function ExerciseRunner({ exercises, headerUk, onComplete, onBack }) {
  const [idx, setIdx] = useState(0)
  const [correctCount, setCorrectCount] = useState(0)
  const struggled = useState(() => ({ list: [] }))[0]

  const current = exercises[idx]

  const handleAnswered = (wasCorrect) => {
    if (wasCorrect) {
      setCorrectCount((c) => c + 1)
    } else {
      const w = focusWord(current)
      if (w) struggled.list.push(w)
    }
    const next = idx + 1
    if (next >= exercises.length) {
      onComplete({
        correct: correctCount + (wasCorrect ? 1 : 0),
        total: exercises.length,
        struggled: struggled.list,
      })
    } else {
      setIdx(next)
    }
  }

  if (!current) {
    // No exercises (shouldn't happen) — complete immediately.
    onComplete({ correct: 0, total: 0, struggled: [] })
    return null
  }

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-xl flex-col px-4 pb-8 pt-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <button
          onClick={onBack}
          className="rounded-full bg-white/70 px-4 py-2 text-sm font-bold text-ink/70 shadow-card"
        >
          ←
        </button>
        <div className="flex-1">
          <ProgressBar value={idx} total={exercises.length} label={headerUk} />
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ type: 'spring', stiffness: 260, damping: 26 }}
          >
            <PracticeExercise exercise={current} onAnswered={handleAnswered} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

import { motion } from 'framer-motion'
import { useState } from 'react'
import ExerciseRunner from './ExerciseRunner.jsx'

// Intro screen for the mixed review, then runs the review exercises.
export default function ReviewSection({ exercises, onComplete, onBack }) {
  const [started, setStarted] = useState(false)

  if (started) {
    return (
      <ExerciseRunner
        exercises={exercises}
        headerUk="Повторення 🔁"
        onComplete={onComplete}
        onBack={onBack}
      />
    )
  }

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-xl flex-col items-center justify-center px-6 text-center">
      <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
        <div className="text-6xl">🔁</div>
        <h2 className="mt-4 font-display text-3xl font-extrabold text-rosedeep">Час повторити!</h2>
        <p className="mt-3 max-w-sm text-sm font-semibold text-ink/60">
          Змішане повторення слів із цього та попередніх рівнів — щоб усе краще
          запам’яталося. 💪
        </p>
        <div className="mt-4 rounded-full bg-white/70 px-4 py-2 text-sm font-bold text-turqdeep shadow-card">
          {exercises.length} завдань
        </div>
        <button
          onClick={() => setStarted(true)}
          className="mt-8 rounded-full bg-gradient-to-r from-turquoise to-turqdeep px-10 py-3 text-lg font-extrabold text-white shadow-soft"
        >
          Почати повторення
        </button>
      </motion.div>
    </div>
  )
}

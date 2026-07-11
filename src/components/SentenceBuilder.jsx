import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { shuffle } from '../lib/rng.js'

// Word-reorder-into-sentence exercise. Tap words from the bank to build the
// sentence; tap a placed word to send it back. Reports correctness on check.
export default function SentenceBuilder({ exercise, disabled, onCheck }) {
  const correct = exercise.tokens
  const initialBank = useMemo(
    () => shuffle(correct.map((w, idx) => ({ w, id: idx }))),
    [exercise],
  )
  const [bank, setBank] = useState(initialBank)
  const [built, setBuilt] = useState([])

  const place = (item) => {
    if (disabled) return
    setBank((b) => b.filter((x) => x.id !== item.id))
    setBuilt((b) => [...b, item])
  }
  const unplace = (item) => {
    if (disabled) return
    setBuilt((b) => b.filter((x) => x.id !== item.id))
    setBank((b) => [...b, item])
  }

  const attempt = built.map((x) => x.w).join(' ')
  const isRight = attempt === correct.join(' ')

  return (
    <div>
      <div className="mb-2 text-sm font-semibold text-ink/60">{exercise.uk}</div>

      <div className="mb-4 flex min-h-[3.5rem] flex-wrap content-start gap-2 rounded-2xl bg-white/70 p-3 shadow-inner ring-1 ring-rose/15">
        <AnimatePresence>
          {built.map((item) => (
            <motion.button
              key={item.id}
              layout
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={() => unplace(item)}
              className="rounded-xl bg-rose px-3 py-2 font-display font-bold text-white shadow"
            >
              {item.w}
            </motion.button>
          ))}
        </AnimatePresence>
        {built.length === 0 && (
          <span className="self-center text-sm text-ink/30">Торкайся слів нижче…</span>
        )}
        {exercise.punct && built.length > 0 && (
          <span className="self-center font-display text-xl font-bold text-ink/50">
            {exercise.punct}
          </span>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        <AnimatePresence>
          {bank.map((item) => (
            <motion.button
              key={item.id}
              layout
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={() => place(item)}
              className="rounded-xl bg-white px-3 py-2 font-display font-bold text-ink shadow-card ring-1 ring-black/5"
            >
              {item.w}
            </motion.button>
          ))}
        </AnimatePresence>
      </div>

      {!disabled && (
        <button
          onClick={() => onCheck(isRight)}
          disabled={bank.length > 0}
          className="mt-5 w-full rounded-full bg-gradient-to-r from-turquoise to-turqdeep py-3 text-lg font-extrabold text-white shadow-soft disabled:opacity-40"
        >
          Перевірити
        </button>
      )}
    </div>
  )
}

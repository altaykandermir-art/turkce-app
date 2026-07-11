import { motion } from 'framer-motion'
import SpeakButton from './SpeakButton.jsx'

// Warm grammar intro card shown BEFORE the teaching cards.
// Props: { level, onContinue, onBack }
export default function GrammarIntro({ level, onContinue, onBack }) {
  const grammar = level.grammar || {}
  const points = grammar.pointsUk || []
  const examples = grammar.examples || []

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-xl flex-col px-4 pb-8 pt-6">
      <div className="mb-6 flex items-center justify-between">
        <button
          onClick={onBack}
          className="rounded-full bg-white/70 px-4 py-2 text-sm font-bold text-ink/70 shadow-card"
        >
          ← Рівні
        </button>
        <div className="text-sm font-bold text-ink/60">Граматика</div>
      </div>

      <div className="flex flex-1 flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 26 }}
          className="rounded-3xl bg-white/90 p-7 shadow-soft ring-1 ring-rose/20 sm:p-8"
        >
          <div className="flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blush/60 text-3xl shadow-card">
              📖
            </div>
          </div>

          {grammar.titleUk && (
            <h1 className="mt-4 text-center font-display text-2xl font-extrabold text-rosedeep sm:text-3xl">
              {grammar.titleUk}
            </h1>
          )}

          {points.length > 0 && (
            <ul className="mt-6 space-y-3">
              {points.map((point, idx) => (
                <motion.li
                  key={idx}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.12 + idx * 0.08 }}
                  className="flex items-start gap-3 rounded-2xl bg-sand/40 px-4 py-3"
                >
                  <span className="mt-0.5 text-lg leading-none text-turqdeep">✦</span>
                  <span className="text-base font-semibold text-ink/80">{point}</span>
                </motion.li>
              ))}
            </ul>
          )}

          {examples.length > 0 && (
            <div className="mt-6 space-y-3">
              {examples.map((ex, idx) => (
                <div key={idx} className="rounded-2xl bg-blush/50 p-4 text-left">
                  <div className="text-xs font-bold uppercase tracking-wide text-rosedeep/70">
                    Приклад
                  </div>
                  <div className="mt-1 flex items-center gap-2">
                    <div className="font-display text-lg font-bold text-ink">{ex.tr}</div>
                    <SpeakButton text={ex.tr} size="sm" />
                  </div>
                  <div className="text-sm font-semibold text-ink/60">{ex.uk}</div>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>

      <button
        onClick={onContinue}
        className="mt-6 rounded-full bg-gradient-to-r from-rose to-rosedeep py-3.5 text-center text-lg font-extrabold text-white shadow-soft"
      >
        Почати вивчення →
      </button>
    </div>
  )
}

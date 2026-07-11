import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SpeakButton from './SpeakButton.jsx'
import { speak } from '../lib/speak.js'

export default function TeachingCards({ level, onDone, onBack }) {
  const cards = level.cards
  const [i, setI] = useState(0)
  const [dir, setDir] = useState(1)
  const last = i === cards.length - 1
  const card = cards[i]

  // Auto-play the Turkish word each time a new card appears.
  useEffect(() => {
    speak(card.tr)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, level.id])

  const go = (delta) => {
    const next = i + delta
    if (next < 0 || next >= cards.length) return
    setDir(delta)
    setI(next)
  }

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-xl flex-col px-4 pb-8 pt-6">
      <div className="mb-4 flex items-center justify-between">
        <button
          onClick={onBack}
          className="rounded-full bg-white/70 px-4 py-2 text-sm font-bold text-ink/70 shadow-card"
        >
          ← Рівні
        </button>
        <div className="text-sm font-bold text-ink/60">
          Вивчення · {i + 1}/{cards.length}
        </div>
      </div>

      <div className="mb-4 flex gap-1">
        {cards.map((_, idx) => (
          <div
            key={idx}
            className={`h-1.5 flex-1 rounded-full transition-colors ${
              idx <= i ? 'bg-rose' : 'bg-white/60'
            }`}
          />
        ))}
      </div>

      <div className="relative flex flex-1 items-center justify-center">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={i}
            custom={dir}
            initial={{ opacity: 0, x: dir * 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -60 }}
            transition={{ type: 'spring', stiffness: 260, damping: 26 }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.5}
            onDragEnd={(_, info) => {
              if (info.offset.x < -80) go(1)
              else if (info.offset.x > 80) go(-1)
            }}
            className="w-full cursor-grab rounded-[2rem] bg-white/90 p-8 text-center shadow-soft ring-1 ring-rose/20 active:cursor-grabbing"
          >
            <div className="flex items-center justify-center gap-3">
              <div className="font-display text-4xl font-extrabold text-rosedeep sm:text-5xl">
                {card.tr}
              </div>
              <SpeakButton text={card.tr} />
            </div>
            <div className="mt-3 text-lg font-bold text-turqdeep">{card.uk}</div>
            <div className="mt-2 inline-block rounded-full bg-sand/60 px-3 py-1 text-sm font-semibold text-ink/70">
              🔊 {card.pron}
            </div>
            {card.ex && (
              <div className="mt-6 rounded-2xl bg-blush/50 p-4 text-left">
                <div className="text-xs font-bold uppercase tracking-wide text-rosedeep/70">
                  Приклад
                </div>
                <div className="mt-1 flex items-center gap-2">
                  <div className="font-display text-lg font-bold text-ink">{card.ex.tr}</div>
                  <SpeakButton text={card.ex.tr} size="sm" />
                </div>
                <div className="text-sm font-semibold text-ink/60">{card.ex.uk}</div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-6 flex items-center gap-3">
        <button
          onClick={() => go(-1)}
          disabled={i === 0}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-white/80 text-xl font-bold text-ink shadow-card disabled:opacity-30"
        >
          ←
        </button>
        {last ? (
          <button
            onClick={onDone}
            className="flex-1 rounded-full bg-gradient-to-r from-rose to-rosedeep py-3 text-center text-lg font-extrabold text-white shadow-soft"
          >
            До вправ →
          </button>
        ) : (
          <button
            onClick={() => go(1)}
            className="flex-1 rounded-full bg-gradient-to-r from-rose to-rosedeep py-3 text-center text-lg font-extrabold text-white shadow-soft"
          >
            Далі
          </button>
        )}
        <button
          onClick={() => go(1)}
          disabled={last}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-white/80 text-xl font-bold text-ink shadow-card disabled:opacity-30"
        >
          →
        </button>
      </div>
    </div>
  )
}

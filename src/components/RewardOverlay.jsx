import { motion } from 'framer-motion'
import { useMemo } from 'react'

const EMOJIS = ['❤️', '💕', '⭐', '✨', '🌸', '💗', '🎉']

function Confetti() {
  const bits = useMemo(
    () =>
      Array.from({ length: 40 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 0.6,
        dur: 2 + Math.random() * 2,
        emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
        size: 16 + Math.random() * 20,
      })),
    [],
  )
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {bits.map((b) => (
        <motion.span
          key={b.id}
          className="absolute top-[-10%]"
          style={{ left: `${b.left}%`, fontSize: b.size }}
          initial={{ y: '-10%', opacity: 0, rotate: 0 }}
          animate={{ y: '110vh', opacity: [0, 1, 1, 0.8], rotate: 360 }}
          transition={{ duration: b.dur, delay: b.delay, ease: 'easeIn', repeat: Infinity }}
        >
          {b.emoji}
        </motion.span>
      ))}
    </div>
  )
}

export default function RewardOverlay({ reward, score, total, isLast, onContinue, onReplay }) {
  const pct = total > 0 ? Math.round((score / total) * 100) : 100

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-b from-rose/40 to-turquoise/40 p-6 backdrop-blur-sm"
    >
      <Confetti />
      <motion.div
        initial={{ scale: 0.7, y: 40, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 220, damping: 18 }}
        className="relative z-10 w-full max-w-sm rounded-[2rem] bg-white/95 p-8 text-center shadow-soft"
      >
        <motion.div
          animate={{ scale: [1, 1.2, 1], rotate: [0, -8, 8, 0] }}
          transition={{ duration: 1, repeat: Infinity, repeatDelay: 0.5 }}
          className="text-7xl"
        >
          {reward.kind === 'prize' ? '🎁' : '💖'}
        </motion.div>

        <h2 className="mt-3 font-display text-3xl font-extrabold text-rosedeep">Рівень пройдено!</h2>

        <div className="mt-2 inline-block rounded-full bg-turquoise/15 px-4 py-1 text-sm font-bold text-turqdeep">
          Результат: {score}/{total} · {pct}%
        </div>

        <div className="mt-6 rounded-2xl bg-blush/50 p-5">
          <div className="font-display text-xl font-bold text-ink">{reward.tr}</div>
          <div className="mt-2 text-sm font-semibold text-ink/60">{reward.uk}</div>
        </div>

        <div className="mt-7 flex flex-col gap-2">
          <button
            onClick={onContinue}
            className="rounded-full bg-gradient-to-r from-rose to-rosedeep py-3 text-lg font-extrabold text-white shadow-soft"
          >
            {isLast ? 'До карти рівнів 🗺️' : 'Наступний рівень →'}
          </button>
          <button
            onClick={onReplay}
            className="rounded-full bg-white py-2.5 text-sm font-bold text-ink/60 shadow-card"
          >
            Повторити рівень
          </button>
        </div>
      </motion.div>
    </motion.div>
  )
}

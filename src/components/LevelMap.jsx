import { useState } from 'react'
import { motion } from 'framer-motion'
import { isMuted, setMuted, speechAvailable } from '../lib/speak.js'

const STATUS = {
  done: {
    ring: 'ring-turquoise/60',
    badge: 'bg-turquoise text-white',
    icon: '✓',
    labelUk: 'Завершено',
  },
  current: {
    ring: 'ring-rose',
    badge: 'bg-rose text-white',
    icon: '★',
    labelUk: 'Триває',
  },
  todo: {
    ring: 'ring-black/5',
    badge: 'bg-white text-ink/40',
    icon: '',
    labelUk: 'Не почато',
  },
}

function statusOf(level, progress) {
  if (progress.completedLevels?.[level.id]) return 'done'
  if (progress.lastLevel === level.id) return 'current'
  return 'todo'
}

export default function LevelMap({ levels, progress, onSelect, onOpenWeak }) {
  const doneCount = Object.keys(progress.completedLevels || {}).length
  const streak = progress.streak || 0
  const weakCount = Object.values(progress.struggledWords || {}).filter((c) => c > 0).length
  const [muted, setMutedState] = useState(() => isMuted())

  const toggleMute = () => {
    const next = !muted
    setMuted(next)
    setMutedState(next)
  }

  return (
    <div className="mx-auto w-full max-w-3xl px-4 pb-24 pt-8">
      <header className="mb-8 text-center">
        {speechAvailable() && (
          <div className="flex justify-end">
            <button
              onClick={toggleMute}
              aria-label={muted ? 'Увімкнути звук' : 'Вимкнути звук'}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/70 text-xl shadow-card transition active:scale-95"
            >
              {muted ? '🔇' : '🔊'}
            </button>
          </div>
        )}
        <h1 className="font-display text-4xl font-extrabold text-rosedeep drop-shadow-sm sm:text-5xl">
          Türkçe ile Aşk <span className="align-middle">💕</span>
        </h1>
        <p className="mt-2 text-sm font-semibold text-ink/60 sm:text-base">
          Вивчаємо турецьку крок за кроком
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          <div className="flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 text-sm font-bold text-turqdeep shadow-card">
            <span>🏆</span>
            <span>
              {doneCount} / {levels.length} рівнів завершено
            </span>
          </div>
          {streak > 0 && (
            <div className="flex items-center gap-2 rounded-full bg-rose/15 px-4 py-2 text-sm font-bold text-rosedeep shadow-card">
              <span>🔥</span>
              <span>{streak} днів поспіль</span>
            </div>
          )}
        </div>
        {weakCount >= 4 && onOpenWeak && (
          <div className="mt-4 flex justify-center">
            <motion.button
              onClick={onOpenWeak}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="rounded-2xl bg-rose px-6 py-3 text-sm font-extrabold text-white shadow-soft"
            >
              🔁 Скласти складні слова ({weakCount})
            </motion.button>
          </div>
        )}
      </header>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {levels.map((level, i) => {
          const status = statusOf(level, progress)
          const s = STATUS[status]
          const score = progress.completedLevels?.[level.id]
          return (
            <motion.button
              key={level.id}
              onClick={() => onSelect(level.id)}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(i * 0.03, 0.4) }}
              whileHover={{ y: -4, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className={`relative flex flex-col items-start gap-2 rounded-3xl bg-white/80 p-4 text-left shadow-card ring-2 backdrop-blur transition ${s.ring}`}
            >
              <div className="flex w-full items-center justify-between">
                <span className="text-3xl">{level.emoji}</span>
                <span
                  className={`flex h-7 min-w-7 items-center justify-center rounded-full px-2 text-xs font-extrabold shadow ${s.badge}`}
                >
                  {s.icon || level.id}
                </span>
              </div>
              <div className="text-[11px] font-bold uppercase tracking-wide text-ink/40">
                Рівень {level.id}
              </div>
              <div className="font-display text-sm font-bold leading-tight text-ink">
                {level.titleUk}
              </div>
              {status === 'done' && score && (
                <div className="mt-1 text-[11px] font-bold text-turqdeep">
                  {Math.round((score.bestScore / score.total) * 100)}% ✨
                </div>
              )}
              {status !== 'done' && (
                <div className="mt-1 text-[11px] font-semibold text-ink/40">{s.labelUk}</div>
              )}
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}

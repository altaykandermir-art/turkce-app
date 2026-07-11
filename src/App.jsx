import { useCallback, useEffect, useRef, useState } from 'react'
import levels, { levelById } from './data/levels/index.js'
import { ensureAuth, loadProgress, saveProgress } from './firebase.js'
import LevelMap from './components/LevelMap.jsx'
import LevelScreen from './components/LevelScreen.jsx'
import ExerciseRunner from './components/ExerciseRunner.jsx'
import { buildWeakReview } from './lib/weakReview.js'

const emptyProgress = () => ({
  completedLevels: {},
  lastLevel: 1,
  struggledWords: {},
  streak: 0,
  lastActiveDay: null,
})

export default function App() {
  const [uid, setUid] = useState(null)
  const [progress, setProgress] = useState(emptyProgress())
  const [ready, setReady] = useState(false)
  const [view, setView] = useState({ screen: 'map', levelId: null })
  const uidRef = useRef(null)

  // Anonymous auth + load saved progress on first visit.
  useEffect(() => {
    let alive = true
    ;(async () => {
      try {
        const id = await ensureAuth()
        if (!alive) return
        uidRef.current = id
        setUid(id)
        const p = await loadProgress(id)
        if (!alive) return
        setProgress(p)
        setView({ screen: 'map', levelId: null })
      } catch (err) {
        console.warn('Auth/load failed, continuing offline', err)
      } finally {
        if (alive) setReady(true)
      }
    })()
    return () => {
      alive = false
    }
  }, [])

  const persist = useCallback((next) => {
    setProgress(next)
    if (uidRef.current) saveProgress(uidRef.current, next)
  }, [])

  const openLevel = (id) => {
    const next = { ...progress, lastLevel: id }
    persist(next)
    setView({ screen: 'level', levelId: id })
    window.scrollTo(0, 0)
  }

  const goToMap = () => setView({ screen: 'map', levelId: null })

  const openWeak = () => {
    setView({ screen: 'weak' })
    window.scrollTo(0, 0)
  }

  // Roll the daily streak forward based on the last active day.
  const nextStreak = (prevStreak, lastActiveDay) => {
    const today = new Date().toISOString().slice(0, 10)
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10)
    let streak
    if (lastActiveDay === today) streak = Math.max(prevStreak || 0, 1)
    else if (lastActiveDay === yesterday) streak = (prevStreak || 0) + 1
    else streak = 1
    return { streak, lastActiveDay: today }
  }

  const handleCompleted = (levelId, tally) => {
    const prev = progress.completedLevels?.[levelId]
    const bestScore = Math.max(prev?.bestScore || 0, tally.correct)
    const struggledWords = { ...(progress.struggledWords || {}) }
    for (const w of tally.struggled) {
      struggledWords[w] = (struggledWords[w] || 0) + 1
    }
    const { streak, lastActiveDay } = nextStreak(progress.streak, progress.lastActiveDay)
    const next = {
      ...progress,
      completedLevels: {
        ...progress.completedLevels,
        [levelId]: {
          bestScore,
          total: tally.total,
          completedAt: new Date().toISOString(),
        },
      },
      struggledWords,
      lastLevel: Math.min(levelId + 1, levels.length),
      streak,
      lastActiveDay,
    }
    persist(next)
  }

  const handleWeakCompleted = (tally) => {
    const struggledWords = { ...(progress.struggledWords || {}) }
    const missedAgain = new Set(tally.struggled)
    for (const word of Object.keys(struggledWords)) {
      if (struggledWords[word] <= 0) continue
      if (missedAgain.has(word)) {
        struggledWords[word] += 1
      } else {
        struggledWords[word] -= 1
        if (struggledWords[word] <= 0) delete struggledWords[word]
      }
    }
    // Any brand-new misses this round still count.
    for (const word of missedAgain) {
      if (!(word in struggledWords)) struggledWords[word] = 1
    }
    const { streak, lastActiveDay } = nextStreak(progress.streak, progress.lastActiveDay)
    persist({ ...progress, struggledWords, streak, lastActiveDay })
    goToMap()
  }

  if (!ready) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center gap-4 text-center">
        <div className="animate-bounce text-6xl">💕</div>
        <div className="font-display text-2xl font-extrabold text-rosedeep">Türkçe ile Aşk</div>
        <div className="text-sm font-semibold text-ink/50">Завантаження…</div>
      </div>
    )
  }

  if (view.screen === 'level') {
    const level = levelById(view.levelId)
    if (!level) {
      goToMap()
      return null
    }
    return (
      <LevelScreen
        key={level.id}
        level={level}
        allLevels={levels}
        progress={progress}
        onExitToMap={goToMap}
        onCompleted={handleCompleted}
        onGoToLevel={openLevel}
      />
    )
  }

  if (view.screen === 'weak') {
    const exercises = buildWeakReview(levels, progress.struggledWords)
    if (!exercises.length) {
      goToMap()
      return null
    }
    return (
      <ExerciseRunner
        exercises={exercises}
        headerUk="Складні слова 🔁"
        onBack={goToMap}
        onComplete={handleWeakCompleted}
      />
    )
  }

  return (
    <LevelMap levels={levels} progress={progress} onSelect={openLevel} onOpenWeak={openWeak} />
  )
}

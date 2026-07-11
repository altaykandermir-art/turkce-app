import { useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { shuffle } from '../lib/rng.js'
import { speak, speechAvailable } from '../lib/speak.js'
import SentenceBuilder from './SentenceBuilder.jsx'
import SpeakButton from './SpeakButton.jsx'

// Gentle normalization so a missing Turkish keyboard never blocks a right
// answer: lowercase (tr-aware), trim, collapse spaces, drop light punctuation,
// then fold Turkish diacritics to their ASCII base.
function normalizeType(s) {
  return (s || '')
    .toLocaleLowerCase('tr')
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/[.?!,]/g, '')
    .replace(/ç/g, 'c')
    .replace(/ş/g, 's')
    .replace(/ğ/g, 'g')
    .replace(/ı/g, 'i')
    .replace(/İ/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ü/g, 'u')
}

// Gentle Ukrainian normalization for reverse-typing: lowercase, trim, collapse
// spaces, strip punctuation including the various apostrophe glyphs so
// "п'ять" == "пʼять" == "пять".
function normalizeUk(s) {
  return (s || '')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/['’ʼ.,?!]/g, '')
}

// The Turkish string worth replaying in the feedback footer, if any.
function replayTr(exercise) {
  if (exercise.kind === 'reorder') return exercise.tokens.join(' ')
  if (exercise.kind === 'fill' || exercise.kind === 'dialogue' || exercise.kind === 'type') {
    return exercise.answer
  }
  if (exercise.kind === 'listen') return exercise.audio
  if (exercise.kind === 'rtype') return exercise.question
  if (exercise.kind === 'mc') {
    // uk2tr's answer is Turkish; tr2uk's question is Turkish.
    return /турецькою/.test(exercise.promptUk) ? exercise.answer : exercise.question
  }
  return null
}

// Renders ONE exercise of any kind, handles gentle per-question feedback,
// then reports the result upward via onAnswered(correct).
export default function PracticeExercise({ exercise, onAnswered }) {
  if (exercise.kind === 'listen') {
    return <ListenExercise exercise={exercise} onAnswered={onAnswered} />
  }
  if (exercise.kind === 'rtype') {
    return <ReverseTypeExercise exercise={exercise} onAnswered={onAnswered} />
  }
  if (exercise.kind === 'match') {
    return <MatchExercise exercise={exercise} onAnswered={onAnswered} />
  }
  if (exercise.kind === 'reorder') {
    return <ReorderExercise exercise={exercise} onAnswered={onAnswered} />
  }
  if (exercise.kind === 'type') {
    return <TypeExercise exercise={exercise} onAnswered={onAnswered} />
  }
  return <ChoiceExercise exercise={exercise} onAnswered={onAnswered} />
}

// ── Feedback footer shared by choice + reorder ──────────────────────────────
function Feedback({ status, exercise, onNext }) {
  if (!status) return null
  const correct = status === 'correct'
  const tr = replayTr(exercise)
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`mt-5 rounded-2xl p-4 ${correct ? 'bg-turquoise/15' : 'bg-rose/15'}`}
    >
      <div className="flex items-center justify-between gap-3">
        <div className={`font-display text-lg font-extrabold ${correct ? 'text-turqdeep' : 'text-rosedeep'}`}>
          {correct ? '✓ Чудово!' : '💡 Майже!'}
        </div>
        {tr && <SpeakButton text={tr} size="sm" />}
      </div>
      {exercise.explanation && (
        <div className="mt-1 text-sm font-semibold text-ink/70">{exercise.explanation}</div>
      )}
      <button
        onClick={onNext}
        className="mt-3 w-full rounded-full bg-gradient-to-r from-rose to-rosedeep py-3 text-lg font-extrabold text-white shadow-soft"
      >
        Далі →
      </button>
    </motion.div>
  )
}

// ── Multiple choice / fill-in-the-blank / dialogue completion ───────────────
function ChoiceExercise({ exercise, onAnswered }) {
  const [selected, setSelected] = useState(null)
  const status = selected == null ? null : selected === exercise.answer ? 'correct' : 'wrong'

  const choose = (opt) => {
    if (selected != null) return
    setSelected(opt)
  }

  return (
    <div>
      <Prompt exercise={exercise} />

      <motion.div
        key={status === 'wrong' ? 'shake' : 'still'}
        animate={status === 'wrong' ? { x: [0, -8, 8, -8, 8, 0] } : {}}
        transition={{ duration: 0.4 }}
        className="grid gap-3"
      >
        {exercise.options.map((opt) => {
          const isAnswer = opt === exercise.answer
          const isPicked = opt === selected
          let cls =
            'bg-white/90 text-ink ring-1 ring-black/5 hover:ring-rose/40'
          if (selected != null) {
            if (isAnswer) cls = 'bg-turquoise/20 text-turqdeep ring-2 ring-turquoise'
            else if (isPicked) cls = 'bg-rose/20 text-rosedeep ring-2 ring-rose'
            else cls = 'bg-white/60 text-ink/40 ring-1 ring-black/5'
          }
          return (
            <button
              key={opt}
              onClick={() => choose(opt)}
              disabled={selected != null}
              className={`rounded-2xl px-4 py-4 text-left font-display text-lg font-bold shadow-card transition ${cls}`}
            >
              {isAnswer && selected != null && '✓ '}
              {opt}
            </button>
          )
        })}
      </motion.div>

      <Feedback status={status} exercise={exercise} onNext={() => onAnswered(status === 'correct')} />
    </div>
  )
}

// ── Listening comprehension (hear it, pick which Turkish word it was) ────────
function ListenExercise({ exercise, onAnswered }) {
  const [selected, setSelected] = useState(null)
  const status = selected == null ? null : selected === exercise.answer ? 'correct' : 'wrong'
  const hasTTS = speechAvailable()

  // Auto-play once on mount.
  useEffect(() => {
    speak(exercise.audio)
  }, [exercise.audio])

  const choose = (opt) => {
    if (selected != null) return
    setSelected(opt)
  }

  return (
    <div>
      <div className="mb-5 text-sm font-bold uppercase tracking-wide text-rosedeep/70">
        {exercise.promptUk}
      </div>

      <div className="mb-6 flex flex-col items-center">
        <motion.button
          type="button"
          whileTap={{ scale: 0.9 }}
          onClick={() => speak(exercise.audio)}
          aria-label="Слухати ще раз"
          className="flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-turquoise/30 to-turqdeep/20 text-4xl text-turqdeep shadow-soft ring-2 ring-turquoise/40"
        >
          ▶️
        </motion.button>
        <div className="mt-3 font-display text-base font-extrabold text-turqdeep">Слухати</div>
        {!hasTTS && (
          <div className="mt-2 rounded-2xl bg-white/80 px-4 py-2 font-display text-2xl font-bold text-ink shadow-card">
            {exercise.audio}
          </div>
        )}
      </div>

      <motion.div
        key={status === 'wrong' ? 'shake' : 'still'}
        animate={status === 'wrong' ? { x: [0, -8, 8, -8, 8, 0] } : {}}
        transition={{ duration: 0.4 }}
        className="grid gap-3"
      >
        {exercise.options.map((opt) => {
          const isAnswer = opt === exercise.answer
          const isPicked = opt === selected
          let cls = 'bg-white/90 text-ink ring-1 ring-black/5 hover:ring-rose/40'
          if (selected != null) {
            if (isAnswer) cls = 'bg-turquoise/20 text-turqdeep ring-2 ring-turquoise'
            else if (isPicked) cls = 'bg-rose/20 text-rosedeep ring-2 ring-rose'
            else cls = 'bg-white/60 text-ink/40 ring-1 ring-black/5'
          }
          return (
            <button
              key={opt}
              onClick={() => choose(opt)}
              disabled={selected != null}
              className={`rounded-2xl px-4 py-4 text-left font-display text-lg font-bold shadow-card transition ${cls}`}
            >
              {isAnswer && selected != null && '✓ '}
              {opt}
            </button>
          )
        })}
      </motion.div>

      <Feedback status={status} exercise={exercise} onNext={() => onAnswered(status === 'correct')} />
    </div>
  )
}

// ── Reverse typed production (Turkish shown, write the Ukrainian) ────────────
function ReverseTypeExercise({ exercise, onAnswered }) {
  const [value, setValue] = useState('')
  const [status, setStatus] = useState(null)

  const check = () => {
    if (status != null || !value.trim()) return
    const right = normalizeUk(value) === normalizeUk(exercise.answer)
    setStatus(right ? 'correct' : 'wrong')
  }

  return (
    <div>
      <div className="mb-3 text-sm font-bold uppercase tracking-wide text-rosedeep/70">
        {exercise.promptUk}
      </div>

      <div className="flex items-center gap-3">
        <div className="font-display text-3xl font-extrabold text-turqdeep">{exercise.question}</div>
        <SpeakButton text={exercise.question} />
      </div>

      <motion.div
        animate={status === 'wrong' ? { x: [0, -8, 8, -8, 8, 0] } : {}}
        transition={{ duration: 0.4 }}
        className="mt-4"
      >
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') check()
          }}
          disabled={status != null}
          autoFocus
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          placeholder="Напиши тут…"
          className="w-full rounded-2xl bg-white/90 px-4 py-4 font-display text-2xl font-bold text-ink shadow-card outline-none ring-1 ring-black/5 focus:ring-2 focus:ring-rose/40"
        />
      </motion.div>

      {status == null ? (
        <button
          onClick={check}
          disabled={!value.trim()}
          className="mt-4 w-full rounded-full bg-gradient-to-r from-rose to-rosedeep py-3 text-lg font-extrabold text-white shadow-soft disabled:opacity-40"
        >
          Перевірити
        </button>
      ) : (
        <>
          {status === 'wrong' && (
            <div className="mt-3 rounded-2xl bg-white/70 p-3 text-center font-display text-xl font-bold text-turqdeep">
              {exercise.answer}
            </div>
          )}
          <Feedback status={status} exercise={exercise} onNext={() => onAnswered(status === 'correct')} />
        </>
      )}
    </div>
  )
}

function Prompt({ exercise }) {
  return (
    <div className="mb-5">
      <div className="text-sm font-bold uppercase tracking-wide text-rosedeep/70">
        {exercise.promptUk}
      </div>

      {exercise.kind === 'mc' && (
        <div className="mt-2 flex items-center gap-3">
          <div className="font-display text-3xl font-extrabold text-ink">{exercise.question}</div>
          {/означає/.test(exercise.promptUk) && <SpeakButton text={exercise.question} />}
        </div>
      )}

      {exercise.kind === 'fill' && (
        <div className="mt-3">
          <div className="rounded-2xl bg-white/80 p-4 font-display text-2xl font-bold text-ink shadow-card">
            {exercise.before}
            <span className="mx-1 rounded-lg bg-blush px-4 py-1 text-rosedeep">…</span>
            {exercise.after}
          </div>
          <div className="mt-2 text-sm font-semibold text-ink/50">{exercise.uk}</div>
        </div>
      )}

      {exercise.kind === 'dialogue' && (
        <div className="mt-3 space-y-2">
          {exercise.titleUk && (
            <div className="text-xs font-bold text-ink/40">💬 {exercise.titleUk}</div>
          )}
          {exercise.contextLines.map((line, i) => (
            <Bubble key={i} who={line.who} tr={line.tr} uk={line.uk} />
          ))}
          <div className="flex justify-start">
            <div className="max-w-[85%] rounded-2xl rounded-bl-sm bg-blush/70 px-4 py-3 text-rosedeep">
              <div className="font-display text-lg font-bold">
                {exercise.blankWho}: <span className="opacity-50">? ? ?</span>
              </div>
              <div className="text-xs font-semibold text-ink/50">{exercise.blankUk}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function Bubble({ who, tr, uk }) {
  const mine = who === 'B'
  return (
    <div className={`flex ${mine ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`flex max-w-[85%] items-center gap-2 rounded-2xl px-4 py-2 ${
          mine
            ? 'rounded-br-sm bg-turquoise/20 text-turqdeep'
            : 'rounded-bl-sm bg-white/90 text-ink'
        }`}
      >
        <div>
          <div className="font-display text-base font-bold">{tr}</div>
          <div className="text-xs font-semibold text-ink/50">{uk}</div>
        </div>
        <SpeakButton text={tr} size="sm" />
      </div>
    </div>
  )
}

// ── Reorder (sentence building) ─────────────────────────────────────────────
function ReorderExercise({ exercise, onAnswered }) {
  const [status, setStatus] = useState(null)
  return (
    <div>
      <div className="mb-4 text-sm font-bold uppercase tracking-wide text-rosedeep/70">
        {exercise.promptUk}
      </div>
      <motion.div
        animate={status === 'wrong' ? { x: [0, -8, 8, -8, 8, 0] } : {}}
        transition={{ duration: 0.4 }}
      >
        <SentenceBuilder
          exercise={exercise}
          disabled={status != null}
          onCheck={(right) => setStatus(right ? 'correct' : 'wrong')}
        />
      </motion.div>
      {status === 'wrong' && (
        <div className="mt-3 rounded-2xl bg-white/70 p-3 text-center font-display text-lg font-bold text-turqdeep">
          {exercise.tokens.join(' ')}
          {exercise.punct}
        </div>
      )}
      <Feedback status={status} exercise={exercise} onNext={() => onAnswered(status === 'correct')} />
    </div>
  )
}

// ── Typed production (write the Turkish) ────────────────────────────────────
function TypeExercise({ exercise, onAnswered }) {
  const [value, setValue] = useState('')
  const [status, setStatus] = useState(null)

  const check = () => {
    if (status != null || !value.trim()) return
    const right = normalizeType(value) === normalizeType(exercise.answer)
    setStatus(right ? 'correct' : 'wrong')
  }

  return (
    <div>
      <div className="mb-3 text-sm font-bold uppercase tracking-wide text-rosedeep/70">
        {exercise.promptUk}
      </div>

      <div className="font-display text-3xl font-extrabold text-turqdeep">{exercise.question}</div>
      {exercise.uk && <div className="mt-1 text-sm font-semibold text-ink/50">{exercise.uk}</div>}

      <motion.div
        animate={status === 'wrong' ? { x: [0, -8, 8, -8, 8, 0] } : {}}
        transition={{ duration: 0.4 }}
        className="mt-4"
      >
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') check()
          }}
          disabled={status != null}
          autoFocus
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          placeholder="Напиши тут…"
          className="w-full rounded-2xl bg-white/90 px-4 py-4 font-display text-2xl font-bold text-ink shadow-card outline-none ring-1 ring-black/5 focus:ring-2 focus:ring-rose/40"
        />
      </motion.div>

      {status == null ? (
        <button
          onClick={check}
          disabled={!value.trim()}
          className="mt-4 w-full rounded-full bg-gradient-to-r from-rose to-rosedeep py-3 text-lg font-extrabold text-white shadow-soft disabled:opacity-40"
        >
          Перевірити
        </button>
      ) : (
        <>
          {status === 'wrong' && (
            <div className="mt-3 rounded-2xl bg-white/70 p-3 text-center font-display text-xl font-bold text-turqdeep">
              {exercise.answer}
            </div>
          )}
          <Feedback status={status} exercise={exercise} onNext={() => onAnswered(status === 'correct')} />
        </>
      )}
    </div>
  )
}

// ── Matching pairs ──────────────────────────────────────────────────────────
function MatchExercise({ exercise, onAnswered }) {
  const left = exercise.pairs
  const right = useMemo(() => shuffle(exercise.pairs), [exercise])
  const [pickedLeft, setPickedLeft] = useState(null)
  const [pickedRight, setPickedRight] = useState(null)
  const [matched, setMatched] = useState({}) // tr -> true
  const [wrongFlash, setWrongFlash] = useState(null)
  const [mistakes, setMistakes] = useState(0)

  const tryMatch = (l, r) => {
    if (l.tr === r.tr) {
      setMatched((m) => ({ ...m, [l.tr]: true }))
      setPickedLeft(null)
      setPickedRight(null)
    } else {
      setMistakes((n) => n + 1)
      setWrongFlash({ l: l.tr, r: r.tr })
      setTimeout(() => {
        setWrongFlash(null)
        setPickedLeft(null)
        setPickedRight(null)
      }, 500)
    }
  }

  const onLeft = (l) => {
    if (matched[l.tr]) return
    setPickedLeft(l)
    if (pickedRight) tryMatch(l, pickedRight)
  }
  const onRight = (r) => {
    if (matched[r.tr]) return
    setPickedRight(r)
    if (pickedLeft) tryMatch(pickedLeft, r)
  }

  const allDone = Object.keys(matched).length === left.length

  const cellCls = (item, side) => {
    const picked = side === 'L' ? pickedLeft?.tr === item.tr : pickedRight?.tr === item.tr
    const isWrong = wrongFlash && (side === 'L' ? wrongFlash.l === item.tr : wrongFlash.r === item.tr)
    if (matched[item.tr]) return 'bg-turquoise/20 text-turqdeep ring-2 ring-turquoise/60 opacity-70'
    if (isWrong) return 'bg-rose/20 text-rosedeep ring-2 ring-rose animate-shake'
    if (picked) return 'bg-sand text-ink ring-2 ring-rosedeep'
    return 'bg-white/90 text-ink ring-1 ring-black/5'
  }

  return (
    <div>
      <div className="mb-4 text-sm font-bold uppercase tracking-wide text-rosedeep/70">
        {exercise.promptUk}
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="grid gap-2">
          {left.map((item) => (
            <button
              key={item.tr}
              onClick={() => onLeft(item)}
              disabled={matched[item.tr]}
              className={`rounded-2xl px-3 py-3 font-display font-bold shadow-card transition ${cellCls(item, 'L')}`}
            >
              {item.tr}
            </button>
          ))}
        </div>
        <div className="grid gap-2">
          {right.map((item) => (
            <button
              key={item.tr}
              onClick={() => onRight(item)}
              disabled={matched[item.tr]}
              className={`rounded-2xl px-3 py-3 font-semibold shadow-card transition ${cellCls(item, 'R')}`}
            >
              {item.uk}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {allDone && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-5">
            <div className="rounded-2xl bg-turquoise/15 p-3 text-center font-display text-lg font-extrabold text-turqdeep">
              {mistakes === 0 ? '✓ Ідеально!' : '✓ Готово!'}
            </div>
            <button
              onClick={() => onAnswered(mistakes === 0)}
              className="mt-3 w-full rounded-full bg-gradient-to-r from-rose to-rosedeep py-3 text-lg font-extrabold text-white shadow-soft"
            >
              Далі →
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

import { mulberry32, shuffle, sample } from './rng.js'

// ─────────────────────────────────────────────────────────────────────────
//  practice.js — turns a level's teaching cards + dialogues into a generous,
//  mixed set of exercises. Format mix scales with level difficulty: early
//  levels lean multiple-choice / matching; later levels lean fill-in-the-
//  blank, sentence-building and dialogue completion.
// ─────────────────────────────────────────────────────────────────────────

const words = (s) => s.trim().split(/\s+/)

// Blank out the target phrase inside an example sentence, returning the
// surrounding text. Only works when the phrase appears verbatim.
function splitAround(sentence, phrase) {
  const idx = sentence.toLocaleLowerCase('tr').indexOf(phrase.toLocaleLowerCase('tr'))
  if (idx === -1) return null
  return {
    before: sentence.slice(0, idx),
    match: sentence.slice(idx, idx + phrase.length),
    after: sentence.slice(idx + phrase.length),
  }
}

function mcTr2Uk(card, pool, rand) {
  const distractors = sample(
    pool.filter((c) => c.uk !== card.uk),
    3,
    rand,
  ).map((c) => c.uk)
  return {
    kind: 'mc',
    promptUk: 'Що означає це слово?',
    question: card.tr,
    options: shuffle([card.uk, ...distractors], rand),
    answer: card.uk,
    explanation: `${card.tr} — ${card.uk}`,
  }
}

function mcUk2Tr(card, pool, rand) {
  const distractors = sample(
    pool.filter((c) => c.tr !== card.tr),
    3,
    rand,
  ).map((c) => c.tr)
  return {
    kind: 'mc',
    promptUk: 'Як буде турецькою?',
    question: card.uk,
    options: shuffle([card.tr, ...distractors], rand),
    answer: card.tr,
    explanation: `${card.uk} — ${card.tr}`,
  }
}

function matching(cards, rand) {
  const pairs = cards.map((c) => ({ tr: c.tr, uk: c.uk }))
  return {
    kind: 'match',
    promptUk: "З'єднай пари",
    pairs,
  }
}

function fill(card, pool, rand) {
  if (!card.ex) return null
  const parts = splitAround(card.ex.tr, card.tr)
  if (!parts) return null
  const distractors = sample(
    pool.filter((c) => c.tr !== card.tr),
    3,
    rand,
  ).map((c) => c.tr)
  return {
    kind: 'fill',
    promptUk: 'Заповни пропуск',
    before: parts.before,
    after: parts.after,
    answer: parts.match,
    uk: card.ex.uk,
    options: shuffle([parts.match, ...distractors], rand),
    explanation: `${card.ex.tr} — ${card.ex.uk}`,
  }
}

function reorder(card, rand) {
  if (!card.ex) return null
  const tokens = words(card.ex.tr.replace(/[.?!]$/, ''))
  const punct = (card.ex.tr.match(/[.?!]$/) || [''])[0]
  if (tokens.length < 3 || tokens.length > 7) return null
  return {
    kind: 'reorder',
    promptUk: 'Склади речення',
    tokens, // correct order
    punct,
    uk: card.ex.uk,
  }
}

// Typed production: show the Ukrainian, ask the learner to write the Turkish.
// Builds real recall rather than recognition.
function typeExercise(card) {
  return {
    kind: 'type',
    promptUk: 'Напиши турецькою',
    question: card.uk,
    answer: card.tr,
    uk: card.ex ? card.ex.uk : undefined,
    explanation: `${card.tr} — ${card.uk}`,
  }
}

// Listening comprehension: hear a Turkish word/phrase, pick which one it was.
function listenExercise(card, pool, rand) {
  const distractors = sample(
    pool.filter((c) => c.tr !== card.tr),
    3,
    rand,
  ).map((c) => c.tr)
  return {
    kind: 'listen',
    promptUk: 'Послухай і обери, що почув(ла)',
    audio: card.tr,
    options: shuffle([card.tr, ...distractors], rand),
    answer: card.tr,
    uk: card.uk,
    explanation: `${card.tr} — ${card.uk}`,
  }
}

// Reverse typed production: show the Turkish, ask the learner to write the
// Ukrainian meaning. Hardest recall direction, late levels only.
function rtypeExercise(card) {
  return {
    kind: 'rtype',
    promptUk: 'Напиши українською',
    question: card.tr,
    answer: card.uk,
    explanation: `${card.tr} — ${card.uk}`,
  }
}

function dialogueExercise(dialogue, pool, rand) {
  const lines = dialogue.lines
  if (lines.length < 2) return null
  // Blank a non-first line so there is context above it.
  const blankIdx = 1 + Math.floor(rand() * (lines.length - 1))
  const answer = lines[blankIdx].tr
  const distractors = sample(
    pool.filter((c) => c.tr !== answer && words(c.tr).length > 1),
    2,
    rand,
  ).map((c) => c.tr)
  // Fall back to single-word distractors if the level is short on phrases.
  while (distractors.length < 2) {
    const extra = sample(pool, 1, rand)[0]
    if (extra && extra.tr !== answer && !distractors.includes(extra.tr)) distractors.push(extra.tr)
    else break
  }
  return {
    kind: 'dialogue',
    promptUk: 'Обери відповідь, якої бракує в діалозі',
    titleUk: dialogue.titleUk,
    contextLines: lines.slice(0, blankIdx),
    blankWho: lines[blankIdx].who,
    blankUk: lines[blankIdx].uk,
    options: shuffle([answer, ...distractors], rand),
    answer,
    explanation: `${answer} — ${lines[blankIdx].uk}`,
  }
}

/**
 * Build the practice set for a level. `count` is proportional to how much was
 * taught (not a small fixed cap). Difficulty tiers shift the format mix.
 */
export function buildPractice(level) {
  const rand = mulberry32(level.id * 7919 + 13)
  const cards = level.cards || []
  const dialogues = level.dialogues || []
  const tier = level.id <= 3 ? 'early' : level.id <= 9 ? 'mid' : 'late'

  const exercises = []

  // 1. Multiple choice — always present, heavier early.
  const mcCount = tier === 'early' ? cards.length : tier === 'mid' ? Math.ceil(cards.length * 0.6) : Math.ceil(cards.length * 0.4)
  const mcCards = sample(cards, Math.min(mcCount, cards.length), rand)
  mcCards.forEach((c, i) => {
    exercises.push(i % 2 === 0 ? mcTr2Uk(c, cards, rand) : mcUk2Tr(c, cards, rand))
  })

  // 2. Matching — chunks of up to 5 cards. Heavier early.
  const matchGroups = tier === 'early' ? 3 : tier === 'mid' ? 2 : 1
  const shuffledForMatch = shuffle(cards, rand)
  for (let g = 0; g < matchGroups; g++) {
    const chunk = shuffledForMatch.slice(g * 5, g * 5 + 5)
    if (chunk.length >= 3) exercises.push(matching(chunk, rand))
  }

  // 3. Fill-in-the-blank — heavier mid/late.
  const fillCount = tier === 'early' ? 3 : tier === 'mid' ? 6 : 6
  const fills = sample(cards, cards.length, rand)
    .map((c) => fill(c, cards, rand))
    .filter(Boolean)
    .slice(0, fillCount)
  exercises.push(...fills)

  // 4. Reorder / sentence building — heavier mid/late.
  const reorderCount = tier === 'early' ? 2 : tier === 'mid' ? 5 : 5
  const reorders = sample(cards, cards.length, rand)
    .map((c) => reorder(c, rand))
    .filter(Boolean)
    .slice(0, reorderCount)
  exercises.push(...reorders)

  // 4b. Typed production — recall from Ukrainian, mid/late only (id>=7).
  //     Restricted to short (1-3 word) answers so it stays achievable.
  if (level.id >= 7) {
    const typeCount = tier === 'late' ? 5 : 3
    const typeCards = sample(
      cards.filter((c) => {
        const n = words(c.tr).length
        return n >= 1 && n <= 3
      }),
      cards.length,
      rand,
    ).slice(0, typeCount)
    exercises.push(...typeCards.map((c) => typeExercise(c)))
  }

  // 4c. Listening comprehension — every level. Prefer short (1-3 word) audio.
  const listenCount = tier === 'early' ? 2 : 3
  const listenCards = sample(
    cards.filter((c) => {
      const n = words(c.tr).length
      return n >= 1 && n <= 3
    }),
    cards.length,
    rand,
  ).slice(0, listenCount)
  exercises.push(...listenCards.map((c) => listenExercise(c, cards, rand)))

  // 4d. Reverse typed production (Turkish → Ukrainian) — late levels (id>=15).
  //     Restricted to short (1-3 word) Ukrainian answers so it stays fair.
  if (level.id >= 15) {
    const rtypeCards = sample(
      cards.filter((c) => {
        const n = words(c.uk).length
        return n >= 1 && n <= 3
      }),
      cards.length,
      rand,
    ).slice(0, 3)
    exercises.push(...rtypeCards.map((c) => rtypeExercise(c)))
  }

  // 5. Dialogue completion — whenever dialogues exist, more emphasis late.
  const dlgReps = tier === 'late' ? 2 : 1
  dialogues.forEach((d) => {
    for (let r = 0; r < dlgReps; r++) {
      const ex = dialogueExercise(d, cards, rand)
      if (ex) exercises.push(ex)
    }
  })

  // Interleave so the same format doesn't cluster. Group by kind, then weave.
  return weave(exercises, rand)
}

function weave(exercises, rand) {
  const byKind = {}
  for (const ex of exercises) {
    if (!ex) continue
    ;(byKind[ex.kind] ||= []).push(ex)
  }
  Object.values(byKind).forEach((list) => list.sort(() => rand() - 0.5))
  const order = ['mc', 'listen', 'match', 'fill', 'type', 'rtype', 'reorder', 'dialogue']
  const out = []
  let added = true
  while (added) {
    added = false
    for (const k of order) {
      if (byKind[k] && byKind[k].length) {
        out.push(byKind[k].shift())
        added = true
      }
    }
  }
  return out
}

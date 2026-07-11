import { mulberry32, shuffle, sample } from './rng.js'

// ─────────────────────────────────────────────────────────────────────────
//  review.js — end-of-level mixed review that pulls vocabulary from PREVIOUS
//  levels too (spaced-repetition style). The amount scales with how much has
//  been learned so far, and struggled words are prioritised.
// ─────────────────────────────────────────────────────────────────────────

function mcTr2Uk(card, pool, rand) {
  const distractors = sample(pool.filter((c) => c.uk !== card.uk), 3, rand).map((c) => c.uk)
  return {
    kind: 'mc',
    promptUk: 'Повторення: що означає це слово?',
    question: card.tr,
    options: shuffle([card.uk, ...distractors], rand),
    answer: card.uk,
    explanation: `${card.tr} — ${card.uk}`,
  }
}

function mcUk2Tr(card, pool, rand) {
  const distractors = sample(pool.filter((c) => c.tr !== card.tr), 3, rand).map((c) => c.tr)
  return {
    kind: 'mc',
    promptUk: 'Повторення: як буде турецькою?',
    question: card.uk,
    options: shuffle([card.tr, ...distractors], rand),
    answer: card.tr,
    explanation: `${card.uk} — ${card.tr}`,
  }
}

function matching(cards, rand) {
  return {
    kind: 'match',
    promptUk: "Повторення: з'єднай пари",
    pairs: cards.map((c) => ({ tr: c.tr, uk: c.uk })),
  }
}

/**
 * @param {object} level        current level
 * @param {object[]} allLevels  every level, in order
 * @param {object} struggled    { [turkishWord]: missCount } from progress
 */
export function buildReview(level, allLevels, struggled = {}) {
  const rand = mulberry32(level.id * 104729 + 1)

  const prior = allLevels.filter((l) => l.id < level.id)
  const priorCards = prior.flatMap((l) => l.cards || [])
  const currentCards = level.cards || []
  const allSeen = [...priorCards, ...currentCards]

  // Scale with total learning so far — more content unlocked => longer review.
  const reviewSize = Math.min(14, Math.max(6, Math.round(allSeen.length * 0.15)))

  // Prioritise struggled words, then a mix of current + prior.
  const struggledCards = allSeen.filter((c) => struggled[c.tr] > 0)
  const currentSample = sample(currentCards, Math.ceil(reviewSize * 0.5), rand)
  const priorSample = sample(priorCards, Math.ceil(reviewSize * 0.5), rand)

  const chosen = dedupe([...sample(struggledCards, 3, rand), ...currentSample, ...priorSample]).slice(0, reviewSize)

  const exercises = chosen.map((c, i) =>
    i % 2 === 0 ? mcTr2Uk(c, allSeen, rand) : mcUk2Tr(c, allSeen, rand),
  )

  // A couple of matching rounds mixing eras for good measure.
  if (allSeen.length >= 6) {
    exercises.splice(2, 0, matching(sample(allSeen, 5, rand), rand))
  }
  if (allSeen.length >= 12) {
    exercises.push(matching(sample(allSeen, 5, rand), rand))
  }

  return exercises
}

function dedupe(cards) {
  const seen = new Set()
  return cards.filter((c) => {
    if (!c || seen.has(c.tr)) return false
    seen.add(c.tr)
    return true
  })
}

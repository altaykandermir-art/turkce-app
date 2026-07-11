import { mulberry32, shuffle, sample } from './rng.js'

// ─────────────────────────────────────────────────────────────────────────
//  weakReview.js — a focused drill built ONLY from the words the learner has
//  struggled with (missed at least once). Mirrors the exercise-object style
//  from review.js so the same renderer handles everything.
// ─────────────────────────────────────────────────────────────────────────

function mcTr2Uk(card, pool, rand) {
  const distractors = sample(pool.filter((c) => c.uk !== card.uk), 3, rand).map((c) => c.uk)
  return {
    kind: 'mc',
    promptUk: 'Складне слово: що воно означає?',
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
    promptUk: 'Складне слово: як буде турецькою?',
    question: card.uk,
    options: shuffle([card.tr, ...distractors], rand),
    answer: card.tr,
    explanation: `${card.uk} — ${card.tr}`,
  }
}

function matching(cards) {
  return {
    kind: 'match',
    promptUk: "Складні слова: з'єднай пари",
    pairs: cards.map((c) => ({ tr: c.tr, uk: c.uk })),
  }
}

/**
 * Build a drill from the learner's struggled words.
 * @param {object[]} levels          every level (each with a `cards` array)
 * @param {object} struggledWords    { [turkishWord]: missCount }
 * @returns {object[]} exercise objects (empty if fewer than 4 struggled words)
 */
export function buildWeakReview(levels, struggledWords = {}) {
  const allCards = levels.flatMap((l) => l.cards || [])

  // Cards the learner has actually missed, hardest first.
  const weakCards = allCards
    .filter((c) => (struggledWords[c.tr] || 0) > 0)
    .sort((a, b) => (struggledWords[b.tr] || 0) - (struggledWords[a.tr] || 0))

  if (weakCards.length < 4) return []

  // Stable shuffle seeded from how many words are struggled.
  const rand = mulberry32(weakCards.length * 2654435761 + 7)

  const TARGET = 12
  const exercises = []

  // Cycle through the weak cards (hardest first) alternating direction until we
  // reach the target. Repeats are fine — the most-missed words come up more.
  let i = 0
  while (exercises.length < TARGET) {
    const card = weakCards[i % weakCards.length]
    const tr2uk = i % 2 === 0
    exercises.push(tr2uk ? mcTr2Uk(card, allCards, rand) : mcUk2Tr(card, allCards, rand))
    i++
  }

  // An occasional matching round of 5 drawn from the weak pool.
  if (weakCards.length >= 5) {
    exercises.splice(3, 0, matching(sample(weakCards, 5, rand)))
  }

  return exercises
}

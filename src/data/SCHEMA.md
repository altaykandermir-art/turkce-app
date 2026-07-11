# Level content schema

Every level lives in its own file `src/data/levels/levelNN.js` and default-exports
one object shaped like this. `src/data/levels/index.js` aggregates them in order.

```js
export default {
  id: 4,                       // integer, matches file number, sequential
  title: 'Family words',       // English theme (internal reference only)
  titleUk: 'Слова про сім’ю',  // Ukrainian title shown in the UI
  emoji: '👨‍👩‍👧',              // one emoji for the level-map tile
  blurbUk: 'Навчися говорити про свою родину турецькою.', // 1-line intro (Ukrainian)

  // TEACHING CARDS — aim for ~15-20 where the topic allows.
  cards: [
    {
      tr: 'anne',                       // Turkish word/phrase
      uk: 'мама',                       // Ukrainian translation
      pron: 'ан-не',                    // phonetic hint in Cyrillic syllables
      ex: { tr: 'Annem çok güzel.', uk: 'Моя мама дуже красива.' }, // example sentence
    },
    // ...
  ],

  // OPTIONAL dialogues — power the dialogue-completion practice + later levels.
  dialogues: [
    {
      titleUk: 'Знайомство',
      lines: [
        { who: 'A', tr: 'Adın ne?', uk: 'Як тебе звати?' },
        { who: 'B', tr: 'Benim adım Olena.', uk: 'Мене звати Олена.' },
      ],
    },
  ],
}
```

Practice exercises and the mixed review are GENERATED automatically from the
teaching cards + dialogues (see `src/lib/practice.js` and `src/lib/review.js`),
so authors only write clean teaching content. Early levels lean
multiple-choice/matching; later levels (higher `id`) automatically lean
fill-in-the-blank / sentence-building / dialogue.

Rules for good content:
- `uk` is natural Ukrainian, not transliteration.
- `pron` uses Cyrillic syllables joined by hyphens (how a Ukrainian would say it).
- Every card SHOULD have an `ex` example sentence (needed for fill/reorder practice).
- Example sentences should reuse level vocabulary and stay short (3-7 words).
- Provide at least one `dialogue` from Level 5 onward where the topic supports it.
```

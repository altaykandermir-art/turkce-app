export default {
  id: 29,
  title: 'Deeper romantic conversation',
  titleUk: 'Романтична розмова',
  emoji: '💞',
  blurbUk: 'Щирі й теплі слова кохання турецькою.',
  grammar: {
    titleUk: 'Теплі й романтичні звороти',
    pointsUk: [
      'Суфікс -sız/-siz означає «без»: sen + siz → sensiz (без тебе); а -le/-la — «з»: sen + inle → seninle (з тобою).',
      '«Beni mutlu ediyorsun» дослівно — «ти робиш мене щасливим» (mutlu etmek — робити щасливим).',
      '«Hayatımın aşkı» — «кохання мого життя»; присвійні суфікси -ım/-ın показують «мій/твій»: aşkım — моє кохання.',
    ], // 2 to 4 short Ukrainian bullets
    examples: [
      { tr: 'Sensiz olamam.', uk: 'Я не можу без тебе.' },
      { tr: 'Beni çok mutlu ediyorsun.', uk: 'Ти робиш мене дуже щасливим.' },
      { tr: 'Hayatımın aşkısın.', uk: 'Ти кохання мого життя.' },
    ], // 1 to 3 examples using the level's vocabulary
  },
  cards: [
    { tr: 'sensiz', uk: 'без тебе', pron: 'сен-сіз', ex: { tr: 'Sensiz olamam.', uk: 'Я не можу без тебе.' } },
    { tr: 'seninle', uk: 'з тобою', pron: 'се-нін-ле', ex: { tr: 'Seninle mutluyum.', uk: 'Я щасливий з тобою.' } },
    { tr: 'aşk', uk: 'кохання', pron: 'ашк', ex: { tr: 'Sen benim aşkımsın.', uk: 'Ти моє кохання.' } },
    { tr: 'kalp', uk: 'серце', pron: 'кальп', ex: { tr: 'Kalbim sadece senin.', uk: 'Моє серце лише твоє.' } },
    { tr: 'sarılmak', uk: 'обіймати', pron: 'са-рил-мак', ex: { tr: 'Sana sarılmak istiyorum.', uk: 'Я хочу тебе обійняти.' } },
    { tr: 'öpmek', uk: 'цілувати', pron: 'оп-мек', ex: { tr: 'Seni öpmek istiyorum.', uk: 'Я хочу тебе поцілувати.' } },
    { tr: 'özlemek', uk: 'сумувати', pron: 'оз-ле-мек', ex: { tr: 'Seni çok özledim.', uk: 'Я дуже за тобою сумую.' } },
    { tr: 'mutlu', uk: 'щасливий', pron: 'мут-лу', ex: { tr: 'Beni çok mutlu ediyorsun.', uk: 'Ти робиш мене дуже щасливим.' } },
    { tr: 'hayat', uk: 'життя', pron: 'ха-ят', ex: { tr: 'Hayatımın aşkısın.', uk: 'Ти кохання мого життя.' } },
    { tr: 'gözlerin', uk: 'твої очі', pron: 'гоз-ле-рін', ex: { tr: 'Gözlerin çok güzel.', uk: 'Твої очі дуже гарні.' } },
    { tr: 'gülüşün', uk: 'твоя усмішка', pron: 'гю-лю-шюн', ex: { tr: 'Gülüşün beni büyülüyor.', uk: 'Твоя усмішка мене зачаровує.' } },
    { tr: 'seviyorum', uk: 'кохаю', pron: 'се-ві-йо-рум', ex: { tr: 'Seni çok seviyorum.', uk: 'Я тебе дуже кохаю.' } },
    { tr: 'canım', uk: 'любий/люба', pron: 'джа-ним', ex: { tr: 'İyi geceler, canım.', uk: 'На добраніч, любий.' } },
    { tr: 'birlikte', uk: 'разом', pron: 'бір-лік-те', ex: { tr: 'Sonsuza kadar birlikte.', uk: 'Разом назавжди.' } },
    { tr: 'düşünmek', uk: 'думати', pron: 'дю-шюн-мек', ex: { tr: 'Hep seni düşünüyorum.', uk: 'Я завжди думаю про тебе.' } },
    { tr: 'değerli', uk: 'дорогоцінний', pron: 'де-ер-лі', ex: { tr: 'Sen benim için değerlisin.', uk: 'Ти для мене дорогоцінний.' } },
    { tr: 'rüya', uk: 'мрія', pron: 'рю-я', ex: { tr: 'Sen bir rüya gibisin.', uk: 'Ти немов мрія.' } },
    { tr: 'gülümsemek', uk: 'усміхатися', pron: 'гю-люм-се-мек', ex: { tr: 'Seninle gülümsüyorum.', uk: 'З тобою я усміхаюся.' } },
  ],
  dialogues: [
    {
      titleUk: 'Ніжні слова',
      lines: [
        { who: 'A', tr: 'Seni çok özledim.', uk: 'Я дуже за тобою сумувала.' },
        { who: 'B', tr: 'Ben de seni, canım.', uk: 'Я теж за тобою, люба.' },
        { who: 'A', tr: 'Sana sarılmak istiyorum.', uk: 'Я хочу тебе обійняти.' },
        { who: 'B', tr: 'Sensiz olamam, gel bana.', uk: 'Я не можу без тебе, іди до мене.' },
      ],
    },
    {
      titleUk: 'Наше майбутнє',
      lines: [
        { who: 'A', tr: 'Seninle mutluyum.', uk: 'Я щаслива з тобою.' },
        { who: 'B', tr: 'Sen hayatımın aşkısın.', uk: 'Ти кохання мого життя.' },
        { who: 'A', tr: 'Beni çok mutlu ediyorsun.', uk: 'Ти робиш мене дуже щасливою.' },
        { who: 'B', tr: 'Sonsuza kadar birlikte olalım.', uk: 'Будьмо разом назавжди.' },
      ],
    },
  ],
}

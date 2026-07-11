export default {
  id: 15,
  title: 'Directions & places',
  titleUk: 'Напрямки і місця',
  emoji: '🧭',
  blurbUk: 'Слова про напрямки і місця турецькою.',
  grammar: {
    titleUk: 'Напрямки і місця',
    pointsUk: [
      'Місце («де?», nerede) — закінчення -da/-de: markette (у магазині), durakta (на зупинці).',
      'Напрямок («куди?», nereye) — закінчення -a/-e: markete (до магазину); а «звідки?» — -dan/-den: marketten (з магазину).',
      'Накази-вказівки: sağa dön (поверни праворуч), sola dön (поверни ліворуч), düz git (йди прямо).',
    ],
    examples: [
      { tr: 'Eczane nerede?', uk: 'Де аптека?' },
      { tr: 'Köşeden sola dön.', uk: 'На розі поверни ліворуч.' },
      { tr: 'Buradan düz git.', uk: 'Звідси йди прямо.' },
    ],
  },
  cards: [
    { tr: 'sağ', uk: 'право', pron: 'саа', ex: { tr: 'Market sağ tarafta.', uk: 'Магазин з правого боку.' } },
    { tr: 'sol', uk: 'ліво', pron: 'сол', ex: { tr: 'Okul sol tarafta.', uk: 'Школа з лівого боку.' } },
    { tr: 'düz', uk: 'прямо', pron: 'дюз', ex: { tr: 'Buradan düz git.', uk: 'Звідси йди прямо.' } },
    { tr: 'ileri', uk: 'вперед', pron: 'і-ле-рі', ex: { tr: 'Biraz daha ileri git.', uk: 'Пройди ще трохи вперед.' } },
    { tr: 'geri', uk: 'назад', pron: 'ґе-рі', ex: { tr: 'Lütfen geri dön.', uk: 'Будь ласка, повернися назад.' } },
    { tr: 'yakın', uk: 'близько', pron: 'я-кин', ex: { tr: 'Otel çok yakın.', uk: 'Готель дуже близько.' } },
    { tr: 'uzak', uk: 'далеко', pron: 'у-зак', ex: { tr: 'İstasyon buradan uzak.', uk: 'Станція звідси далеко.' } },
    { tr: 'nerede', uk: 'де', pron: 'не-ре-де', ex: { tr: 'Tuvalet nerede?', uk: 'Де туалет?' } },
    { tr: 'sola dön', uk: 'поверни ліворуч', pron: 'со-ла дьон', ex: { tr: 'Köşeden sola dön.', uk: 'На розі поверни ліворуч.' } },
    { tr: 'sağa dön', uk: 'поверни праворуч', pron: 'саа дьон', ex: { tr: 'Işıkta sağa dön.', uk: 'На світлофорі поверни праворуч.' } },
    { tr: 'köşe', uk: 'ріг', pron: 'кьо-ше', ex: { tr: 'Eczane köşede.', uk: 'Аптека на розі.' } },
    { tr: 'cadde', uk: 'проспект', pron: 'джад-де', ex: { tr: 'Bu cadde çok uzun.', uk: 'Цей проспект дуже довгий.' } },
    { tr: 'sokak', uk: 'вулиця', pron: 'со-как', ex: { tr: 'Evim bu sokakta.', uk: 'Мій дім на цій вулиці.' } },
    { tr: 'meydan', uk: 'площа', pron: 'мей-дан', ex: { tr: 'Meydan çok kalabalık.', uk: 'Площа дуже людна.' } },
    { tr: 'durak', uk: 'зупинка', pron: 'ду-рак', ex: { tr: 'Otobüs durağı nerede?', uk: 'Де автобусна зупинка?' } },
    { tr: 'hastane', uk: 'лікарня', pron: 'хас-та-не', ex: { tr: 'Hastane çok yakın.', uk: 'Лікарня дуже близько.' } },
    { tr: 'eczane', uk: 'аптека', pron: 'едж-за-не', ex: { tr: 'En yakın eczane nerede?', uk: 'Де найближча аптека?' } },
    { tr: 'köprü', uk: 'міст', pron: 'кьоп-рю', ex: { tr: 'Köprüden geç ve düz git.', uk: 'Перейди міст і йди прямо.' } },
  ],
  dialogues: [
    {
      titleUk: 'Питаємо дорогу',
      lines: [
        { who: 'A', tr: 'Affedersiniz, eczane nerede?', uk: 'Вибачте, де аптека?' },
        { who: 'B', tr: 'Düz git, sonra sola dön.', uk: 'Йди прямо, потім поверни ліворуч.' },
        { who: 'A', tr: 'Uzak mı?', uk: 'Це далеко?' },
        { who: 'B', tr: 'Hayır, çok yakın.', uk: 'Ні, дуже близько.' },
      ],
    },
    {
      titleUk: 'Шукаємо зупинку',
      lines: [
        { who: 'A', tr: 'Otobüs durağı nerede?', uk: 'Де автобусна зупинка?' },
        { who: 'B', tr: 'Köşeden sağa dön, durak orada.', uk: 'На розі поверни праворуч, зупинка там.' },
      ],
    },
  ],
}

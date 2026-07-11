export default {
  id: 22,
  title: 'Work & school',
  titleUk: 'Робота і навчання',
  emoji: '💼',
  blurbUk: 'Слова про роботу та навчання турецькою.',
  grammar: {
    titleUk: 'Де ти працюєш і ким',
    pointsUk: [
      '«Працювати десь» = місце + суфікс -de/-da + çalışmak: okulda çalışmak = працювати в школі, ofiste çalışıyorum = я працюю в офісі.',
      'Питання про професію: Ne iş yapıyorsun? = ким ти працюєш? Відповідь із суфіксом: Ben öğretmenim = я вчитель.',
      'Про щоденні справи вживають теперішній тривалий час -iyor: çalışıyorum = я працюю, öğreniyorum = я вчуся.',
    ],
    examples: [
      { tr: 'Ne iş yapıyorsun?', uk: 'Ким ти працюєш?' },
      { tr: 'Bir okulda çalışıyorum.', uk: 'Я працюю в школі.' },
    ],
  },
  cards: [
    { tr: 'iş', uk: 'робота', pron: 'іш', ex: { tr: 'Yeni bir iş buldum.', uk: 'Я знайшов нову роботу.' } },
    { tr: 'okul', uk: 'школа', pron: 'о-кул', ex: { tr: 'Okul saat dokuzda başlar.', uk: 'Школа починається о дев’ятій.' } },
    { tr: 'öğretmen', uk: 'учитель', pron: 'о-ьрет-мен', ex: { tr: 'Öğretmen çok iyi.', uk: 'Учитель дуже добрий.' } },
    { tr: 'öğrenci', uk: 'учень', pron: 'о-ьрен-джі', ex: { tr: 'Bu öğrenci çalışkan.', uk: 'Цей учень старанний.' } },
    { tr: 'toplantı', uk: 'зустріч', pron: 'топ-лан-ти', ex: { tr: 'Toplantı yarın var.', uk: 'Зустріч буде завтра.' } },
    { tr: 'ödev', uk: 'домашнє завдання', pron: 'о-дев', ex: { tr: 'Ödev çok zordu.', uk: 'Домашнє завдання було важке.' } },
    { tr: 'ofis', uk: 'офіс', pron: 'о-фіс', ex: { tr: 'Ofis şehir merkezinde.', uk: 'Офіс у центрі міста.' } },
    { tr: 'patron', uk: 'начальник', pron: 'пат-рон', ex: { tr: 'Patron bugün yok.', uk: 'Начальника сьогодні немає.' } },
    { tr: 'maaş', uk: 'зарплата', pron: 'ма-аш', ex: { tr: 'Maaş ay sonunda gelir.', uk: 'Зарплата приходить наприкінці місяця.' } },
    { tr: 'sınav', uk: 'іспит', pron: 'си-нав', ex: { tr: 'Yarın sınav var.', uk: 'Завтра іспит.' } },
    { tr: 'ders', uk: 'урок', pron: 'дерс', ex: { tr: 'Ders çok ilginçti.', uk: 'Урок був дуже цікавий.' } },
    { tr: 'kitap', uk: 'книга', pron: 'кі-тап', ex: { tr: 'Bu kitap çok kalın.', uk: 'Ця книга дуже товста.' } },
    { tr: 'kalem', uk: 'ручка', pron: 'ка-лем', ex: { tr: 'Kalem masada.', uk: 'Ручка на столі.' } },
    { tr: 'bilgisayar', uk: 'комп’ютер', pron: 'біл-гі-са-яр', ex: { tr: 'Bilgisayar bozuldu.', uk: 'Комп’ютер зламався.' } },
    { tr: 'çalışmak', uk: 'працювати', pron: 'ча-лиш-мак', ex: { tr: 'Çok çalışmak lazım.', uk: 'Треба багато працювати.' } },
    { tr: 'öğrenmek', uk: 'вчитися', pron: 'о-ьрен-мек', ex: { tr: 'Türkçe öğrenmek istiyorum.', uk: 'Я хочу вчити турецьку.' } },
    { tr: 'proje', uk: 'проєкт', pron: 'про-е', ex: { tr: 'Proje bugün bitti.', uk: 'Проєкт сьогодні завершився.' } },
    { tr: 'meslek', uk: 'професія', pron: 'мес-лек', ex: { tr: 'Senin mesleğin ne?', uk: 'Яка твоя професія?' } },
  ],
  dialogues: [
    {
      titleUk: 'Про роботу',
      lines: [
        { who: 'A', tr: 'Ne iş yapıyorsun?', uk: 'Ким ти працюєш?' },
        { who: 'B', tr: 'Ben öğretmenim.', uk: 'Я вчитель.' },
        { who: 'A', tr: 'Nerede çalışıyorsun?', uk: 'Де ти працюєш?' },
        { who: 'B', tr: 'Bir okulda çalışıyorum.', uk: 'Я працюю в школі.' },
      ],
    },
    {
      titleUk: 'У школі',
      lines: [
        { who: 'A', tr: 'Ödev bitti mi?', uk: 'Домашнє завдання готове?' },
        { who: 'B', tr: 'Hayır, sınav için çalışıyorum.', uk: 'Ні, я готуюся до іспиту.' },
      ],
    },
  ],
}

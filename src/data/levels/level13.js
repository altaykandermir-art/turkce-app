export default {
  id: 13,
  title: 'Weather & seasons',
  titleUk: 'Погода і пори року',
  emoji: '🌤️',
  blurbUk: 'Слова про погоду і пори року турецькою.',
  grammar: {
    titleUk: 'Погода і пори року',
    pointsUk: [
      'Про погоду кажемо через слово «hava» (погода): Hava güzel — «Погода гарна», Hava soğuk — «Холодно».',
      'Дощ і сніг ідуть з дієсловом «yağmak»: Yağmur yağıyor — «Іде дощ», Kar yağıyor — «Іде сніг».',
      'Пори року в значенні «влітку/взимку» беруть закінчення -ın/-in: yazın (влітку), kışın (взимку).',
    ],
    examples: [
      { tr: 'Bugün hava soğuk.', uk: 'Сьогодні холодно.' },
      { tr: 'Dışarıda yağmur yağıyor.', uk: 'Надворі йде дощ.' },
      { tr: 'Kışın çok kar yağar.', uk: 'Взимку йде багато снігу.' },
    ],
  },
  cards: [
    { tr: 'hava', uk: 'погода', pron: 'ха-ва', ex: { tr: 'Bugün hava çok güzel.', uk: 'Сьогодні погода дуже гарна.' } },
    { tr: 'güneş', uk: 'сонце', pron: 'ґю-неш', ex: { tr: 'Güneş çok parlak.', uk: 'Сонце дуже яскраве.' } },
    { tr: 'yağmur', uk: 'дощ', pron: 'яй-мур', ex: { tr: 'Dışarıda yağmur var.', uk: 'Надворі дощ.' } },
    { tr: 'kar', uk: 'сніг', pron: 'кар', ex: { tr: 'Kışın çok kar yağar.', uk: 'Взимку йде багато снігу.' } },
    { tr: 'rüzgar', uk: 'вітер', pron: 'рюз-ґяр', ex: { tr: 'Bugün rüzgar çok kuvvetli.', uk: 'Сьогодні вітер дуже сильний.' } },
    { tr: 'bulut', uk: 'хмара', pron: 'бу-лут', ex: { tr: 'Gökyüzünde bulut var.', uk: 'На небі є хмара.' } },
    { tr: 'sıcak', uk: 'спекотно', pron: 'си-джак', ex: { tr: 'Yazın hava çok sıcak.', uk: 'Влітку дуже спекотно.' } },
    { tr: 'soğuk', uk: 'холодно', pron: 'со-ук', ex: { tr: 'Bugün hava soğuk.', uk: 'Сьогодні холодно.' } },
    { tr: 'yağmurlu', uk: 'дощовий', pron: 'яй-мур-лу', ex: { tr: 'Hava bugün yağmurlu.', uk: 'Сьогодні дощова погода.' } },
    { tr: 'güneşli', uk: 'сонячний', pron: 'ґю-неш-лі', ex: { tr: 'Bugün hava güneşli.', uk: 'Сьогодні сонячно.' } },
    { tr: 'ilkbahar', uk: 'весна', pron: 'ілк-ба-хар', ex: { tr: 'İlkbaharda çiçekler açar.', uk: 'Навесні квіти розквітають.' } },
    { tr: 'yaz', uk: 'літо', pron: 'яз', ex: { tr: 'Yaz çok sıcak oluyor.', uk: 'Літо буває дуже спекотним.' } },
    { tr: 'sonbahar', uk: 'осінь', pron: 'сон-ба-хар', ex: { tr: 'Sonbaharda yapraklar düşer.', uk: 'Восени листя опадає.' } },
    { tr: 'kış', uk: 'зима', pron: 'киш', ex: { tr: 'Kış çok soğuk geçiyor.', uk: 'Зима дуже холодна.' } },
    { tr: 'sıcaklık', uk: 'температура', pron: 'си-джак-лик', ex: { tr: 'Bugün sıcaklık yüksek.', uk: 'Сьогодні температура висока.' } },
    { tr: 'gökyüzü', uk: 'небо', pron: 'ґьок-ю-зю', ex: { tr: 'Gökyüzü çok mavi.', uk: 'Небо дуже синє.' } },
    { tr: 'fırtına', uk: 'буря', pron: 'фир-ти-на', ex: { tr: 'Akşam fırtına başladı.', uk: 'Увечері почалася буря.' } },
    { tr: 'sis', uk: 'туман', pron: 'сіс', ex: { tr: 'Sabah çok sis vardı.', uk: 'Вранці був густий туман.' } },
  ],
  dialogues: [
    {
      titleUk: 'Розмова про погоду',
      lines: [
        { who: 'A', tr: 'Bugün hava nasıl?', uk: 'Яка сьогодні погода?' },
        { who: 'B', tr: 'Hava güneşli ve sıcak.', uk: 'Погода сонячна і тепла.' },
        { who: 'A', tr: 'Yarın yağmur var mı?', uk: 'Завтра буде дощ?' },
        { who: 'B', tr: 'Evet, yarın yağmurlu olacak.', uk: 'Так, завтра буде дощово.' },
      ],
    },
    {
      titleUk: 'Улюблена пора року',
      lines: [
        { who: 'A', tr: 'En sevdiğin mevsim hangisi?', uk: 'Яка твоя улюблена пора року?' },
        { who: 'B', tr: 'Yaz, çünkü hava sıcak.', uk: 'Літо, бо погода тепла.' },
      ],
    },
  ],
}

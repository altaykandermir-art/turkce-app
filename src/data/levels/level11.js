export default {
  id: 11,
  title: 'Colors',
  titleUk: 'Кольори',
  emoji: '🎨',
  blurbUk: 'Назви кольорів турецькою.',
  grammar: {
    titleUk: 'Прикметники кольору',
    pointsUk: [
      'Прикметник стоїть ПЕРЕД іменником і не змінює форму: kırmızı elma (червоне яблуко), kırmızı elmalar (червоні яблука).',
      'renk означає «колір», renkli — «кольоровий».',
      'Щоб спитати про колір: Ne renk? (Якого кольору?): Bu ne renk? (Це якого кольору?).',
    ],
    examples: [
      { tr: 'Kırmızı elma.', uk: 'Червоне яблуко.' },
      { tr: 'Bu ne renk?', uk: 'Це якого кольору?' },
      { tr: 'En sevdiğin renk ne?', uk: 'Який твій улюблений колір?' },
    ],
  },
  cards: [
    { tr: 'kırmızı', uk: 'червоний', pron: 'кир-ми-зи', ex: { tr: 'Elma kırmızı.', uk: 'Яблуко червоне.' } },
    { tr: 'mavi', uk: 'синій', pron: 'ма-ві', ex: { tr: 'Gökyüzü mavi.', uk: 'Небо синє.' } },
    { tr: 'sarı', uk: 'жовтий', pron: 'са-ри', ex: { tr: 'Güneş sarı.', uk: 'Сонце жовте.' } },
    { tr: 'yeşil', uk: 'зелений', pron: 'йе-шіль', ex: { tr: 'Çimen yeşil.', uk: 'Трава зелена.' } },
    { tr: 'siyah', uk: 'чорний', pron: 'сі-ях', ex: { tr: 'Kedi siyah.', uk: 'Кіт чорний.' } },
    { tr: 'beyaz', uk: 'білий', pron: 'бе-яз', ex: { tr: 'Kar beyaz.', uk: 'Сніг білий.' } },
    { tr: 'turuncu', uk: 'помаранчевий', pron: 'ту-рун-джу', ex: { tr: 'Portakal turuncu.', uk: 'Апельсин помаранчевий.' } },
    { tr: 'mor', uk: 'фіолетовий', pron: 'мор', ex: { tr: 'Üzüm mor.', uk: 'Виноград фіолетовий.' } },
    { tr: 'pembe', uk: 'рожевий', pron: 'пем-бе', ex: { tr: 'Çiçek pembe.', uk: 'Квітка рожева.' } },
    { tr: 'kahverengi', uk: 'коричневий', pron: 'ках-ве-рен-ґі', ex: { tr: 'Ayakkabı kahverengi.', uk: 'Черевики коричневі.' } },
    { tr: 'gri', uk: 'сірий', pron: 'ґрі', ex: { tr: 'Bulut gri.', uk: 'Хмара сіра.' } },
    { tr: 'lacivert', uk: 'темно-синій', pron: 'ла-джі-верт', ex: { tr: 'Ceket lacivert.', uk: 'Піджак темно-синій.' } },
    { tr: 'altın', uk: 'золотий', pron: 'ал-тин', ex: { tr: 'Yüzük altın.', uk: 'Каблучка золота.' } },
    { tr: 'gümüş', uk: 'срібний', pron: 'ґю-мюш', ex: { tr: 'Kolye gümüş.', uk: 'Кольє срібне.' } },
    { tr: 'açık mavi', uk: 'світло-синій', pron: 'а-чик ма-ві', ex: { tr: 'Duvar açık mavi.', uk: 'Стіна світло-синя.' } },
    { tr: 'koyu yeşil', uk: 'темно-зелений', pron: 'ко-ю йе-шіль', ex: { tr: 'Yaprak koyu yeşil.', uk: 'Листок темно-зелений.' } },
    { tr: 'renk', uk: 'колір', pron: 'ренк', ex: { tr: 'En sevdiğin renk ne?', uk: 'Який твій улюблений колір?' } },
    { tr: 'renkli', uk: 'кольоровий', pron: 'ренк-лі', ex: { tr: 'Bu resim çok renkli.', uk: 'Ця картина дуже кольорова.' } },
  ],
  dialogues: [
    {
      titleUk: 'Улюблений колір',
      lines: [
        { who: 'A', tr: 'En sevdiğin renk ne?', uk: 'Який твій улюблений колір?' },
        { who: 'B', tr: 'Benim en sevdiğim renk mavi.', uk: 'Мій улюблений колір синій.' },
        { who: 'A', tr: 'Benimki kırmızı.', uk: 'А мій червоний.' },
      ],
    },
    {
      titleUk: 'У магазині одягу',
      lines: [
        { who: 'A', tr: 'Bu tişört başka renk var mı?', uk: 'Ця футболка є в іншому кольорі?' },
        { who: 'B', tr: 'Evet, siyah ve beyaz var.', uk: 'Так, є чорна і біла.' },
        { who: 'A', tr: 'Siyah olanı alıyorum.', uk: 'Я беру чорну.' },
      ],
    },
  ],
}

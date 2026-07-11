export default {
  id: 14,
  title: 'Shopping & prices',
  titleUk: 'Покупки і ціни',
  emoji: '🛍️',
  blurbUk: 'Слова про покупки і ціни турецькою.',
  grammar: {
    titleUk: 'Покупки і ціни',
    pointsUk: [
      'Ціну питаємо словами «kaç para?» або «ne kadar?» — обидва означають «скільки коштує?».',
      'Суму кажемо як число + «lira»: elli lira (п’ятдесят лір), iki yüz lira (двісті лір).',
      'Порівняння утворюємо словом «daha»: daha ucuz (дешевше), daha pahalı (дорожче).',
    ],
    examples: [
      { tr: 'Bu çanta kaç para?', uk: 'Скільки коштує ця сумка?' },
      { tr: 'Bu telefon daha pahalı.', uk: 'Цей телефон дорожчий.' },
      { tr: 'Bu ekmek elli lira.', uk: 'Цей хліб п’ятдесят лір.' },
    ],
  },
  cards: [
    { tr: 'para', uk: 'гроші', pron: 'па-ра', ex: { tr: 'Yanımda para yok.', uk: 'У мене немає з собою грошей.' } },
    { tr: 'fiyat', uk: 'ціна', pron: 'фі-ят', ex: { tr: 'Bu fiyat çok yüksek.', uk: 'Ця ціна дуже висока.' } },
    { tr: 'lira', uk: 'ліра', pron: 'лі-ра', ex: { tr: 'Bu elli lira.', uk: 'Це п’ятдесят лір.' } },
    { tr: 'kaç para', uk: 'скільки коштує', pron: 'кач па-ра', ex: { tr: 'Bu çanta kaç para?', uk: 'Скільки коштує ця сумка?' } },
    { tr: 'pahalı', uk: 'дорого', pron: 'па-ха-ли', ex: { tr: 'Bu telefon çok pahalı.', uk: 'Цей телефон дуже дорогий.' } },
    { tr: 'ucuz', uk: 'дешево', pron: 'у-джуз', ex: { tr: 'Bu ekmek çok ucuz.', uk: 'Цей хліб дуже дешевий.' } },
    { tr: 'indirim', uk: 'знижка', pron: 'ін-ді-рім', ex: { tr: 'Bugün indirim var mı?', uk: 'Сьогодні є знижка?' } },
    { tr: 'satın almak', uk: 'купувати', pron: 'са-тин ал-мак', ex: { tr: 'Yeni bir ceket satın almak istiyorum.', uk: 'Я хочу купити новий піджак.' } },
    { tr: 'mağaza', uk: 'магазин', pron: 'маа-за', ex: { tr: 'Mağaza saat onda açılıyor.', uk: 'Магазин відкривається о десятій.' } },
    { tr: 'market', uk: 'супермаркет', pron: 'мар-кет', ex: { tr: 'Markete alışverişe gittim.', uk: 'Я пішов у супермаркет за покупками.' } },
    { tr: 'kasa', uk: 'каса', pron: 'ка-са', ex: { tr: 'Kasa nerede?', uk: 'Де каса?' } },
    { tr: 'para üstü', uk: 'решта', pron: 'па-ра юс-тю', ex: { tr: 'Para üstünü unuttunuz.', uk: 'Ви забули решту.' } },
    { tr: 'ödemek', uk: 'платити', pron: 'ьо-де-мек', ex: { tr: 'Kartla ödemek istiyorum.', uk: 'Я хочу заплатити карткою.' } },
    { tr: 'kart', uk: 'картка', pron: 'карт', ex: { tr: 'Kart ile ödeyebilir miyim?', uk: 'Можу заплатити карткою?' } },
    { tr: 'nakit', uk: 'готівка', pron: 'на-кіт', ex: { tr: 'Nakit ödeyeceğim.', uk: 'Я заплачу готівкою.' } },
    { tr: 'hesap', uk: 'рахунок', pron: 'хе-сап', ex: { tr: 'Hesap ne kadar?', uk: 'Скільки рахунок?' } },
    { tr: 'alışveriş', uk: 'покупки', pron: 'а-лиш-ве-ріш', ex: { tr: 'Bugün alışveriş yaptım.', uk: 'Сьогодні я зробив покупки.' } },
    { tr: 'bedava', uk: 'безкоштовно', pron: 'бе-да-ва', ex: { tr: 'Bu poşet bedava mı?', uk: 'Цей пакет безкоштовний?' } },
  ],
  dialogues: [
    {
      titleUk: 'У магазині',
      lines: [
        { who: 'A', tr: 'Bu çanta kaç para?', uk: 'Скільки коштує ця сумка?' },
        { who: 'B', tr: 'İki yüz lira.', uk: 'Двісті лір.' },
        { who: 'A', tr: 'Çok pahalı, indirim var mı?', uk: 'Дуже дорого, є знижка?' },
        { who: 'B', tr: 'Evet, size yüz elli lira.', uk: 'Так, для вас сто п’ятдесят лір.' },
      ],
    },
    {
      titleUk: 'Оплата',
      lines: [
        { who: 'A', tr: 'Kartla ödeyebilir miyim?', uk: 'Можу заплатити карткою?' },
        { who: 'B', tr: 'Tabii, ya da nakit ödeyebilirsiniz.', uk: 'Звісно, або можете заплатити готівкою.' },
      ],
    },
  ],
}

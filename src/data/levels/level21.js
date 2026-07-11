export default {
  id: 21,
  title: 'Travel & transport',
  titleUk: 'Подорожі і транспорт',
  emoji: '✈️',
  blurbUk: 'Слова про подорожі та транспорт турецькою.',
  grammar: {
    titleUk: 'Куди, чим і «я хочу»',
    pointsUk: [
      'Напрямок «до» передає суфікс -a/-e (за гармонією): İstanbul’a = до Стамбула, Ankara’ya = до Анкари.',
      '«Чим/на чому» їхати — суфікс -la/-le (або ile): otobüsle = автобусом, trenle = потягом.',
      '«Я хочу зробити щось» = інфінітив + istiyorum: gitmek istiyorum = я хочу поїхати.',
    ],
    examples: [
      { tr: 'İstanbul’a otobüsle gitmek istiyorum.', uk: 'Я хочу поїхати до Стамбула автобусом.' },
      { tr: 'Ankara’ya gitmek istiyorum.', uk: 'Я хочу поїхати до Анкари.' },
    ],
  },
  cards: [
    { tr: 'otobüs', uk: 'автобус', pron: 'о-то-бюс', ex: { tr: 'Otobüs geç geldi.', uk: 'Автобус приїхав пізно.' } },
    { tr: 'tren', uk: 'потяг', pron: 'трен', ex: { tr: 'Tren saat sekizde kalkar.', uk: 'Потяг відправляється о восьмій.' } },
    { tr: 'uçak', uk: 'літак', pron: 'у-чак', ex: { tr: 'Uçak yarın kalkıyor.', uk: 'Літак вилітає завтра.' } },
    { tr: 'bilet', uk: 'квиток', pron: 'бі-лет', ex: { tr: 'İki bilet aldım.', uk: 'Я купив два квитки.' } },
    { tr: 'havaalanı', uk: 'аеропорт', pron: 'ха-ва-а-ла-ни', ex: { tr: 'Havaalanı çok uzak.', uk: 'Аеропорт дуже далеко.' } },
    { tr: 'otel', uk: 'готель', pron: 'о-тел', ex: { tr: 'Otel merkezde.', uk: 'Готель у центрі.' } },
    { tr: 'pasaport', uk: 'паспорт', pron: 'па-са-порт', ex: { tr: 'Pasaport nerede?', uk: 'Де паспорт?' } },
    { tr: 'valiz', uk: 'валіза', pron: 'ва-ліз', ex: { tr: 'Valiz çok ağır.', uk: 'Валіза дуже важка.' } },
    { tr: 'taksi', uk: 'таксі', pron: 'так-сі', ex: { tr: 'Bir taksi çağırdım.', uk: 'Я викликав таксі.' } },
    { tr: 'harita', uk: 'карта', pron: 'ха-рі-та', ex: { tr: 'Harita çantada.', uk: 'Карта в сумці.' } },
    { tr: 'yol', uk: 'дорога', pron: 'йол', ex: { tr: 'Bu yol uzun.', uk: 'Ця дорога довга.' } },
    { tr: 'durak', uk: 'зупинка', pron: 'ду-рак', ex: { tr: 'Durak şurada.', uk: 'Зупинка отам.' } },
    { tr: 'gar', uk: 'вокзал', pron: 'гар', ex: { tr: 'Gar şehir merkezinde.', uk: 'Вокзал у центрі міста.' } },
    { tr: 'vize', uk: 'віза', pron: 'ві-зе', ex: { tr: 'Vize almam gerek.', uk: 'Мені треба отримати візу.' } },
    { tr: 'seyahat', uk: 'подорож', pron: 'сей-а-хат', ex: { tr: 'Seyahat çok güzeldi.', uk: 'Подорож була чудова.' } },
    { tr: 'gitmek', uk: 'їхати', pron: 'гіт-мек', ex: { tr: 'Ankara’ya gitmek istiyorum.', uk: 'Я хочу поїхати до Анкари.' } },
    { tr: 'varmak', uk: 'прибувати', pron: 'вар-мак', ex: { tr: 'Akşam varmak istiyoruz.', uk: 'Ми хочемо прибути ввечері.' } },
    { tr: 'gemi', uk: 'корабель', pron: 'ге-мі', ex: { tr: 'Gemi limandan kalktı.', uk: 'Корабель відплив від порту.' } },
  ],
  dialogues: [
    {
      titleUk: 'У касі',
      lines: [
        { who: 'A', tr: 'İstanbul’a bir bilet lütfen.', uk: 'Один квиток до Стамбула, будь ласка.' },
        { who: 'B', tr: 'Tren mi otobüs mü?', uk: 'Потягом чи автобусом?' },
        { who: 'A', tr: 'Bilet ne kadar?', uk: 'Скільки коштує квиток?' },
        { who: 'B', tr: 'Yüz lira efendim.', uk: 'Сто лір, пане.' },
      ],
    },
    {
      titleUk: 'В аеропорту',
      lines: [
        { who: 'A', tr: 'Pasaport nerede acaba?', uk: 'Цікаво, де паспорт?' },
        { who: 'B', tr: 'Çantanda, uçak birazdan kalkar.', uk: 'У твоїй сумці, літак скоро вилітає.' },
      ],
    },
  ],
}

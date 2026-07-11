export default {
  id: 28,
  title: 'Technology & phone',
  titleUk: 'Технології і телефон',
  emoji: '📱',
  blurbUk: 'Слова про телефон і технології турецькою.',
  grammar: {
    titleUk: 'Дієслова для техніки, вміння та накази',
    pointsUk: [
      'Дієслова техніки закінчуються на -mak/-mek: aramak (дзвонити), açmak (вмикати), kapatmak (вимикати); «mesaj atmak» — написати повідомлення.',
      'Вміння виражають суфіксом -abil/-ebil: «Beni arayabilir misin?» — Можеш мені подзвонити?',
      'Наказ (форма «ти») — це чиста основа дієслова: aç! (увімкни), kapat! (вимкни).',
    ], // 2 to 4 short Ukrainian bullets
    examples: [
      { tr: 'Seni aramak istiyorum.', uk: 'Я хочу тобі подзвонити.' },
      { tr: 'Beni arayabilir misin?', uk: 'Можеш мені зателефонувати?' },
      { tr: 'Sesi biraz aç.', uk: 'Зроби звук трохи гучніше.' },
    ], // 1 to 3 examples using the level's vocabulary
  },
  cards: [
    { tr: 'telefon', uk: 'телефон', pron: 'те-ле-фон', ex: { tr: 'Telefonum bozuldu.', uk: 'Мій телефон зламався.' } },
    { tr: 'bilgisayar', uk: 'комп’ютер', pron: 'біл-гі-са-яр', ex: { tr: 'Bilgisayar çok yavaş.', uk: 'Комп’ютер дуже повільний.' } },
    { tr: 'internet', uk: 'інтернет', pron: 'ін-тер-нет', ex: { tr: 'İnternet yine kesildi.', uk: 'Інтернет знову зник.' } },
    { tr: 'şarj', uk: 'зарядка', pron: 'шарж', ex: { tr: 'Telefonun şarjı bitti.', uk: 'Телефон розрядився.' } },
    { tr: 'ekran', uk: 'екран', pron: 'ек-ран', ex: { tr: 'Ekran çok parlak.', uk: 'Екран дуже яскравий.' } },
    { tr: 'mesaj', uk: 'повідомлення', pron: 'ме-садж', ex: { tr: 'Sana mesaj attım.', uk: 'Я тобі написав повідомлення.' } },
    { tr: 'aramak', uk: 'дзвонити', pron: 'а-ра-мак', ex: { tr: 'Seni aramak istiyorum.', uk: 'Я хочу тобі подзвонити.' } },
    { tr: 'uygulama', uk: 'застосунок', pron: 'уй-гу-ла-ма', ex: { tr: 'Bu uygulama çok faydalı.', uk: 'Цей застосунок дуже корисний.' } },
    { tr: 'şifre', uk: 'пароль', pron: 'шіф-ре', ex: { tr: 'Şifremi unuttum.', uk: 'Я забув пароль.' } },
    { tr: 'kamera', uk: 'камера', pron: 'ка-ме-ра', ex: { tr: 'Kamera çok net çekiyor.', uk: 'Камера знімає дуже чітко.' } },
    { tr: 'fotoğraf', uk: 'фотографія', pron: 'фо-то-раф', ex: { tr: 'Güzel bir fotoğraf çektim.', uk: 'Я зробив гарне фото.' } },
    { tr: 'video', uk: 'відео', pron: 'ві-де-о', ex: { tr: 'Sana video gönderdim.', uk: 'Я надіслав тобі відео.' } },
    { tr: 'indirmek', uk: 'завантажувати', pron: 'ін-дір-мек', ex: { tr: 'Filmi indirmek istiyorum.', uk: 'Я хочу завантажити фільм.' } },
    { tr: 'bağlantı', uk: 'з’єднання', pron: 'ба-лан-тьи', ex: { tr: 'Bağlantı çok zayıf.', uk: 'З’єднання дуже слабке.' } },
    { tr: 'e-posta', uk: 'електронна пошта', pron: 'е-пос-та', ex: { tr: 'Sana e-posta yolladım.', uk: 'Я надіслав тобі листа.' } },
    { tr: 'klavye', uk: 'клавіатура', pron: 'клав-є', ex: { tr: 'Klavye çalışmıyor.', uk: 'Клавіатура не працює.' } },
    { tr: 'ses', uk: 'звук', pron: 'сес', ex: { tr: 'Sesi biraz aç.', uk: 'Зроби звук трохи гучніше.' } },
    { tr: 'açmak', uk: 'вмикати', pron: 'ач-мак', ex: { tr: 'Bilgisayarı açmak lazım.', uk: 'Треба увімкнути комп’ютер.' } },
    { tr: 'kapatmak', uk: 'вимикати', pron: 'ка-пат-мак', ex: { tr: 'Telefonu kapatmak istiyorum.', uk: 'Я хочу вимкнути телефон.' } },
  ],
  dialogues: [
    {
      titleUk: 'Телефонна розмова',
      lines: [
        { who: 'A', tr: 'Beni arayabilir misin?', uk: 'Можеш мені зателефонувати?' },
        { who: 'B', tr: 'Tabii, birazdan ararım.', uk: 'Звичайно, скоро подзвоню.' },
        { who: 'A', tr: 'Telefonumun şarjı az.', uk: 'У мене мало заряду в телефоні.' },
        { who: 'B', tr: 'O zaman sana mesaj atarım.', uk: 'Тоді я напишу тобі повідомлення.' },
      ],
    },
    {
      titleUk: 'Проблема з інтернетом',
      lines: [
        { who: 'A', tr: 'İnternet çok yavaş bugün.', uk: 'Інтернет сьогодні дуже повільний.' },
        { who: 'B', tr: 'Bağlantı bende de zayıf.', uk: 'У мене теж слабке з’єднання.' },
        { who: 'A', tr: 'Video bir türlü açılmıyor.', uk: 'Відео ніяк не відкривається.' },
        { who: 'B', tr: 'Modemi kapatıp açalım.', uk: 'Давай вимкнемо й увімкнемо роутер.' },
      ],
    },
  ],
}

export default {
  id: 5,
  title: 'Ordering food and drink at a café',
  titleUk: 'У кав’ярні',
  emoji: '☕',
  blurbUk: 'Навчися замовляти їжу та напої в турецькій кав’ярні.',
  grammar: {
    titleUk: 'Ввічливі замовлення',
    pointsUk: [
      'istiyorum означає «я хочу»: ставиться після назви страви — Çay istiyorum.',
      'Слово bir («один/якийсь») ставлять перед іменником: bir kahve — «одну каву».',
      'lütfen («будь ласка») наприкінці фрази робить прохання ввічливим.',
    ],
    examples: [
      { tr: 'Bir kahve istiyorum.', uk: 'Я хочу одну каву.' },
      { tr: 'Bir bardak su lütfen.', uk: 'Одну склянку води, будь ласка.' },
    ],
  },
  cards: [
    { tr: 'kahve', uk: 'кава', pron: 'ках-ве', ex: { tr: 'Bir kahve istiyorum.', uk: 'Я хочу одну каву.' } },
    { tr: 'çay', uk: 'чай', pron: 'чай', ex: { tr: 'Çay çok sıcak.', uk: 'Чай дуже гарячий.' } },
    { tr: 'su', uk: 'вода', pron: 'су', ex: { tr: 'Bir bardak su lütfen.', uk: 'Одну склянку води, будь ласка.' } },
    { tr: 'süt', uk: 'молоко', pron: 'сют', ex: { tr: 'Sütlü kahve istiyorum.', uk: 'Я хочу каву з молоком.' } },
    { tr: 'şeker', uk: 'цукор', pron: 'ше-кер', ex: { tr: 'Şekersiz olsun.', uk: 'Хай буде без цукру.' } },
    { tr: 'çorba', uk: 'суп', pron: 'чор-ба', ex: { tr: 'Çorba çok lezzetli.', uk: 'Суп дуже смачний.' } },
    { tr: 'ekmek', uk: 'хліб', pron: 'ек-мек', ex: { tr: 'Taze ekmek var mı?', uk: 'Є свіжий хліб?' } },
    { tr: 'peynir', uk: 'сир', pron: 'пей-нір', ex: { tr: 'Peynir ve zeytin lütfen.', uk: 'Сир і маслини, будь ласка.' } },
    { tr: 'pasta', uk: 'тістечко', pron: 'пас-та', ex: { tr: 'Bir dilim pasta istiyorum.', uk: 'Я хочу шматок тістечка.' } },
    { tr: 'menü', uk: 'меню', pron: 'ме-ню', ex: { tr: 'Menü nerede?', uk: 'Де меню?' } },
    { tr: 'hesap', uk: 'рахунок', pron: 'хе-сап', ex: { tr: 'Hesap lütfen.', uk: 'Рахунок, будь ласка.' } },
    { tr: 'garson', uk: 'офіціант', pron: 'ґар-сон', ex: { tr: 'Garson geliyor.', uk: 'Офіціант іде.' } },
    { tr: 'sıcak', uk: 'гарячий', pron: 'си-джак', ex: { tr: 'Sıcak çay istiyorum.', uk: 'Я хочу гарячий чай.' } },
    { tr: 'soğuk', uk: 'холодний', pron: 'со-ук', ex: { tr: 'Soğuk su var mı?', uk: 'Є холодна вода?' } },
    { tr: 'lütfen', uk: 'будь ласка', pron: 'лют-фен', ex: { tr: 'Bir kahve lütfen.', uk: 'Одну каву, будь ласка.' } },
    { tr: 'istiyorum', uk: 'я хочу', pron: 'іс-ті-йо-рум', ex: { tr: 'Çay istiyorum.', uk: 'Я хочу чаю.' } },
    { tr: 'kaşık', uk: 'ложка', pron: 'ка-шик', ex: { tr: 'Bir kaşık lütfen.', uk: 'Одну ложку, будь ласка.' } },
    { tr: 'bardak', uk: 'склянка', pron: 'бар-дак', ex: { tr: 'Bardak boş.', uk: 'Склянка порожня.' } },
  ],
  dialogues: [
    {
      titleUk: 'Замовлення в кав’ярні',
      lines: [
        { who: 'A', tr: 'Ne istiyorsunuz?', uk: 'Що ви бажаєте?' },
        { who: 'B', tr: 'Bir kahve ve su istiyorum.', uk: 'Я хочу одну каву й воду.' },
        { who: 'A', tr: 'Şeker ister misiniz?', uk: 'Ви бажаєте цукор?' },
        { who: 'B', tr: 'Hayır, şekersiz lütfen.', uk: 'Ні, без цукру, будь ласка.' },
      ],
    },
    {
      titleUk: 'Рахунок',
      lines: [
        { who: 'A', tr: 'Hesap lütfen.', uk: 'Рахунок, будь ласка.' },
        { who: 'B', tr: 'Tabii, hemen geliyor.', uk: 'Звичайно, зараз принесу.' },
      ],
    },
  ],
}

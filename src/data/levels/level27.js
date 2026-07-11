export default {
  id: 27,
  title: 'Describing people & character',
  titleUk: 'Опис людей',
  emoji: '🧑',
  blurbUk: 'Описуємо людей та характер турецькою (прикметники).',
  grammar: {
    titleUk: 'Прикметники: опис людей і характеру',
    pointsUk: [
      'Прикметник стоїть перед іменником: akıllı bir insan — розумна людина.',
      'Щоб сказати «він/вона дуже …», кажуть «O çok …»: O çok nazik — Він дуже ввічливий.',
      'Багато рис характеру утворюють суфіксом -lı (з чимось): sabır → sabırlı (терплячий); а -sız означає «без»: ses → sessiz (тихий).',
      'Для порівняння вживають «daha» (більш): daha akıllı — розумніший.',
    ], // 2 to 4 short Ukrainian bullets
    examples: [
      { tr: 'O çok akıllı.', uk: 'Він дуже розумний.' },
      { tr: 'O çok sabırlı.', uk: 'Він дуже терплячий.' },
      { tr: 'O çok sessiz.', uk: 'Він дуже тихий.' },
    ], // 1 to 3 examples using the level's vocabulary
  },
  cards: [
    { tr: 'uzun', uk: 'високий / довгий', pron: 'у-зун', ex: { tr: 'O çok uzun.', uk: 'Він дуже високий.' } },
    { tr: 'kısa', uk: 'низький / короткий', pron: 'ки-са', ex: { tr: 'O çok kısa.', uk: 'Він дуже низький.' } },
    { tr: 'güzel', uk: 'гарна / красива', pron: 'ґю-зель', ex: { tr: 'O çok güzel.', uk: 'Вона дуже гарна.' } },
    { tr: 'yakışıklı', uk: 'вродливий', pron: 'йа-ки-шик-ли', ex: { tr: 'O çok yakışıklı.', uk: 'Він дуже вродливий.' } },
    { tr: 'akıllı', uk: 'розумний', pron: 'а-кил-ли', ex: { tr: 'O çok akıllı.', uk: 'Він дуже розумний.' } },
    { tr: 'komik', uk: 'смішний / кумедний', pron: 'ко-мік', ex: { tr: 'O çok komik.', uk: 'Він дуже кумедний.' } },
    { tr: 'nazik', uk: 'ввічливий', pron: 'на-зік', ex: { tr: 'O çok nazik.', uk: 'Він дуже ввічливий.' } },
    { tr: 'çalışkan', uk: 'працьовитий', pron: 'ча-лиш-кан', ex: { tr: 'O çok çalışkan.', uk: 'Він дуже працьовитий.' } },
    { tr: 'tembel', uk: 'лінивий', pron: 'тем-бель', ex: { tr: 'O biraz tembel.', uk: 'Він трохи лінивий.' } },
    { tr: 'iyi', uk: 'добрий', pron: 'ій-і', ex: { tr: 'O çok iyi bir insan.', uk: 'Він дуже добра людина.' } },
    { tr: 'kötü', uk: 'поганий / злий', pron: 'кьо-тю', ex: { tr: 'O kötü bir insan değil.', uk: 'Він не погана людина.' } },
    { tr: 'sabırlı', uk: 'терплячий', pron: 'са-бир-ли', ex: { tr: 'O çok sabırlı.', uk: 'Він дуже терплячий.' } },
    { tr: 'cömert', uk: 'щедрий', pron: 'джьо-мерт', ex: { tr: 'O çok cömert.', uk: 'Він дуже щедрий.' } },
    { tr: 'dürüst', uk: 'чесний', pron: 'дю-рюст', ex: { tr: 'O çok dürüst.', uk: 'Він дуже чесний.' } },
    { tr: 'neşeli', uk: 'веселий', pron: 'не-ше-лі', ex: { tr: 'O çok neşeli.', uk: 'Він дуже веселий.' } },
    { tr: 'sessiz', uk: 'тихий', pron: 'сес-сіз', ex: { tr: 'O çok sessiz.', uk: 'Він дуже тихий.' } },
    { tr: 'genç', uk: 'молодий', pron: 'ґенч', ex: { tr: 'O hâlâ çok genç.', uk: 'Він ще дуже молодий.' } },
    { tr: 'yaşlı', uk: 'старий / літній', pron: 'йаш-ли', ex: { tr: 'O yaşlı bir adam.', uk: 'Він літній чоловік.' } },
    { tr: 'güçlü', uk: 'сильний', pron: 'ґюч-лю', ex: { tr: 'O çok güçlü.', uk: 'Він дуже сильний.' } },
    { tr: 'zayıf', uk: 'худий / слабкий', pron: 'за-йиф', ex: { tr: 'O biraz zayıf.', uk: 'Він трохи худий.' } },
  ],
  dialogues: [
    {
      titleUk: 'Який твій друг?',
      lines: [
        { who: 'A', tr: 'Arkadaşın nasıl biri?', uk: 'Яка твоя подруга?' },
        { who: 'B', tr: 'O çok akıllı ve nazik.', uk: 'Вона дуже розумна і ввічлива.' },
        { who: 'A', tr: 'Komik mi?', uk: 'Вона кумедна?' },
        { who: 'B', tr: 'Evet, çok komik.', uk: 'Так, дуже кумедна.' },
      ],
    },
    {
      titleUk: 'Опис учителя',
      lines: [
        { who: 'A', tr: 'Öğretmenin nasıl?', uk: 'Який твій учитель?' },
        { who: 'B', tr: 'O çok çalışkan ve sabırlı.', uk: 'Він дуже працьовитий і терплячий.' },
      ],
    },
  ],
}

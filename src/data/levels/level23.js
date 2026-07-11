export default {
  id: 23,
  title: 'At the restaurant',
  titleUk: 'У ресторані',
  emoji: '🍽️',
  blurbUk: 'Повніші діалоги в ресторані турецькою.',
  grammar: {
    titleUk: 'Ввічливе замовлення',
    pointsUk: [
      'Ввічливе прохання: «...alabilir miyim?» = чи можу я отримати...? Menüyü alabilir miyim? = можна меню?',
      '«...getirir misiniz?» = не могли б ви принести...? Рахунок просять так: Hesap lütfen = рахунок, будь ласка.',
      'Суфікс -siz/-sız означає «без»: şekersiz = без цукру, tuzsuz = без солі.',
    ],
    examples: [
      { tr: 'Bir çatal daha alabilir miyim?', uk: 'Можна ще одну виделку?' },
      { tr: 'Hesap lütfen.', uk: 'Рахунок, будь ласка.' },
      { tr: 'Bir kahve, şekersiz lütfen.', uk: 'Одну каву, без цукру, будь ласка.' },
    ],
  },
  cards: [
    { tr: 'menü', uk: 'меню', pron: 'ме-ню', ex: { tr: 'Menü lütfen.', uk: 'Меню, будь ласка.' } },
    { tr: 'garson', uk: 'офіціант', pron: 'гар-сон', ex: { tr: 'Garson hemen geldi.', uk: 'Офіціант одразу підійшов.' } },
    { tr: 'hesap', uk: 'рахунок', pron: 'хе-сап', ex: { tr: 'Hesap lütfen.', uk: 'Рахунок, будь ласка.' } },
    { tr: 'sipariş', uk: 'замовлення', pron: 'сі-па-ріш', ex: { tr: 'Sipariş vermek istiyorum.', uk: 'Я хочу зробити замовлення.' } },
    { tr: 'masa', uk: 'стіл', pron: 'ма-са', ex: { tr: 'İki kişilik masa var mı?', uk: 'Чи є стіл на двох?' } },
    { tr: 'çatal', uk: 'виделка', pron: 'ча-тал', ex: { tr: 'Bir çatal daha alabilir miyim?', uk: 'Можна ще одну виделку?' } },
    { tr: 'kaşık', uk: 'ложка', pron: 'ка-шик', ex: { tr: 'Kaşık masada yok.', uk: 'Ложки на столі немає.' } },
    { tr: 'bardak', uk: 'склянка', pron: 'бар-дак', ex: { tr: 'Bir bardak su lütfen.', uk: 'Склянку води, будь ласка.' } },
    { tr: 'tatlı', uk: 'десерт', pron: 'тат-ли', ex: { tr: 'Tatlı ister misiniz?', uk: 'Бажаєте десерт?' } },
    { tr: 'içecek', uk: 'напій', pron: 'і-че-джек', ex: { tr: 'İçecek ne alırsınız?', uk: 'Який напій замовите?' } },
    { tr: 'kahve', uk: 'кава', pron: 'ках-ве', ex: { tr: 'Bir kahve lütfen.', uk: 'Одну каву, будь ласка.' } },
    { tr: 'çay', uk: 'чай', pron: 'чай', ex: { tr: 'Yemekten sonra çay içerim.', uk: 'Після їжі я п’ю чай.' } },
    { tr: 'lezzetli', uk: 'смачний', pron: 'лез-зет-лі', ex: { tr: 'Yemek çok lezzetli.', uk: 'Їжа дуже смачна.' } },
    { tr: 'garson', uk: 'рахунок разом', pron: 'хе-сап-бе-ра-бер', ex: { tr: 'Hesabı ayrı alalım.', uk: 'Візьмімо рахунок окремо.' } },
    { tr: 'rezervasyon', uk: 'бронювання', pron: 'ре-зер-вас-йон', ex: { tr: 'Rezervasyon yaptım.', uk: 'Я зробив бронювання.' } },
    { tr: 'porsiyon', uk: 'порція', pron: 'пор-сі-йон', ex: { tr: 'Bir porsiyon köfte lütfen.', uk: 'Одну порцію котлет, будь ласка.' } },
    { tr: 'ısmarlamak', uk: 'замовляти', pron: 'ис-мар-ла-мак', ex: { tr: 'Çorba ısmarlamak istiyorum.', uk: 'Я хочу замовити юшку.' } },
  ],
  dialogues: [
    {
      titleUk: 'Замовлення страв',
      lines: [
        { who: 'A', tr: 'Hoş geldiniz, buyurun.', uk: 'Ласкаво просимо, прошу.' },
        { who: 'B', tr: 'Menüyü alabilir miyim?', uk: 'Можна меню?' },
        { who: 'A', tr: 'Tabii, ne yemek istersiniz?', uk: 'Звісно, що бажаєте замовити?' },
        { who: 'B', tr: 'Bir porsiyon köfte lütfen.', uk: 'Одну порцію котлет, будь ласка.' },
      ],
    },
    {
      titleUk: 'Напої та десерт',
      lines: [
        { who: 'A', tr: 'İçecek ne alırsınız?', uk: 'Який напій замовите?' },
        { who: 'B', tr: 'Bir bardak su ve çay.', uk: 'Склянку води і чай.' },
        { who: 'A', tr: 'Tatlı da ister misiniz?', uk: 'Бажаєте також десерт?' },
        { who: 'B', tr: 'Evet, bir baklava lütfen.', uk: 'Так, одну баклаву, будь ласка.' },
      ],
    },
    {
      titleUk: 'Рахунок',
      lines: [
        { who: 'A', tr: 'Yemek nasıldı?', uk: 'Як вам їжа?' },
        { who: 'B', tr: 'Çok lezzetliydi, teşekkürler.', uk: 'Було дуже смачно, дякую.' },
        { who: 'A', tr: 'Hesap lütfen alabilir miyiz?', uk: 'Можна нам рахунок, будь ласка?' },
      ],
    },
  ],
}

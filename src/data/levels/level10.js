export default {
  id: 10,
  title: 'Mini real-conversation scenarios',
  titleUk: 'Міні-розмови',
  emoji: '🎭',
  blurbUk: 'Міні-розмови, що поєднують основи турецької.',
  grammar: {
    titleUk: 'Поєднуємо речення в розмову',
    pointsUk: [
      'Сполучники з’єднують думки: ve (і), ama (але), çünkü (бо, тому що).',
      'Ввічливі прохання: lütfen (будь ласка) та форма ...alabilir miyim? (чи можу я...): Su alabilir miyim? (Можна води?).',
      'У розмові чергуй запитання й відповідь, щоб діалог звучав природно.',
    ],
    examples: [
      { tr: 'Çok pahalı ama güzel.', uk: 'Дуже дорого, але гарно.' },
      { tr: 'Su alabilir miyim, lütfen?', uk: 'Можна води, будь ласка?' },
      { tr: 'Almıyorum çünkü çok pahalı.', uk: 'Не беру, бо дуже дорого.' },
    ],
  },
  cards: [
    { tr: 'Bir masa lütfen', uk: 'Один столик, будь ласка', pron: 'бір ма-са лют-фен', ex: { tr: 'İki kişilik bir masa lütfen.', uk: 'Столик на двох, будь ласка.' } },
    { tr: 'Menüyü alabilir miyim?', uk: 'Можна меню?', pron: 'ме-ню-йю а-ла-бі-лір мі-йім', ex: { tr: 'Menüyü alabilir miyim, lütfen?', uk: 'Можна меню, будь ласка?' } },
    { tr: 'Hesap lütfen', uk: 'Рахунок, будь ласка', pron: 'хе-сап лют-фен', ex: { tr: 'Garson, hesap lütfen.', uk: 'Офіціанте, рахунок, будь ласка.' } },
    { tr: 'Nerede oturuyorsun?', uk: 'Де ти живеш?', pron: 'не-ре-де о-ту-ру-йор-сун', ex: { tr: 'Şimdi nerede oturuyorsun?', uk: 'Де ти зараз живеш?' } },
    { tr: 'İstanbul’da oturuyorum', uk: 'Я живу в Стамбулі', pron: 'іс-тан-бул-да о-ту-ру-йо-рум', ex: { tr: 'Ben İstanbul’da oturuyorum.', uk: 'Я живу в Стамбулі.' } },
    { tr: 'Ne iş yapıyorsun?', uk: 'Ким ти працюєш?', pron: 'не іш я-пи-йор-сун', ex: { tr: 'Merak ettim, ne iş yapıyorsun?', uk: 'Мені цікаво, ким ти працюєш?' } },
    { tr: 'Öğretmenim', uk: 'Я вчитель', pron: 'ьоо-рет-ме-нім', ex: { tr: 'Ben öğretmenim.', uk: 'Я вчитель.' } },
    { tr: 'Bu ne kadar?', uk: 'Скільки це коштує?', pron: 'бу не ка-дар', ex: { tr: 'Pardon, bu ne kadar?', uk: 'Пробачте, скільки це коштує?' } },
    { tr: 'Çok pahalı', uk: 'Дуже дорого', pron: 'чок па-ха-ли', ex: { tr: 'Bence bu çok pahalı.', uk: 'На мою думку, це дуже дорого.' } },
    { tr: 'İndirim var mı?', uk: 'Знижка є?', pron: 'ін-ді-рім вар ми', ex: { tr: 'Bunda indirim var mı?', uk: 'На це є знижка?' } },
    { tr: 'Saat kaç?', uk: 'Котра година?', pron: 'са-ат кач', ex: { tr: 'Afedersiniz, saat kaç?', uk: 'Вибачте, котра година?' } },
    { tr: 'Bir bilet lütfen', uk: 'Один квиток, будь ласка', pron: 'бір бі-лет лют-фен', ex: { tr: 'Ankara’ya bir bilet lütfen.', uk: 'Один квиток до Анкари, будь ласка.' } },
    { tr: 'Yardımcı olabilir misiniz?', uk: 'Можете допомогти?', pron: 'яр-дим-джи о-ла-бі-лір мі-сі-ніз', ex: { tr: 'Bana yardımcı olabilir misiniz?', uk: 'Ви можете мені допомогти?' } },
    { tr: 'Rezervasyonum var', uk: 'У мене є бронювання', pron: 'ре-зер-вас-йо-нум вар', ex: { tr: 'İki kişilik rezervasyonum var.', uk: 'У мене є бронювання на двох.' } },
    { tr: 'Su alabilir miyim?', uk: 'Можна води?', pron: 'су а-ла-бі-лір мі-йім', ex: { tr: 'Bir bardak su alabilir miyim?', uk: 'Можна склянку води?' } },
    { tr: 'Nasıl gidebilirim?', uk: 'Як я можу дістатися?', pron: 'на-сил гі-де-бі-лі-рім', ex: { tr: 'Havalimanına nasıl gidebilirim?', uk: 'Як я можу дістатися до аеропорту?' } },
    { tr: 'Kredi kartı geçerli mi?', uk: 'Кредитну картку приймаєте?', pron: 'кре-ді кар-ти ґе-чер-лі мі', ex: { tr: 'Burada kredi kartı geçerli mi?', uk: 'Тут приймають кредитну картку?' } },
    { tr: 'Çok lezzetli', uk: 'Дуже смачно', pron: 'чок лез-зет-лі', ex: { tr: 'Bu yemek çok lezzetli.', uk: 'Ця страва дуже смачна.' } },
  ],
  dialogues: [
    {
      titleUk: 'У ресторані',
      lines: [
        { who: 'A', tr: 'İyi akşamlar, rezervasyonum var.', uk: 'Добрий вечір, у мене є бронювання.' },
        { who: 'B', tr: 'Hoş geldiniz, buyurun. İşte masanız.', uk: 'Ласкаво просимо, прошу. Ось ваш столик.' },
        { who: 'A', tr: 'Menüyü alabilir miyim?', uk: 'Можна меню?' },
        { who: 'B', tr: 'Tabii, hemen getiriyorum.', uk: 'Звісно, зараз принесу.' },
      ],
    },
    {
      titleUk: 'У магазині',
      lines: [
        { who: 'A', tr: 'Merhaba, bu ne kadar?', uk: 'Привіт, скільки це коштує?' },
        { who: 'B', tr: 'İki yüz lira.', uk: 'Двісті лір.' },
        { who: 'A', tr: 'Çok pahalı. İndirim var mı?', uk: 'Дуже дорого. Знижка є?' },
        { who: 'B', tr: 'Sizin için yüz seksen lira.', uk: 'Для вас сто вісімдесят лір.' },
      ],
    },
    {
      titleUk: 'Знайомство',
      lines: [
        { who: 'A', tr: 'Nerede oturuyorsun?', uk: 'Де ти живеш?' },
        { who: 'B', tr: 'İstanbul’da oturuyorum. Sen?', uk: 'Я живу в Стамбулі. А ти?' },
        { who: 'A', tr: 'Ben Ankara’dayım. Ne iş yapıyorsun?', uk: 'Я в Анкарі. Ким ти працюєш?' },
        { who: 'B', tr: 'Öğretmenim.', uk: 'Я вчитель.' },
      ],
    },
  ],
}

export default {
  id: 8,
  title: 'Short daily-life dialogues',
  titleUk: 'Короткі діалоги',
  emoji: '🗨️',
  blurbUk: 'Короткі повсякденні діалоги турецькою.',
  grammar: {
    titleUk: 'Запитання і короткі відповіді',
    pointsUk: [
      'Запитання «так/ні» утворюється часткою mı/mi/mu/mü (за гармонією голосних), яка стоїть окремо: İyi misin? (Ти в порядку?).',
      'Коротка відповідь: Evet (так) або Hayır (ні).',
      'Питальні слова: ne (що), nerede (де), nereye (куди), kim (хто), ne zaman (коли): Nereye gidiyorsun? (Куди ти йдеш?).',
    ],
    examples: [
      { tr: 'Nereye gidiyorsun?', uk: 'Куди ти йдеш?' },
      { tr: 'Tekrar eder misin?', uk: 'Повториш ще раз?' },
      { tr: 'Ne zaman?', uk: 'Коли?' },
    ],
  },
  cards: [
    { tr: 'Nasılsın?', uk: 'Як ти?', pron: 'на-сил-син', ex: { tr: 'Merhaba, nasılsın?', uk: 'Привіт, як ти?' } },
    { tr: 'İyiyim', uk: 'У мене все добре', pron: 'і-йі-йім', ex: { tr: 'Teşekkürler, iyiyim.', uk: 'Дякую, у мене все добре.' } },
    { tr: 'Ne yapıyorsun?', uk: 'Що ти робиш?', pron: 'не я-пи-йор-сун', ex: { tr: 'Şimdi ne yapıyorsun?', uk: 'Що ти зараз робиш?' } },
    { tr: 'Nereye gidiyorsun?', uk: 'Куди ти йдеш?', pron: 'не-ре-йе гі-ді-йор-сун', ex: { tr: 'Bu sabah nereye gidiyorsun?', uk: 'Куди ти йдеш цього ранку?' } },
    { tr: 'Markete gidiyorum', uk: 'Я йду до магазину', pron: 'мар-ке-те гі-ді-йо-рум', ex: { tr: 'Şimdi markete gidiyorum.', uk: 'Зараз я йду до магазину.' } },
    { tr: 'Kaç para?', uk: 'Скільки коштує?', pron: 'кач па-ра', ex: { tr: 'Bu ekmek kaç para?', uk: 'Скільки коштує цей хліб?' } },
    { tr: 'Bir kahve lütfen', uk: 'Одну каву, будь ласка', pron: 'бір ках-ве лют-фен', ex: { tr: 'Bana bir kahve lütfen.', uk: 'Мені одну каву, будь ласка.' } },
    { tr: 'Teşekkür ederim', uk: 'Дякую', pron: 'те-шек-кюр е-де-рім', ex: { tr: 'Yardım için teşekkür ederim.', uk: 'Дякую за допомогу.' } },
    { tr: 'Rica ederim', uk: 'Прошу (будь ласка)', pron: 'рі-джа е-де-рім', ex: { tr: 'Rica ederim, sorun değil.', uk: 'Прошу, немає проблем.' } },
    { tr: 'Görüşürüz', uk: 'Побачимось', pron: 'ґьо-рю-шю-рюз', ex: { tr: 'Yarın görüşürüz.', uk: 'Побачимось завтра.' } },
    { tr: 'Afedersiniz', uk: 'Вибачте', pron: 'а-фе-дер-сі-ніз', ex: { tr: 'Afedersiniz, saat kaç?', uk: 'Вибачте, котра година?' } },
    { tr: 'Anlamadım', uk: 'Я не зрозумів', pron: 'ан-ла-ма-дим', ex: { tr: 'Pardon, anlamadım.', uk: 'Пробачте, я не зрозумів.' } },
    { tr: 'Tekrar eder misin?', uk: 'Повториш ще раз?', pron: 'тек-рар е-дер мі-сін', ex: { tr: 'Lütfen tekrar eder misin?', uk: 'Будь ласка, повториш ще раз?' } },
    { tr: 'Tamam', uk: 'Гаразд', pron: 'та-мам', ex: { tr: 'Tamam, anlaştık.', uk: 'Гаразд, домовились.' } },
    { tr: 'Ne zaman?', uk: 'Коли?', pron: 'не за-ман', ex: { tr: 'Toplantı ne zaman?', uk: 'Коли зустріч?' } },
    { tr: 'Buyurun', uk: 'Прошу (будь ласка, ось)', pron: 'бу-йу-рун', ex: { tr: 'Buyurun, oturun.', uk: 'Прошу, сідайте.' } },
    { tr: 'Hoşça kal', uk: 'До побачення (тому, хто лишається)', pron: 'хош-ча кал', ex: { tr: 'İyi geceler, hoşça kal.', uk: 'На добраніч, до побачення.' } },
    { tr: 'Yardım eder misin?', uk: 'Допоможеш?', pron: 'яр-дим е-дер мі-сін', ex: { tr: 'Bana yardım eder misin?', uk: 'Ти мені допоможеш?' } },
  ],
  dialogues: [
    {
      titleUk: 'Зустріч на вулиці',
      lines: [
        { who: 'A', tr: 'Merhaba, nasılsın?', uk: 'Привіт, як ти?' },
        { who: 'B', tr: 'İyiyim, teşekkürler. Sen nasılsın?', uk: 'У мене все добре, дякую. А ти як?' },
        { who: 'A', tr: 'Ben de iyiyim. Nereye gidiyorsun?', uk: 'Я теж добре. Куди ти йдеш?' },
        { who: 'B', tr: 'Markete gidiyorum.', uk: 'Я йду до магазину.' },
      ],
    },
    {
      titleUk: 'У кав’ярні',
      lines: [
        { who: 'A', tr: 'Buyurun, ne istersiniz?', uk: 'Прошу, що бажаєте?' },
        { who: 'B', tr: 'Bir kahve lütfen. Kaç para?', uk: 'Одну каву, будь ласка. Скільки коштує?' },
        { who: 'A', tr: 'Otuz lira.', uk: 'Тридцять лір.' },
        { who: 'B', tr: 'Tamam, teşekkür ederim.', uk: 'Гаразд, дякую.' },
      ],
    },
    {
      titleUk: 'Запитати дорогу',
      lines: [
        { who: 'A', tr: 'Afedersiniz, metro nerede?', uk: 'Вибачте, де метро?' },
        { who: 'B', tr: 'Düz git, sonra sağa dön.', uk: 'Йди прямо, потім поверни направо.' },
        { who: 'A', tr: 'Anlamadım, tekrar eder misin?', uk: 'Я не зрозумів, повториш ще раз?' },
        { who: 'B', tr: 'Tabii, düz git ve sağa dön.', uk: 'Звісно, йди прямо і поверни направо.' },
      ],
    },
  ],
}

export default {
  id: 6,
  title: 'Common daily phrases',
  titleUk: 'Щоденні фрази',
  emoji: '💬',
  blurbUk: 'Корисні фрази на кожен день для звичайних розмов.',
  grammar: {
    titleUk: 'Сталі щоденні фрази',
    pointsUk: [
      'Багато фраз — це готові вислови: rica ederim означає «будь ласка» у відповідь на подяку.',
      'Питання утворюють часткою mı/mi/mu/mü, яка стоїть окремо й підлаштовується за гармонією голосних.',
      'affedersiniz («вибачте») привертає увагу, а özür dilerim («перепрошую») — це вибачення.',
    ],
    examples: [
      { tr: 'Rica ederim.', uk: 'Будь ласка (у відповідь).' },
      { tr: 'Yardım eder misin?', uk: 'Ти допоможеш?' },
    ],
  },
  cards: [
    { tr: 'teşekkür ederim', uk: 'дякую', pron: 'те-шек-кюр е-де-рім', ex: { tr: 'Yardım için teşekkür ederim.', uk: 'Дякую за допомогу.' } },
    { tr: 'rica ederim', uk: 'будь ласка (у відповідь)', pron: 'рі-джа е-де-рім', ex: { tr: 'Rica ederim, sorun değil.', uk: 'Будь ласка, немає проблем.' } },
    { tr: 'lütfen', uk: 'будь ласка', pron: 'лют-фен', ex: { tr: 'Yavaş konuş lütfen.', uk: 'Говори повільно, будь ласка.' } },
    { tr: 'evet', uk: 'так', pron: 'е-вет', ex: { tr: 'Evet, doğru.', uk: 'Так, правильно.' } },
    { tr: 'hayır', uk: 'ні', pron: 'ха-йир', ex: { tr: 'Hayır, teşekkürler.', uk: 'Ні, дякую.' } },
    { tr: 'affedersiniz', uk: 'вибачте', pron: 'аф-фе-дер-сі-ніз', ex: { tr: 'Affedersiniz, geç kaldım.', uk: 'Вибачте, я запізнився.' } },
    { tr: 'özür dilerim', uk: 'перепрошую', pron: 'о-зюр ді-ле-рім', ex: { tr: 'Özür dilerim, hatalıyım.', uk: 'Перепрошую, я помилився.' } },
    { tr: 'tamam', uk: 'гаразд', pron: 'та-мам', ex: { tr: 'Tamam, anladım.', uk: 'Гаразд, я зрозумів.' } },
    { tr: 'anladım', uk: 'я зрозумів', pron: 'ан-ла-дим', ex: { tr: 'Şimdi anladım.', uk: 'Тепер я зрозумів.' } },
    { tr: 'anlamadım', uk: 'я не зрозумів', pron: 'ан-ла-ма-дим', ex: { tr: 'Pardon, anlamadım.', uk: 'Даруйте, я не зрозумів.' } },
    { tr: 'bilmiyorum', uk: 'я не знаю', pron: 'біль-мі-йо-рум', ex: { tr: 'Üzgünüm, bilmiyorum.', uk: 'Пробач, я не знаю.' } },
    { tr: 'yardım', uk: 'допомога', pron: 'яр-дим', ex: { tr: 'Yardım eder misin?', uk: 'Ти допоможеш?' } },
    { tr: 'nasılsın', uk: 'як ти', pron: 'на-сил-син', ex: { tr: 'Merhaba, nasılsın?', uk: 'Привіт, як ти?' } },
    { tr: 'iyiyim', uk: 'мені добре', pron: 'і-йі-йім', ex: { tr: 'İyiyim, teşekkürler.', uk: 'Мені добре, дякую.' } },
    { tr: 'görüşürüz', uk: 'до зустрічі', pron: 'ґо-рю-шю-рюз', ex: { tr: 'Yarın görüşürüz.', uk: 'До зустрічі завтра.' } },
    { tr: 'hoşça kal', uk: 'бувай', pron: 'хош-ча кал', ex: { tr: 'Hoşça kal, kendine iyi bak.', uk: 'Бувай, бережи себе.' } },
    { tr: 'buyurun', uk: 'прошу', pron: 'бу-йу-рун', ex: { tr: 'Buyurun, oturun.', uk: 'Прошу, сідайте.' } },
    { tr: 'bir dakika', uk: 'одну хвилину', pron: 'бір да-кі-ка', ex: { tr: 'Bir dakika lütfen.', uk: 'Одну хвилину, будь ласка.' } },
  ],
  dialogues: [
    {
      titleUk: 'Ввічлива розмова',
      lines: [
        { who: 'A', tr: 'Merhaba, nasılsın?', uk: 'Привіт, як ти?' },
        { who: 'B', tr: 'İyiyim, teşekkür ederim.', uk: 'Мені добре, дякую.' },
        { who: 'A', tr: 'Tamam, yarın görüşürüz.', uk: 'Гаразд, до зустрічі завтра.' },
        { who: 'B', tr: 'Hoşça kal!', uk: 'Бувай!' },
      ],
    },
    {
      titleUk: 'Вибачення',
      lines: [
        { who: 'A', tr: 'Affedersiniz, anlamadım.', uk: 'Вибачте, я не зрозумів.' },
        { who: 'B', tr: 'Rica ederim, tekrar söylüyorum.', uk: 'Будь ласка, я повторю.' },
      ],
    },
  ],
}

export default {
  id: 30,
  title: 'Everyday conversation mastery',
  titleUk: 'Майстерність розмови',
  emoji: '🗣️',
  blurbUk: 'Змішані довші діалоги для впевненої розмови турецькою.',
  grammar: {
    titleUk: 'Підсумок: впевнена жива розмова',
    pointsUk: [
      'У живій розмові вільно змішуйте часи: минулий (geldim), теперішній (anlıyorum) і майбутнє (görüşürüz) — усе разом, як тобі зручно.',
      'З’єднуй думки словами-зв’язками: ama (але), o zaman (тоді), belki (можливо), için (для того щоб).',
      'Стеж за ввічливістю: «ister misin?» звучить м’якше за наказ, а «umarım» і «tabii» роблять мову теплішою. Головне — не боятися говорити!',
    ], // 2 to 4 short Ukrainian bullets
    examples: [
      { tr: 'İyiyim ama biraz yorgunum.', uk: 'Добре, але трохи втомлений.' },
      { tr: 'Belki yarın görüşürüz.', uk: 'Можливо, побачимося завтра.' },
      { tr: 'Umarım her şey yolunda.', uk: 'Сподіваюся, все гаразд.' },
    ], // 1 to 3 examples using the level's vocabulary
  },
  cards: [
    { tr: 'nasılsın', uk: 'як справи', pron: 'на-сил-син', ex: { tr: 'Bugün nasılsın?', uk: 'Як ти сьогодні?' } },
    { tr: 'plan', uk: 'план', pron: 'план', ex: { tr: 'Akşam için planın var mı?', uk: 'Маєш плани на вечір?' } },
    { tr: 'buluşmak', uk: 'зустрічатися', pron: 'бу-луш-мак', ex: { tr: 'Yarın buluşmak ister misin?', uk: 'Хочеш завтра зустрітися?' } },
    { tr: 'birlikte', uk: 'разом', pron: 'бір-лік-те', ex: { tr: 'Birlikte yemek yiyelim.', uk: 'Давай поїмо разом.' } },
    { tr: 'yorgun', uk: 'втомлений', pron: 'йор-гун', ex: { tr: 'Bugün çok yorgunum.', uk: 'Я сьогодні дуже втомлений.' } },
    { tr: 'hava', uk: 'погода', pron: 'ха-ва', ex: { tr: 'Hava bugün çok güzel.', uk: 'Сьогодні дуже гарна погода.' } },
    { tr: 'zaman', uk: 'час', pron: 'за-ман', ex: { tr: 'Yeterince zaman yok.', uk: 'Часу недостатньо.' } },
    { tr: 'işim', uk: 'моя робота', pron: 'і-шім', ex: { tr: 'İşim çok yoğun bugün.', uk: 'Сьогодні в мене багато роботи.' } },
    { tr: 'düşünmek', uk: 'думати', pron: 'дю-шюн-мек', ex: { tr: 'Bunu biraz düşünmek istiyorum.', uk: 'Я хочу трохи це обдумати.' } },
    { tr: 'belki', uk: 'можливо', pron: 'бель-кі', ex: { tr: 'Belki yarın görüşürüz.', uk: 'Можливо, побачимося завтра.' } },
    { tr: 'birazdan', uk: 'скоро', pron: 'бі-раз-дан', ex: { tr: 'Birazdan hazır olurum.', uk: 'Я скоро буду готовий.' } },
    { tr: 'haklısın', uk: 'ти маєш рацію', pron: 'хак-ли-син', ex: { tr: 'Evet, haklısın galiba.', uk: 'Так, ти, мабуть, маєш рацію.' } },
    { tr: 'merak', uk: 'цікавість', pron: 'ме-рак', ex: { tr: 'Seni merak ettim.', uk: 'Я хвилювався за тебе.' } },
    { tr: 'sohbet', uk: 'бесіда', pron: 'сох-бет', ex: { tr: 'Seninle sohbet etmek güzel.', uk: 'Приємно з тобою поговорити.' } },
    { tr: 'anlamak', uk: 'розуміти', pron: 'ан-ла-мак', ex: { tr: 'Seni çok iyi anlıyorum.', uk: 'Я тебе дуже добре розумію.' } },
    { tr: 'görüşürüz', uk: 'побачимося', pron: 'гьо-рю-шю-рюз', ex: { tr: 'Yarın görüşürüz, iyi geceler.', uk: 'Побачимося завтра, на добраніч.' } },
    { tr: 'birşey', uk: 'щось', pron: 'бір-шей', ex: { tr: 'Sana birşey söylemek istiyorum.', uk: 'Я хочу тобі дещо сказати.' } },
    { tr: 'umarım', uk: 'сподіваюся', pron: 'у-ма-рим', ex: { tr: 'Umarım her şey yolunda.', uk: 'Сподіваюся, все гаразд.' } },
  ],
  dialogues: [
    {
      titleUk: 'Плани на вечір',
      lines: [
        { who: 'A', tr: 'Selam! Bugün nasılsın?', uk: 'Привіт! Як ти сьогодні?' },
        { who: 'B', tr: 'İyiyim ama biraz yorgunum.', uk: 'Добре, але трохи втомлений.' },
        { who: 'A', tr: 'Akşam birlikte yemek yiyelim mi?', uk: 'Може, повечеряємо разом увечері?' },
        { who: 'B', tr: 'Harika olur, birazdan buluşalım.', uk: 'Чудово, зустріньмося скоро.' },
      ],
    },
    {
      titleUk: 'Розмова про почуття',
      lines: [
        { who: 'A', tr: 'Sana birşey söylemek istiyorum.', uk: 'Я хочу тобі дещо сказати.' },
        { who: 'B', tr: 'Tabii, seni dinliyorum.', uk: 'Звичайно, я тебе слухаю.' },
        { who: 'A', tr: 'Seninle sohbet etmek beni mutlu ediyor.', uk: 'Розмова з тобою робить мене щасливим.' },
        { who: 'B', tr: 'Ben de seni çok iyi anlıyorum.', uk: 'Я теж дуже добре тебе розумію.' },
      ],
    },
    {
      titleUk: 'До зустрічі',
      lines: [
        { who: 'A', tr: 'Hava çok güzel, dışarı çıkalım mı?', uk: 'Погода чудова, вийдемо надвір?' },
        { who: 'B', tr: 'Belki yarın, bugün işim çok yoğun.', uk: 'Можливо, завтра, сьогодні багато роботи.' },
        { who: 'A', tr: 'Anlıyorum, o zaman yarın görüşürüz.', uk: 'Розумію, тоді побачимося завтра.' },
        { who: 'B', tr: 'Umarım her şey yolunda, iyi geceler.', uk: 'Сподіваюся, все гаразд, на добраніч.' },
      ],
    },
  ],
}

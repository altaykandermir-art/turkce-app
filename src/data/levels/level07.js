export default {
  id: 7,
  title: 'Simple sentence construction',
  titleUk: 'Прості речення',
  emoji: '🧩',
  blurbUk: 'Будуй прості речення: підмет, додаток, дієслово (дієслово в кінці).',
  grammar: {
    titleUk: 'Порядок слів і дієслово в кінці',
    pointsUk: [
      'У турецькій порядок слів: підмет – додаток – дієслово. Дієслово завжди в кінці: Ben çay içiyorum (Я чай п’ю).',
      'Теперішній тривалий час утворюється суфіксом -yor: gidiyorum = я йду, istiyorum = я хочу.',
      'Особисте закінчення показує, хто діє: -um/-yorum (я), -sun/-yorsun (ти): içiyorum (я п’ю), içiyorsun (ти п’єш).',
      '«Є» позначається словом var, «немає» — yok: Bir kardeşim var (У мене є брат), Param yok (У мене немає грошей).',
    ],
    examples: [
      { tr: 'Ben elma yiyorum.', uk: 'Я їм яблуко.' },
      { tr: 'Biz eve gidiyoruz.', uk: 'Ми йдемо додому.' },
      { tr: 'Bir kardeşim var.', uk: 'У мене є брат.' },
    ],
  },
  cards: [
    { tr: 'ben', uk: 'я', pron: 'бен', ex: { tr: 'Ben çay içiyorum.', uk: 'Я п’ю чай.' } },
    { tr: 'sen', uk: 'ти', pron: 'сен', ex: { tr: 'Sen kitap okuyorsun.', uk: 'Ти читаєш книжку.' } },
    { tr: 'o', uk: 'він або вона', pron: 'о', ex: { tr: 'O su içiyor.', uk: 'Він п’є воду.' } },
    { tr: 'biz', uk: 'ми', pron: 'біз', ex: { tr: 'Biz ekmek yiyoruz.', uk: 'Ми їмо хліб.' } },
    { tr: 'seviyorum', uk: 'я люблю', pron: 'се-ві-йо-рум', ex: { tr: 'Ben kahve seviyorum.', uk: 'Я люблю каву.' } },
    { tr: 'istiyorum', uk: 'я хочу', pron: 'іс-ті-йо-рум', ex: { tr: 'Ben su istiyorum.', uk: 'Я хочу води.' } },
    { tr: 'gidiyorum', uk: 'я йду', pron: 'ґі-ді-йо-рум', ex: { tr: 'Ben eve gidiyorum.', uk: 'Я йду додому.' } },
    { tr: 'yiyorum', uk: 'я їм', pron: 'йі-йо-рум', ex: { tr: 'Ben elma yiyorum.', uk: 'Я їм яблуко.' } },
    { tr: 'içiyorum', uk: 'я п’ю', pron: 'і-чі-йо-рум', ex: { tr: 'Ben çay içiyorum.', uk: 'Я п’ю чай.' } },
    { tr: 'okuyorum', uk: 'я читаю', pron: 'о-ку-йо-рум', ex: { tr: 'Ben kitap okuyorum.', uk: 'Я читаю книжку.' } },
    { tr: 'var', uk: 'є (наявність)', pron: 'вар', ex: { tr: 'Bir kardeşim var.', uk: 'У мене є брат.' } },
    { tr: 'yok', uk: 'немає', pron: 'йок', ex: { tr: 'Param yok.', uk: 'У мене немає грошей.' } },
    { tr: 'kitap', uk: 'книжка', pron: 'кі-тап', ex: { tr: 'O kitap okuyor.', uk: 'Він читає книжку.' } },
    { tr: 'elma', uk: 'яблуко', pron: 'ел-ма', ex: { tr: 'Sen elma yiyorsun.', uk: 'Ти їси яблуко.' } },
    { tr: 'ev', uk: 'дім', pron: 'ев', ex: { tr: 'Biz eve gidiyoruz.', uk: 'Ми йдемо додому.' } },
    { tr: 'yemek', uk: 'їжа', pron: 'йе-мек', ex: { tr: 'Ben yemek yiyorum.', uk: 'Я їм їжу.' } },
    { tr: 've', uk: 'і', pron: 'ве', ex: { tr: 'Ben çay ve kahve seviyorum.', uk: 'Я люблю чай і каву.' } },
    { tr: 'çok', uk: 'дуже', pron: 'чок', ex: { tr: 'Ben seni çok seviyorum.', uk: 'Я тебе дуже люблю.' } },
  ],
  dialogues: [
    {
      titleUk: 'Що ти робиш?',
      lines: [
        { who: 'A', tr: 'Sen ne yiyorsun?', uk: 'Що ти їси?' },
        { who: 'B', tr: 'Ben elma yiyorum.', uk: 'Я їм яблуко.' },
        { who: 'A', tr: 'Ben de su içiyorum.', uk: 'А я п’ю воду.' },
      ],
    },
    {
      titleUk: 'Плани',
      lines: [
        { who: 'A', tr: 'Sen nereye gidiyorsun?', uk: 'Куди ти йдеш?' },
        { who: 'B', tr: 'Ben eve gidiyorum.', uk: 'Я йду додому.' },
      ],
    },
  ],
}

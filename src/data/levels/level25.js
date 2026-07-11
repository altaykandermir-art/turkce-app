export default {
  id: 25,
  title: 'Past tense storytelling',
  titleUk: 'Розповідь про минуле',
  emoji: '📖',
  blurbUk: 'Розповідаємо про минуле турецькою (минулий час -di).',
  grammar: {
    titleUk: 'Минулий час: суфікс -dı/-di/-du/-dü',
    pointsUk: [
      'Минулий час утворюють суфіксом -dı/-di/-du/-dü, який обирають за гармонією голосних: gel → geldi, gör → gördü.',
      'Після глухих приголосних (ç, f, h, k, p, s, ş, t) суфікс стає глухим -tı/-ti/-tu/-tü: git → gitti, iç → içti.',
      'Далі додають особисте закінчення: -m (я), -n (ти), нічого (він/вона), -k (ми): gittim, gittin, gitti, gittik.',
      'Слово «dün» (учора) підказує, що дія вже минула.',
    ], // 2 to 4 short Ukrainian bullets
    examples: [
      { tr: 'Dün okula gittim.', uk: 'Учора я пішов до школи.' },
      { tr: 'Onu parkta gördüm.', uk: 'Я побачив його в парку.' },
      { tr: 'Ahmet dün geldi.', uk: 'Ахмет прийшов учора.' },
    ], // 1 to 3 examples using the level's vocabulary
  },
  cards: [
    { tr: 'gittim', uk: 'я пішов', pron: 'ґіт-тім', ex: { tr: 'Dün okula gittim.', uk: 'Учора я пішов до школи.' } },
    { tr: 'yedim', uk: 'я з’їв', pron: 'йе-дім', ex: { tr: 'Sabah kahvaltı yedim.', uk: 'Уранці я поснідав.' } },
    { tr: 'gördüm', uk: 'я побачив', pron: 'ґьор-дюм', ex: { tr: 'Onu parkta gördüm.', uk: 'Я побачив його в парку.' } },
    { tr: 'yaptın', uk: 'ти зробив', pron: 'йап-тин', ex: { tr: 'Ödevini yaptın mı?', uk: 'Ти зробив своє завдання?' } },
    { tr: 'geldi', uk: 'він прийшов', pron: 'ґель-ді', ex: { tr: 'Ahmet dün geldi.', uk: 'Ахмет прийшов учора.' } },
    { tr: 'içtim', uk: 'я випив', pron: 'іч-тім', ex: { tr: 'Bir çay içtim.', uk: 'Я випив чашку чаю.' } },
    { tr: 'aldım', uk: 'я купив / узяв', pron: 'ал-дим', ex: { tr: 'Yeni bir kitap aldım.', uk: 'Я купив нову книжку.' } },
    { tr: 'yazdım', uk: 'я написав', pron: 'йаз-дим', ex: { tr: 'Sana bir mektup yazdım.', uk: 'Я написав тобі листа.' } },
    { tr: 'okudum', uk: 'я прочитав', pron: 'о-ку-дум', ex: { tr: 'O kitabı okudum.', uk: 'Я прочитав ту книжку.' } },
    { tr: 'geldik', uk: 'ми прийшли', pron: 'ґель-дік', ex: { tr: 'Eve geç geldik.', uk: 'Ми прийшли додому пізно.' } },
    { tr: 'gördük', uk: 'ми побачили', pron: 'ґьор-дюк', ex: { tr: 'Denizi ilk kez gördük.', uk: 'Ми вперше побачили море.' } },
    { tr: 'gitti', uk: 'він пішов', pron: 'ґіт-ті', ex: { tr: 'O işe erken gitti.', uk: 'Він рано пішов на роботу.' } },
    { tr: 'başladı', uk: 'почалося', pron: 'баш-ла-ди', ex: { tr: 'Film saat sekizde başladı.', uk: 'Фільм почався о восьмій.' } },
    { tr: 'bitti', uk: 'закінчилося', pron: 'біт-ті', ex: { tr: 'Ders şimdi bitti.', uk: 'Урок щойно закінчився.' } },
    { tr: 'konuştuk', uk: 'ми поговорили', pron: 'ко-нуш-тук', ex: { tr: 'Uzun uzun konuştuk.', uk: 'Ми довго розмовляли.' } },
    { tr: 'uyudum', uk: 'я спав', pron: 'у-йу-дум', ex: { tr: 'Dün gece erken uyudum.', uk: 'Учора ввечері я рано заснув.' } },
    { tr: 'dün', uk: 'учора', pron: 'дюн', ex: { tr: 'Dün hava çok güzeldi.', uk: 'Учора була дуже гарна погода.' } },
    { tr: 'geçen', uk: 'минулий', pron: 'ґе-чен', ex: { tr: 'Geçen hafta tatildeydim.', uk: 'Минулого тижня я був у відпустці.' } },
    { tr: 'sonra', uk: 'потім', pron: 'сон-ра', ex: { tr: 'Sonra eve döndüm.', uk: 'Потім я повернувся додому.' } },
    { tr: 'oldu', uk: 'сталося', pron: 'ол-ду', ex: { tr: 'Ne oldu sana?', uk: 'Що з тобою сталося?' } },
  ],
  dialogues: [
    {
      titleUk: 'Як минув день',
      lines: [
        { who: 'A', tr: 'Dün ne yaptın?', uk: 'Що ти робив учора?' },
        { who: 'B', tr: 'Arkadaşımla sinemaya gittim.', uk: 'Я ходив з другом у кіно.' },
        { who: 'A', tr: 'Filmi gördün mü?', uk: 'Ти подивився фільм?' },
        { who: 'B', tr: 'Evet, çok güzeldi.', uk: 'Так, він був чудовий.' },
      ],
    },
    {
      titleUk: 'Ранок',
      lines: [
        { who: 'A', tr: 'Kahvaltı yaptın mı?', uk: 'Ти поснідав?' },
        { who: 'B', tr: 'Evet, bir çay içtim.', uk: 'Так, я випив чаю.' },
      ],
    },
  ],
}

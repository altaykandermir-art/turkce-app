export default {
  id: 26,
  title: 'Future plans & dreams',
  titleUk: 'Мрії і плани',
  emoji: '🌟',
  blurbUk: 'Говоримо про мрії та плани на майбутнє турецькою.',
  grammar: {
    titleUk: 'Бажання, мрії та майбутній час',
    pointsUk: [
      'Бажання виражають так: «-mak/-mek istiyorum» — хочу (щось робити): doktor olmak istiyorum — хочу стати лікарем.',
      'Майбутній час утворюють суфіксом -acak/-ecek + особисте закінчення: öğreneceğim — я вивчу, evleneceğim — я одружуся.',
      'Слово «umarım» означає «сподіваюся», а «hayalim» — «моя мрія».',
    ], // 2 to 4 short Ukrainian bullets
    examples: [
      { tr: 'Doktor olmak istiyorum.', uk: 'Я хочу стати лікарем.' },
      { tr: 'Yeni bir dil öğreneceğim.', uk: 'Я вивчу нову мову.' },
      { tr: 'Bu benim büyük hayalim.', uk: 'Це моя велика мрія.' },
    ], // 1 to 3 examples using the level's vocabulary
  },
  cards: [
    { tr: 'istiyorum', uk: 'я хочу', pron: 'іс-ті-йо-рум', ex: { tr: 'Doktor olmak istiyorum.', uk: 'Я хочу стати лікарем.' } },
    { tr: 'hayal ediyorum', uk: 'я мрію', pron: 'ха-йал е-ді-йо-рум', ex: { tr: 'Bir ev hayal ediyorum.', uk: 'Я мрію про будинок.' } },
    { tr: 'umuyorum', uk: 'я сподіваюся', pron: 'у-му-йо-рум', ex: { tr: 'Kazanmayı umuyorum.', uk: 'Я сподіваюся виграти.' } },
    { tr: 'hayal', uk: 'мрія', pron: 'ха-йал', ex: { tr: 'Bu benim büyük hayalim.', uk: 'Це моя велика мрія.' } },
    { tr: 'gelecek', uk: 'майбутнє', pron: 'ґе-ле-джек', ex: { tr: 'Gelecek çok parlak.', uk: 'Майбутнє дуже світле.' } },
    { tr: 'olmak istiyorum', uk: 'я хочу стати', pron: 'ол-мак іс-ті-йо-рум', ex: { tr: 'Öğretmen olmak istiyorum.', uk: 'Я хочу стати вчителем.' } },
    { tr: 'seyahat edeceğim', uk: 'я подорожуватиму', pron: 'се-йа-хат е-де-дже-ім', ex: { tr: 'Dünyayı seyahat edeceğim.', uk: 'Я подорожуватиму світом.' } },
    { tr: 'öğreneceğim', uk: 'я вивчу', pron: 'ой-ре-не-дже-ім', ex: { tr: 'Yeni bir dil öğreneceğim.', uk: 'Я вивчу нову мову.' } },
    { tr: 'kuracağım', uk: 'я створю / засную', pron: 'ку-ра-джа-им', ex: { tr: 'Kendi şirketimi kuracağım.', uk: 'Я створю власну компанію.' } },
    { tr: 'başaracağım', uk: 'я досягну успіху', pron: 'ба-ша-ра-джа-им', ex: { tr: 'Ben mutlaka başaracağım.', uk: 'Я неодмінно досягну успіху.' } },
    { tr: 'evleneceğim', uk: 'я одружуся', pron: 'ев-ле-не-дже-ім', ex: { tr: 'Bir gün evleneceğim.', uk: 'Одного дня я одружуся.' } },
    { tr: 'taşınacağız', uk: 'ми переїдемо', pron: 'та-ши-на-джа-из', ex: { tr: 'Yeni bir eve taşınacağız.', uk: 'Ми переїдемо в нову оселю.' } },
    { tr: 'çalışmak istiyorum', uk: 'я хочу працювати', pron: 'ча-лиш-мак іс-ті-йо-рум', ex: { tr: 'Yurt dışında çalışmak istiyorum.', uk: 'Я хочу працювати за кордоном.' } },
    { tr: 'hedef', uk: 'ціль', pron: 'хе-деф', ex: { tr: 'Benim bir hedefim var.', uk: 'У мене є ціль.' } },
    { tr: 'başarı', uk: 'успіх', pron: 'ба-ша-ри', ex: { tr: 'Başarı çok önemli.', uk: 'Успіх дуже важливий.' } },
    { tr: 'umut', uk: 'надія', pron: 'у-мут', ex: { tr: 'Her zaman umut var.', uk: 'Надія є завжди.' } },
    { tr: 'düşünüyorum', uk: 'я думаю / збираюся', pron: 'дю-шю-ню-йо-рум', ex: { tr: 'Üniversiteye gitmeyi düşünüyorum.', uk: 'Я думаю вступити до університету.' } },
    { tr: 'planlıyorum', uk: 'я планую', pron: 'план-ли-йо-рум', ex: { tr: 'Bir gezi planlıyorum.', uk: 'Я планую подорож.' } },
    { tr: 'alacağım', uk: 'я куплю', pron: 'а-ла-джа-им', ex: { tr: 'Kendime bir araba alacağım.', uk: 'Я куплю собі машину.' } },
    { tr: 'mutlu olacağım', uk: 'я буду щасливий', pron: 'мут-лу о-ла-джа-им', ex: { tr: 'Bir gün mutlu olacağım.', uk: 'Одного дня я буду щасливим.' } },
  ],
  dialogues: [
    {
      titleUk: 'Мрії про майбутнє',
      lines: [
        { who: 'A', tr: 'Gelecekte ne olmak istiyorsun?', uk: 'Ким ти хочеш стати в майбутньому?' },
        { who: 'B', tr: 'Doktor olmak istiyorum.', uk: 'Я хочу стати лікарем.' },
        { who: 'A', tr: 'Güzel bir hayal!', uk: 'Гарна мрія!' },
        { who: 'B', tr: 'Evet, mutlaka başaracağım.', uk: 'Так, я неодмінно досягну успіху.' },
      ],
    },
    {
      titleUk: 'Плани',
      lines: [
        { who: 'A', tr: 'Yazın ne yapacaksın?', uk: 'Що ти робитимеш улітку?' },
        { who: 'B', tr: 'Bir gezi planlıyorum.', uk: 'Я планую подорож.' },
      ],
    },
  ],
}

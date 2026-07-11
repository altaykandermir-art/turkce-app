export default {
  id: 12,
  title: 'Clothing',
  titleUk: 'Одяг',
  emoji: '👗',
  blurbUk: 'Слова про одяг турецькою.',
  grammar: {
    titleUk: 'Множина і слово «вдягати»',
    pointsUk: [
      'Множина утворюється суфіксом -lar/-ler за гармонією голосних: gömlek → gömlekler (сорочки), çorap → çoraplar (шкарпетки).',
      'giymek означає «вдягати»: Ceket giymek istiyorum (Хочу вдягнути піджак).',
      'Вказівні слова: bu (цей/це), şu (той поблизу), o (той далі): Bu gömlek çok güzel (Ця сорочка дуже гарна).',
    ],
    examples: [
      { tr: 'Bu gömlek çok güzel.', uk: 'Ця сорочка дуже гарна.' },
      { tr: 'Beyaz tişört giydim.', uk: 'Я вдягнув білу футболку.' },
      { tr: 'Yeni pantolonlar aldım.', uk: 'Я купив нові штани.' },
    ],
  },
  cards: [
    { tr: 'gömlek', uk: 'сорочка', pron: 'ґьом-лек', ex: { tr: 'Bu gömlek çok güzel.', uk: 'Ця сорочка дуже гарна.' } },
    { tr: 'pantolon', uk: 'штани', pron: 'пан-то-лон', ex: { tr: 'Yeni pantolon aldım.', uk: 'Я купив нові штани.' } },
    { tr: 'elbise', uk: 'сукня', pron: 'ел-бі-се', ex: { tr: 'Bu elbise kırmızı.', uk: 'Ця сукня червона.' } },
    { tr: 'etek', uk: 'спідниця', pron: 'е-тек', ex: { tr: 'Mavi etek çok şık.', uk: 'Синя спідниця дуже стильна.' } },
    { tr: 'ceket', uk: 'піджак', pron: 'дже-кет', ex: { tr: 'Ceket biraz büyük.', uk: 'Піджак трохи великий.' } },
    { tr: 'mont', uk: 'куртка', pron: 'монт', ex: { tr: 'Kışın mont giyiyorum.', uk: 'Взимку я ношу куртку.' } },
    { tr: 'kazak', uk: 'светр', pron: 'ка-зак', ex: { tr: 'Bu kazak çok sıcak.', uk: 'Цей светр дуже теплий.' } },
    { tr: 'tişört', uk: 'футболка', pron: 'ті-шьорт', ex: { tr: 'Beyaz tişört giydim.', uk: 'Я вдягнув білу футболку.' } },
    { tr: 'ayakkabı', uk: 'взуття', pron: 'а-як-ка-би', ex: { tr: 'Ayakkabı çok rahat.', uk: 'Взуття дуже зручне.' } },
    { tr: 'çorap', uk: 'шкарпетки', pron: 'чо-рап', ex: { tr: 'Kalın çorap giy.', uk: 'Вдягни товсті шкарпетки.' } },
    { tr: 'şapka', uk: 'шапка', pron: 'шап-ка', ex: { tr: 'Yeni şapka aldım.', uk: 'Я купив нову шапку.' } },
    { tr: 'eldiven', uk: 'рукавиці', pron: 'ел-ді-вен', ex: { tr: 'Kışın eldiven takarım.', uk: 'Взимку я ношу рукавиці.' } },
    { tr: 'atkı', uk: 'шарф', pron: 'ат-ки', ex: { tr: 'Yünlü atkı çok sıcak.', uk: 'Вовняний шарф дуже теплий.' } },
    { tr: 'kemer', uk: 'ремінь', pron: 'ке-мер', ex: { tr: 'Deri kemer taktım.', uk: 'Я вдягнув шкіряний ремінь.' } },
    { tr: 'çanta', uk: 'сумка', pron: 'чан-та', ex: { tr: 'Çanta masanın üstünde.', uk: 'Сумка на столі.' } },
    { tr: 'gözlük', uk: 'окуляри', pron: 'ґьоз-люк', ex: { tr: 'Gözlük olmadan göremem.', uk: 'Без окулярів я не бачу.' } },
    { tr: 'giymek', uk: 'вдягати', pron: 'ґій-мек', ex: { tr: 'Sabah ceket giymek istiyorum.', uk: 'Вранці я хочу вдягнути піджак.' } },
    { tr: 'renk', uk: 'колір', pron: 'ренк', ex: { tr: 'Bu renk çok güzel.', uk: 'Цей колір дуже гарний.' } },
  ],
  dialogues: [
    {
      titleUk: 'У магазині одягу',
      lines: [
        { who: 'A', tr: 'Bu gömlek başka renk var mı?', uk: 'Ця сорочка є в іншому кольорі?' },
        { who: 'B', tr: 'Evet, mavi ve beyaz var.', uk: 'Так, є синя і біла.' },
        { who: 'A', tr: 'Mavi gömlek deneyebilir miyim?', uk: 'Можу приміряти синю сорочку?' },
        { who: 'B', tr: 'Tabii, buyurun.', uk: 'Звісно, будь ласка.' },
      ],
    },
    {
      titleUk: 'Вибір куртки',
      lines: [
        { who: 'A', tr: 'Bu mont bana biraz büyük.', uk: 'Ця куртка мені трохи велика.' },
        { who: 'B', tr: 'Küçük beden getireyim.', uk: 'Принесу менший розмір.' },
      ],
    },
  ],
}

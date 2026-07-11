export default {
  id: 4,
  title: 'Family words',
  titleUk: 'Слова про сім’ю',
  emoji: '👨‍👩‍👧',
  blurbUk: 'Навчися говорити про свою родину турецькою.',
  grammar: {
    titleUk: 'Присвійні закінчення (-m, -n)',
    pointsUk: [
      'Присвійність позначають закінченням, а не окремим словом: -m = «мій», -n = «твій».',
      'anne → annem («моя мама»), baba → baban («твій тато»).',
      'Голосна в закінченні підлаштовується за гармонією голосних (annem, kızım).',
    ],
    examples: [
      { tr: 'Annem yemek yapıyor.', uk: 'Моя мама готує їжу.' },
      { tr: 'Baban nerede?', uk: 'Де твій тато?' },
    ],
  },
  cards: [
    { tr: 'aile', uk: 'сім’я', pron: 'а-і-ле', ex: { tr: 'Ailem çok büyük.', uk: 'Моя сім’я дуже велика.' } },
    { tr: 'anne', uk: 'мама', pron: 'ан-не', ex: { tr: 'Annem yemek yapıyor.', uk: 'Моя мама готує їжу.' } },
    { tr: 'baba', uk: 'тато', pron: 'ба-ба', ex: { tr: 'Babam evde.', uk: 'Мій тато вдома.' } },
    { tr: 'kardeş', uk: 'брат або сестра', pron: 'кар-деш', ex: { tr: 'Bir kardeşim var.', uk: 'У мене є один брат.' } },
    { tr: 'abi', uk: 'старший брат', pron: 'а-бі', ex: { tr: 'Abim üniversitede.', uk: 'Мій старший брат в університеті.' } },
    { tr: 'abla', uk: 'старша сестра', pron: 'аб-ла', ex: { tr: 'Ablam çok güzel.', uk: 'Моя старша сестра дуже гарна.' } },
    { tr: 'oğul', uk: 'син', pron: 'о-ул', ex: { tr: 'Oğlum okula gidiyor.', uk: 'Мій син ходить до школи.' } },
    { tr: 'kız', uk: 'дочка', pron: 'киз', ex: { tr: 'Kızım çok akıllı.', uk: 'Моя дочка дуже розумна.' } },
    { tr: 'çocuk', uk: 'дитина', pron: 'чо-джук', ex: { tr: 'Çocuk bahçede oynuyor.', uk: 'Дитина грає в саду.' } },
    { tr: 'dede', uk: 'дідусь', pron: 'де-де', ex: { tr: 'Dedem çok yaşlı.', uk: 'Мій дідусь дуже старий.' } },
    { tr: 'nine', uk: 'бабуся', pron: 'ні-не', ex: { tr: 'Ninem hikaye anlatıyor.', uk: 'Моя бабуся розповідає казку.' } },
    { tr: 'eş', uk: 'дружина або чоловік', pron: 'еш', ex: { tr: 'Eşim doktor.', uk: 'Мій чоловік лікар.' } },
    { tr: 'koca', uk: 'чоловік (у шлюбі)', pron: 'ко-джа', ex: { tr: 'Kocam çalışıyor.', uk: 'Мій чоловік працює.' } },
    { tr: 'karı', uk: 'дружина', pron: 'ка-ри', ex: { tr: 'Karısı öğretmen.', uk: 'Його дружина вчителька.' } },
    { tr: 'teyze', uk: 'тітка (по мамі)', pron: 'тей-зе', ex: { tr: 'Teyzem İzmirde yaşıyor.', uk: 'Моя тітка живе в Ізмірі.' } },
    { tr: 'amca', uk: 'дядько (по татові)', pron: 'ам-джа', ex: { tr: 'Amcam çiftçi.', uk: 'Мій дядько фермер.' } },
    { tr: 'torun', uk: 'онук або онука', pron: 'то-рун', ex: { tr: 'Torunum bir yaşında.', uk: 'Моєму онуку один рік.' } },
    { tr: 'akraba', uk: 'родич', pron: 'ак-ра-ба', ex: { tr: 'Akrabalarım köyde.', uk: 'Мої родичі в селі.' } },
  ],
  dialogues: [
    {
      titleUk: 'Про сім’ю',
      lines: [
        { who: 'A', tr: 'Kaç kardeşin var?', uk: 'Скільки в тебе братів і сестер?' },
        { who: 'B', tr: 'Bir abim ve bir ablam var.', uk: 'У мене є старший брат і старша сестра.' },
        { who: 'A', tr: 'Annen ve baban nerede?', uk: 'Де твої мама й тато?' },
        { who: 'B', tr: 'Annem ve babam evde.', uk: 'Мої мама й тато вдома.' },
      ],
    },
    {
      titleUk: 'Знайомство з родиною',
      lines: [
        { who: 'A', tr: 'Bu senin ailen mi?', uk: 'Це твоя сім’я?' },
        { who: 'B', tr: 'Evet, bu dedem ve ninem.', uk: 'Так, це мій дідусь і моя бабуся.' },
      ],
    },
  ],
}

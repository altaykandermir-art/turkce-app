// ─────────────────────────────────────────────────────────────────────────
//  rewards.js — warm, sincere compliments shown on level completion.
//  Personalize freely: edit any string, add your own inside jokes, prizes,
//  pet names. One random message is picked per completed level, so each
//  celebration feels like a little surprise. 💕
// ─────────────────────────────────────────────────────────────────────────

// Compliments about effort & intelligence
export const effortCompliments = [
  { tr: 'Ne kadar zekisin, öğrenme hızına inanamıyorum!', uk: 'Яка ж ти розумна, я не вірю, як швидко ти вчишся!' },
  { tr: 'Bu kadar çalışkan olman beni çok gururlandırıyor.', uk: 'Те, що ти така старанна, дуже мене тішить.' },
  { tr: 'Her seviyede daha da iyi oluyorsun, harikasın!', uk: 'З кожним рівнем ти стаєш усе кращою, ти неймовірна!' },
  { tr: 'Vazgeçmiyorsun ve bu seni çok özel yapıyor.', uk: 'Ти не здаєшся, і це робить тебе дуже особливою.' },
  { tr: 'Aklın da yüreğin kadar güzel.', uk: 'Твій розум такий же прекрасний, як і твоє серце.' },
  { tr: 'Türkçen her gün biraz daha muhteşem oluyor!', uk: 'Твоя турецька щодня стає трохи чудовішою!' },
]

// Sweet, personal compliments
export const sweetCompliments = [
  { tr: 'Seninle her şey daha güzel, canım.', uk: 'З тобою все стає гарнішим, кохана.' },
  { tr: 'Gülüşünü düşününce içim ısınıyor.', uk: 'Коли я думаю про твою усмішку, мені стає тепло на душі.' },
  { tr: 'Sen benim en tatlı sürprizimsin.', uk: 'Ти мій найсолодший сюрприз.' },
  { tr: 'Bu dili benim için öğrenmen kalbimi eritiyor.', uk: 'Те, що ти вчиш цю мову заради мене, розтоплює моє серце.' },
  { tr: 'Sen yanımda oldukça hiçbir şeyden korkmuyorum.', uk: 'Поки ти поруч, я нічого не боюся.' },
  { tr: 'Dünyanın en tatlı öğrencisi sensin. 💗', uk: 'Ти найсолодша учениця у світі. 💗' },
]

// Occasional fun "prize" reveals — placeholders, edit these to real surprises!
export const prizeReveals = [
  { tr: '🎁 Sürpriz: Bu akşam sana favori yemeğini pişiriyorum.', uk: '🎁 Сюрприз: сьогодні ввечері я приготую твою улюблену страву.' },
  { tr: '🎁 Sürpriz: Bir sonraki randevumuzu ben planlıyorum!', uk: '🎁 Сюрприз: наступне побачення я планую сам!' },
  { tr: '🎁 Sürpriz: Sana küçük bir hediye aldım, sabırsızlanıyorum!', uk: '🎁 Сюрприз: я купив тобі маленький подарунок, не можу дочекатися!' },
  { tr: '🎁 Sürpriz: Bu hafta sonu sadece ikimize ait.', uk: '🎁 Сюрприз: ці вихідні лише для нас двох.' },
  { tr: '🎁 Sürpriz: Sana en sevdiğin çiçekleri getireceğim.', uk: '🎁 Сюрприз: я принесу тобі твої улюблені квіти.' },
]

/**
 * Pick one celebratory message. Prizes appear ~1 in 4 times so they feel
 * like a rare treat; the rest of the time it's a heartfelt compliment.
 */
export function pickReward() {
  const showPrize = Math.random() < 0.25
  if (showPrize) {
    return { ...random(prizeReveals), kind: 'prize' }
  }
  const pool = Math.random() < 0.5 ? effortCompliments : sweetCompliments
  return { ...random(pool), kind: 'compliment' }
}

function random(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}

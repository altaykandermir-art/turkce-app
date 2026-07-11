// ─────────────────────────────────────────────────────────────────────────
//  speak.js — Turkish text-to-speech using the browser's built-in Web Speech
//  API (free, no network, works offline once voices load). Lets the learner
//  HEAR every Turkish word and sentence — essential for pronunciation.
// ─────────────────────────────────────────────────────────────────────────

const supported = typeof window !== 'undefined' && 'speechSynthesis' in window

let cachedTurkishVoice = null

function pickTurkishVoice() {
  if (!supported) return null
  const voices = window.speechSynthesis.getVoices()
  if (!voices.length) return null
  // Prefer an explicit Turkish voice; fall back to any tr* locale.
  cachedTurkishVoice =
    voices.find((v) => v.lang?.toLowerCase() === 'tr-tr') ||
    voices.find((v) => v.lang?.toLowerCase().startsWith('tr')) ||
    cachedTurkishVoice
  return cachedTurkishVoice
}

// Voices load asynchronously in most browsers.
if (supported) {
  pickTurkishVoice()
  window.speechSynthesis.onvoiceschanged = pickTurkishVoice
}

const MUTE_KEY = 'tia_muted'

export function isMuted() {
  try {
    return localStorage.getItem(MUTE_KEY) === '1'
  } catch {
    return false
  }
}

export function setMuted(v) {
  try {
    localStorage.setItem(MUTE_KEY, v ? '1' : '0')
  } catch {
    /* ignore */
  }
}

export function speechAvailable() {
  return supported
}

/**
 * Speak a Turkish string. Cancels anything currently playing so rapid taps
 * don't queue up. Silently no-ops if unsupported or muted.
 */
export function speak(text, { rate = 0.9 } = {}) {
  if (!supported || !text || isMuted()) return
  try {
    window.speechSynthesis.cancel()
    const u = new SpeechSynthesisUtterance(text)
    const voice = cachedTurkishVoice || pickTurkishVoice()
    if (voice) u.voice = voice
    u.lang = 'tr-TR'
    u.rate = rate
    u.pitch = 1
    window.speechSynthesis.speak(u)
  } catch {
    /* ignore playback errors */
  }
}

export function stopSpeaking() {
  if (supported) window.speechSynthesis.cancel()
}

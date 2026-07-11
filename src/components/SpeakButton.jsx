import { motion } from 'framer-motion'
import { speak, speechAvailable } from '../lib/speak.js'

// Tap to hear a Turkish word/sentence. Renders nothing if TTS is unavailable.
export default function SpeakButton({ text, size = 'md', className = '' }) {
  if (!speechAvailable()) return null
  const dims = size === 'sm' ? 'h-8 w-8 text-base' : 'h-11 w-11 text-xl'
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.85 }}
      onClick={(e) => {
        e.stopPropagation()
        speak(text)
      }}
      aria-label="Прослухати вимову"
      className={`flex ${dims} shrink-0 items-center justify-center rounded-full bg-turquoise/15 text-turqdeep shadow-card ${className}`}
    >
      🔊
    </motion.button>
  )
}

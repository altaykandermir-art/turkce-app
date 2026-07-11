import { motion } from 'framer-motion'

export default function ProgressBar({ value, total, label }) {
  const pct = total > 0 ? Math.round((value / total) * 100) : 0
  return (
    <div className="w-full">
      {label && (
        <div className="mb-1 flex justify-between text-xs font-semibold text-ink/60">
          <span>{label}</span>
          <span>
            {value}/{total}
          </span>
        </div>
      )}
      <div className="h-3 w-full overflow-hidden rounded-full bg-white/70 shadow-inner">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-rose to-rosedeep"
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ type: 'spring', stiffness: 120, damping: 20 }}
        />
      </div>
    </div>
  )
}

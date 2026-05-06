import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, Loader2, Cpu } from 'lucide-react'
import useStore from '../../store/useStore.js'

const STEP_LABELS = {
  analyzing: 'Analyzing prompt',
  generating: 'Generating UI',
  creating: 'Creating files',
  done: 'Build complete',
}

export default function AIStatusPanel() {
  const { aiStatus, aiMessage, aiProgress } = useStore()
  const isDone = aiStatus === 'done'
  const isActive = aiStatus !== 'idle' && aiStatus !== 'done'

  return (
    <AnimatePresence>
      {aiStatus !== 'idle' && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.97 }}
          className="flex items-center gap-3 px-4 py-3 rounded-xl bg-surface-2 border border-border"
        >
          <div className={`flex-shrink-0 ${isDone ? 'text-emerald-400' : 'text-accent'}`}>
            {isDone ? (
              <CheckCircle2 size={16} />
            ) : (
              <Cpu size={16} className="animate-pulse" />
            )}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-medium text-white/80 truncate">
                {aiMessage || STEP_LABELS[aiStatus] || aiStatus}
              </span>
              <span className="text-xs text-white/30 ml-2 flex-shrink-0">
                {aiProgress}%
              </span>
            </div>
            <div className="h-1 bg-white/8 rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-accent to-purple-500"
                initial={{ width: 0 }}
                animate={{ width: `${aiProgress}%` }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              />
            </div>
          </div>

          {isActive && (
            <Loader2 size={13} className="text-white/30 animate-spin flex-shrink-0" />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

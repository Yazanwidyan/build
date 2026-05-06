import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useState } from 'react'
import { DID_YOU_KNOW_TIPS } from '../../lib/didYouKnow.js'
import useStore from '../../store/useStore.js'

const CATEGORY_COLORS = {
  CSS: 'text-blue-400 bg-blue-400/10 border-blue-400/20',
  'Web Dev': 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
  React: 'text-cyan-400 bg-cyan-400/10 border-cyan-400/20',
  Code: 'text-amber-400 bg-amber-400/10 border-amber-400/20',
}

export default function DidYouKnowModal() {
  const { showDidYouKnow, toggleDidYouKnow } = useStore()
  const [index, setIndex] = useState(0)

  const tip = DID_YOU_KNOW_TIPS[index]
  const total = DID_YOU_KNOW_TIPS.length

  const prev = () => setIndex((i) => (i - 1 + total) % total)
  const next = () => setIndex((i) => (i + 1) % total)

  const catCls = CATEGORY_COLORS[tip.category] || 'text-accent bg-accent/10 border-accent/20'

  return (
    <AnimatePresence>
      {showDidYouKnow && (
        <>
          {/* Backdrop */}
          <motion.div
            key="dyk-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleDidYouKnow}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            key="dyk-modal"
            initial={{ opacity: 0, scale: 0.93, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.93, y: 16 }}
            transition={{ type: 'spring', damping: 22, stiffness: 220 }}
            className="fixed inset-0 flex items-center justify-center z-50 p-4 pointer-events-none"
          >
            <div
              className="bg-surface-1 border border-border rounded-2xl shadow-2xl w-full max-w-lg pointer-events-auto overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between px-5 pt-5 pb-4 border-b border-border">
                <div className="flex items-center gap-2.5">
                  <span className="text-2xl">{tip.emoji}</span>
                  <div>
                    <p className="text-xs font-semibold text-fg/50 uppercase tracking-wider">
                      Did You Know?
                    </p>
                    <p className="text-sm font-bold text-fg/90 leading-tight mt-0.5">
                      {tip.title}
                    </p>
                  </div>
                </div>
                <button
                  onClick={toggleDidYouKnow}
                  className="p-1.5 rounded-lg text-fg/50 hover:text-fg/80 hover:bg-fg/8 transition-all"
                >
                  <X size={15} />
                </button>
              </div>

              {/* Body */}
              <div className="px-5 py-4 space-y-4">
                {/* Category badge */}
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${catCls}`}>
                  {tip.category}
                </span>

                {/* Explanation */}
                <p className="text-sm text-fg/75 leading-relaxed">
                  {tip.content}
                </p>

                {/* Code block */}
                <div className="rounded-xl bg-surface-0 border border-border overflow-hidden">
                  <div className="flex items-center gap-1.5 px-3 py-2 border-b border-border/60 bg-surface-2/50">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-400/60" />
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-400/60" />
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/60" />
                    <span className="ml-2 text-[10px] text-fg/30 font-mono">example</span>
                  </div>
                  <pre className="px-4 py-3 text-[12px] text-fg/70 font-mono leading-relaxed overflow-x-auto whitespace-pre-wrap">
                    {tip.code}
                  </pre>
                </div>
              </div>

              {/* Footer navigation */}
              <div className="flex items-center justify-between px-5 pb-5 pt-1">
                <button
                  onClick={prev}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium text-fg/60 hover:text-fg/80 hover:bg-fg/8 transition-all"
                >
                  <ChevronLeft size={14} />
                  Previous
                </button>

                <span className="text-xs text-fg/35 font-mono">
                  {index + 1} / {total}
                </span>

                <button
                  onClick={next}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium text-fg/60 hover:text-fg/80 hover:bg-fg/8 transition-all"
                >
                  Next
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

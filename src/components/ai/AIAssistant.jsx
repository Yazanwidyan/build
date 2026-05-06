import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Bot, X, Sparkles } from 'lucide-react'
import { useRouterState } from '@tanstack/react-router'
import { useAppStore } from '../../store/appStore'
import { useProjectStore } from '../../store/projectStore'

const AI_IDLE_MESSAGES = [
  "Need help? Just ask!",
  "I'm here if you need me.",
  "Click to ask anything.",
  "Try saying 'make it blue'!",
]

const AI_WATCH_MESSAGES = {
  preview:   "Nice project! Want to change something?",
  editor:    "I can explain any part of the code.",
  dashboard: "Ready to build something new?",
  learning:  "Take it step by step — you've got this!",
  challenge: "Complete a challenge to earn XP!",
}

// Derive a short view key from the URL path
function pathToView(pathname) {
  const seg = pathname.replace(/^\//, '') || 'home'
  return seg
}

const HIDDEN_VIEWS = new Set(['onboarding', 'generating', 'home', 'chat'])

export default function AIAssistant() {
  const { aiState, showAIPopup, aiPopupMessage, aiPopupButtons, hideAI, setAIState, showAI } = useAppStore()
  const { currentProject } = useProjectStore()
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const view = pathToView(pathname)

  const [isOpen, setIsOpen] = useState(false)
  const [idleMessage, setIdleMessage] = useState(AI_IDLE_MESSAGES[0])
  const [showBubble, setShowBubble] = useState(false)

  if (HIDDEN_VIEWS.has(view)) return null

  // Cycle idle messages
  useEffect(() => {
    const interval = setInterval(() => {
      setIdleMessage(AI_IDLE_MESSAGES[Math.floor(Math.random() * AI_IDLE_MESSAGES.length)])
    }, 8000)
    return () => clearInterval(interval)
  }, [])

  // Show bubble hint after entering a view
  useEffect(() => {
    if (!HIDDEN_VIEWS.has(view)) {
      const timer = setTimeout(() => {
        if (!showAIPopup && !isOpen) {
          setShowBubble(true)
          setTimeout(() => setShowBubble(false), 4000)
        }
      }, 3000)
      return () => clearTimeout(timer)
    }
  }, [view])

  // Auto-set AI state based on view
  useEffect(() => {
    setAIState(view === 'preview' || view === 'editor' ? 'watching' : 'idle')
  }, [view])

  const watchMessage = AI_WATCH_MESSAGES[view]

  const stateColors = {
    idle:        'from-brand-purple to-brand-cyan',
    watching:    'from-brand-cyan to-brand-emerald',
    celebrating: 'from-brand-amber to-brand-pink',
  }

  return (
    <>
      {/* Main AI popup */}
      <AnimatePresence>
        {showAIPopup && aiPopupMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="fixed bottom-20 right-4 z-50 max-w-xs"
          >
            <div className="bg-bg-card border border-bg-border rounded-2xl shadow-2xl overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-bg-border/50">
                <div className={`w-6 h-6 rounded-full bg-gradient-to-br ${stateColors[aiState]} flex items-center justify-center`}>
                  <Bot size={12} className="text-white" />
                </div>
                <span className="text-xs font-semibold text-white">AI Assistant</span>
                <button onClick={hideAI} className="ml-auto text-slate-500 hover:text-white transition-colors">
                  <X size={14} />
                </button>
              </div>
              <div className="p-4">
                <p className="text-sm text-slate-300 leading-relaxed mb-3">{aiPopupMessage}</p>
                {aiPopupButtons && (
                  <div className="flex flex-col gap-2">
                    {aiPopupButtons.map((btn) => (
                      <button
                        key={btn.label}
                        onClick={btn.action}
                        className="w-full py-2 rounded-xl bg-bg-primary border border-bg-border text-sm text-slate-300 hover:border-brand-purple/50 hover:text-white transition-all text-left px-3"
                      >
                        {btn.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Context bubble */}
      <AnimatePresence>
        {showBubble && !showAIPopup && !isOpen && watchMessage && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className="fixed bottom-20 right-16 z-40 max-w-[180px]"
          >
            <div className="bg-bg-card border border-bg-border rounded-2xl px-3 py-2 shadow-lg">
              <p className="text-xs text-slate-300 leading-relaxed">{watchMessage}</p>
            </div>
            <div className="absolute right-0 bottom-3 translate-x-2 w-0 h-0 border-l-8 border-l-bg-border border-y-4 border-y-transparent" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mini chat panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 10 }}
            className="fixed bottom-20 right-4 z-50 w-72 bg-bg-card border border-bg-border rounded-2xl shadow-2xl overflow-hidden"
          >
            <div className={`h-1 bg-gradient-to-r ${stateColors[aiState]}`} />
            <div className="flex items-center justify-between px-4 py-3 border-b border-bg-border/50">
              <div className="flex items-center gap-2">
                <div className={`w-6 h-6 rounded-full bg-gradient-to-br ${stateColors[aiState]} flex items-center justify-center`}>
                  <Bot size={12} className="text-white" />
                </div>
                <span className="text-xs font-semibold text-white">AI Assistant</span>
                <div className="w-1.5 h-1.5 rounded-full bg-brand-emerald animate-pulse" />
              </div>
              <button onClick={() => setIsOpen(false)} className="text-slate-500 hover:text-white transition-colors">
                <X size={14} />
              </button>
            </div>

            <div className="p-4 space-y-3">
              <p className="text-sm text-slate-300 leading-relaxed">
                {aiState === 'watching' && currentProject
                  ? `I'm watching your ${currentProject.name}. ${watchMessage || ''}`
                  : idleMessage}
              </p>
              <div className="space-y-2">
                {view === 'preview' && (
                  <>
                    <button
                      onClick={() => { setIsOpen(false); useAppStore.getState().goToEditor() }}
                      className="w-full py-2 rounded-xl bg-bg-primary border border-bg-border text-xs text-slate-300 hover:border-brand-purple/50 hover:text-white transition-all text-left px-3"
                    >
                      💻 Open Code Editor
                    </button>
                    <button
                      onClick={() => { setIsOpen(false); useAppStore.getState().toggleExplainMode() }}
                      className="w-full py-2 rounded-xl bg-bg-primary border border-bg-border text-xs text-slate-300 hover:border-brand-amber/50 hover:text-white transition-all text-left px-3"
                    >
                      👀 Explain This Mode
                    </button>
                  </>
                )}
                {view === 'editor' && (
                  <button
                    onClick={() => { setIsOpen(false); useAppStore.getState().goToPreview() }}
                    className="w-full py-2 rounded-xl bg-bg-primary border border-bg-border text-xs text-slate-300 hover:border-brand-cyan/50 hover:text-white transition-all text-left px-3"
                  >
                    👁️ View Full Preview
                  </button>
                )}
                {view === 'dashboard' && (
                  <button
                    onClick={() => { setIsOpen(false); useAppStore.getState().goHome() }}
                    className="w-full py-2 rounded-xl bg-brand-purple/15 border border-brand-purple/30 text-brand-purple text-xs font-medium hover:bg-brand-purple/25 transition-colors text-left px-3"
                  >
                    <Sparkles size={11} className="inline mr-1" /> Create New Project
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => { setIsOpen(!isOpen); setShowBubble(false); if (showAIPopup) hideAI() }}
        className={`fixed bottom-4 right-4 z-50 w-12 h-12 rounded-full bg-gradient-to-br ${stateColors[aiState]} flex items-center justify-center shadow-lg`}
        style={{ boxShadow: '0 4px 24px rgba(124, 58, 237, 0.4)' }}
        animate={aiState === 'celebrating' ? { scale: [1, 1.2, 1] } : { scale: 1 }}
        transition={aiState === 'celebrating' ? { duration: 0.5, repeat: 3 } : {}}
      >
        {isOpen ? <X size={18} className="text-white" /> : <Bot size={18} className="text-white" />}
      </motion.button>

      {!isOpen && (showAIPopup || showBubble) && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="fixed bottom-12 right-4 z-50 w-3 h-3 rounded-full bg-brand-amber border-2 border-bg-primary"
        />
      )}
    </>
  )
}

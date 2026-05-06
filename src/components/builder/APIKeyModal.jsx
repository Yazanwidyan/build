import { AnimatePresence, motion } from 'framer-motion'
import { ExternalLink, Key, X } from 'lucide-react'
import { useState } from 'react'
import useStore from '../../store/useStore.js'

export default function APIKeyModal() {
  const { showApiKeyModal, closeApiKeyModal, apiKey, setApiKey } = useStore()
  const [draft, setDraft] = useState(apiKey || '')
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    const trimmed = draft.trim()
    setApiKey(trimmed)
    setSaved(true)
    setTimeout(() => {
      setSaved(false)
      closeApiKeyModal()
    }, 800)
  }

  const handleClear = () => {
    setDraft('')
    setApiKey('')
  }

  return (
    <AnimatePresence>
      {showApiKeyModal && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeApiKeyModal}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: 'spring', damping: 22, stiffness: 220 }}
            className="fixed inset-0 flex items-center justify-center z-50 p-4 pointer-events-none"
          >
            <div
              className="bg-surface-1 border border-border rounded-2xl shadow-2xl w-full max-w-md pointer-events-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between px-5 pt-5 pb-4 border-b border-border">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-accent/15 flex items-center justify-center">
                    <Key size={15} className="text-accent" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-fg/90">Claude API Key</p>
                    <p className="text-xs text-fg/50">Required for AI chat features</p>
                  </div>
                </div>
                <button
                  onClick={closeApiKeyModal}
                  className="p-1.5 rounded-lg text-fg/50 hover:text-fg/80 hover:bg-fg/8 transition-all"
                >
                  <X size={15} />
                </button>
              </div>

              {/* Body */}
              <div className="px-5 py-4 space-y-4">
                <p className="text-sm text-fg/70 leading-relaxed">
                  To use AI chat, paste your Anthropic API key below. It's stored only in your
                  browser and never sent anywhere else.
                </p>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-fg/60">API Key</label>
                  <input
                    type="password"
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSave()}
                    placeholder="sk-ant-..."
                    className="w-full bg-surface-2 border border-border rounded-xl px-3 py-2.5 text-sm text-fg placeholder:text-fg/30 outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/20 transition-all font-mono"
                    autoFocus
                  />
                </div>

                <a
                  href="https://console.anthropic.com/settings/keys"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs text-accent/80 hover:text-accent transition-colors"
                >
                  <ExternalLink size={11} />
                  Get your API key from Anthropic Console
                </a>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between px-5 pb-5 gap-3">
                {apiKey ? (
                  <button
                    onClick={handleClear}
                    className="text-xs text-fg/40 hover:text-red-400 transition-colors"
                  >
                    Clear key
                  </button>
                ) : (
                  <div />
                )}
                <div className="flex items-center gap-2">
                  <button
                    onClick={closeApiKeyModal}
                    className="px-4 py-2 rounded-xl text-sm text-fg/60 hover:text-fg/80 hover:bg-fg/8 transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSave}
                    disabled={!draft.trim() || saved}
                    className="px-4 py-2 rounded-xl text-sm font-semibold bg-accent text-white hover:bg-accent/90 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                  >
                    {saved ? 'Saved ✓' : 'Save Key'}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

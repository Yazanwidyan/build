import { useNavigate } from '@tanstack/react-router'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ChevronLeft,
  FolderOpen,
  HelpCircle,
  Moon,
  Share2,
  Sparkles,
  Sun,
  Users,
} from 'lucide-react'
import { useEffect } from 'react'
import { toast } from 'sonner'

import AIChat from '../components/builder/AIChat.jsx'
import DidYouKnowModal from '../components/builder/DidYouKnowModal.jsx'
import FileExplorer from '../components/builder/FileExplorer.jsx'
import TabBar from '../components/builder/TabBar.jsx'
import UserPanel from '../components/builder/UserPanel.jsx'
import CodeEditor from '../components/editor/CodeEditor.jsx'
import LivePreview from '../components/preview/LivePreview.jsx'
import { useTheme } from '../hooks/useTheme.js'
import useStore from '../store/useStore.js'

export default function BuilderPage() {
  const navigate = useNavigate()
  const { isDark, toggleTheme } = useTheme()
  const {
    files,
    showFileExplorer,
    toggleFileExplorer,
    previewMode,
    showEditor,
    selectedProject,
    openTabs,
    aiStatus,
    showUserPanel,
    toggleUserPanel,
    toggleDidYouKnow,
  } = useStore()

  const hasFiles = Object.keys(files).length > 0

  useEffect(() => {
    if (!hasFiles && aiStatus === 'idle') {
      navigate({ to: '/' })
    }
  }, [hasFiles, aiStatus])

  const handleShare = () => {
    toast.success('Share link copied!', {
      description: 'Anyone with the link can view this project.',
    })
  }

  const showCodeEditor = showEditor && previewMode === 'code' && openTabs.length > 0

  return (
    <div className="flex flex-col h-screen bg-surface-0 overflow-hidden">
      {/* ── Top navbar ──────────────────────────────────────────────── */}
      <header className="flex items-center justify-between px-4 py-2.5 bg-surface-1 border-b border-border flex-shrink-0 z-20">
        {/* Left */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate({ to: '/' })}
            className="flex items-center gap-1.5 text-fg/60 hover:text-fg/80 transition-colors text-sm"
          >
            <ChevronLeft size={16} />
            <span className="hidden sm:block">New</span>
          </button>

          <div className="w-px h-4 bg-border" />

          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-accent/20 flex items-center justify-center">
              <Sparkles size={10} className="text-accent" />
            </div>
            <span className="text-sm font-semibold text-fg/80 truncate max-w-[200px]">
              {selectedProject?.name ||
                (aiStatus !== 'idle' ? 'Building…' : 'Untitled Project')}
            </span>
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-1.5">
          {/* Did You Know button */}
          <button
            onClick={toggleDidYouKnow}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-amber-400/80 hover:text-amber-400 hover:bg-amber-400/8 transition-all border border-amber-400/20 hover:border-amber-400/40"
            title="Did you know? CSS & Code tips"
          >
            <HelpCircle size={13} />
            <span className="hidden sm:block">Did You Know?</span>
          </button>

          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg text-fg/60 hover:text-fg/80 hover:bg-fg/6 transition-all"
            title={isDark ? 'Light mode' : 'Dark mode'}
          >
            {isDark ? <Sun size={14} /> : <Moon size={14} />}
          </button>

          <button
            onClick={handleShare}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-fg/60 hover:text-fg hover:bg-fg/8 transition-all text-xs font-medium"
          >
            <Share2 size={13} />
            Share
          </button>

          {/* User panel toggle */}
          <button
            onClick={toggleUserPanel}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              showUserPanel
                ? 'bg-accent/15 text-accent border border-accent/25'
                : 'text-fg/60 hover:text-fg hover:bg-fg/8'
            }`}
            title="Toggle user panel"
          >
            <Users size={13} />
            <span className="hidden sm:block">Me</span>
          </button>

          <button
            onClick={toggleFileExplorer}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              showFileExplorer
                ? 'bg-accent/15 text-accent border border-accent/25'
                : 'text-fg/60 hover:text-fg hover:bg-fg/8'
            }`}
          >
            <FolderOpen size={13} />
            Files
            {hasFiles && (
              <span className="ml-1 w-4 h-4 rounded-full bg-fg/10 text-fg/60 flex items-center justify-center text-xs leading-none">
                {Object.keys(files).length}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* ── Main body ────────────────────────────────────────────────── */}
      <div className="flex flex-1 overflow-hidden">

        {/* Far Left — User Panel (toggleable) */}
        <AnimatePresence>
          {showUserPanel && <UserPanel key="user-panel" />}
        </AnimatePresence>

        {/* LEFT — AI Chat panel */}
        <motion.div
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ type: 'spring', damping: 24, stiffness: 200 }}
          className="w-[340px] xl:w-[380px] flex-shrink-0 border-r border-border flex flex-col overflow-hidden"
        >
          <AIChat />
        </motion.div>

        {/* RIGHT — Preview + Code */}
        <div className="flex flex-col flex-1 overflow-hidden min-w-0">
          <TabBar />

          <div className="flex flex-1 overflow-hidden">
            <AnimatePresence mode="sync">
              {showCodeEditor ? (
                <motion.div
                  key="split"
                  className="flex flex-1 overflow-hidden"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <motion.div
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: '40%', opacity: 1 }}
                    transition={{ type: 'spring', damping: 25, stiffness: 180 }}
                    className="flex-shrink-0 overflow-hidden border-r border-border"
                  >
                    <LivePreview />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    className="flex-1 flex flex-col overflow-hidden"
                  >
                    <CodeEditor />
                  </motion.div>
                </motion.div>
              ) : (
                <motion.div
                  key="preview-only"
                  className="flex-1 overflow-hidden"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <LivePreview />
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {showFileExplorer && <FileExplorer />}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Did You Know Modal */}
      <DidYouKnowModal />
    </div>
  )
}

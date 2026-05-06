import { AnimatePresence, motion } from 'framer-motion'
import { Clock, FolderOpen, Layers, User } from 'lucide-react'
import useStore from '../../store/useStore.js'

function ProjectItem({ project, index }) {
  const categoryEmojis = {
    Website: '🌐',
    'Mobile App': '📱',
    Game: '🎮',
  }
  const emoji = categoryEmojis[project.category] || '✨'

  return (
    <motion.div
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      className="flex items-start gap-2.5 p-2.5 rounded-xl hover:bg-fg/5 transition-colors cursor-default group"
    >
      <span className="text-base mt-0.5 flex-shrink-0">{emoji}</span>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold text-fg/80 truncate leading-tight">
          {project.name}
        </p>
        <p className="text-[10px] text-fg/40 mt-0.5 leading-tight">
          {project.category || 'App'} · {new Date(project.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </p>
      </div>
    </motion.div>
  )
}

export default function UserPanel() {
  const { username, projects, currentColor } = useStore()

  const initial = username ? username[0].toUpperCase() : 'A'
  const projectCount = projects.length
  const fileCount = projects.reduce((sum, p) => sum + (p.files?.length || 0), 0)

  return (
    <AnimatePresence>
      <motion.div
        key="user-panel"
        initial={{ width: 0, opacity: 0 }}
        animate={{ width: 220, opacity: 1 }}
        exit={{ width: 0, opacity: 0 }}
        transition={{ type: 'spring', damping: 26, stiffness: 220 }}
        className="flex-shrink-0 border-r border-border flex flex-col overflow-hidden bg-surface-1"
        style={{ minWidth: 0 }}
      >
        <div className="flex flex-col h-full" style={{ width: 220 }}>
          {/* User profile */}
          <div className="flex flex-col items-center gap-2 px-4 py-5 border-b border-border">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center text-white font-bold text-lg shadow-lg"
              style={{ background: `linear-gradient(135deg, ${currentColor}, ${currentColor}99)` }}
            >
              {initial}
            </div>
            <div className="text-center">
              <p className="text-sm font-semibold text-fg/90 leading-tight">{username}</p>
              <p className="text-[10px] text-fg/40 mt-0.5">Builder</p>
            </div>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-2 gap-2 px-3 py-3 border-b border-border">
            <div className="flex flex-col items-center gap-0.5 p-2 rounded-xl bg-surface-2">
              <div className="flex items-center gap-1">
                <Layers size={10} className="text-fg/40" />
                <span className="text-sm font-bold text-fg/80">{projectCount}</span>
              </div>
              <span className="text-[9px] text-fg/40">Projects</span>
            </div>
            <div className="flex flex-col items-center gap-0.5 p-2 rounded-xl bg-surface-2">
              <div className="flex items-center gap-1">
                <FolderOpen size={10} className="text-fg/40" />
                <span className="text-sm font-bold text-fg/80">{fileCount}</span>
              </div>
              <span className="text-[9px] text-fg/40">Files</span>
            </div>
          </div>

          {/* Projects list */}
          <div className="flex-1 overflow-y-auto">
            <div className="px-3 pt-3 pb-1 flex items-center gap-1.5">
              <Clock size={10} className="text-fg/35" />
              <span className="text-[9px] font-semibold text-fg/40 uppercase tracking-wider">
                This Session
              </span>
            </div>

            {projects.length === 0 ? (
              <div className="flex flex-col items-center gap-2 px-4 py-6 text-center">
                <div className="w-8 h-8 rounded-xl bg-surface-2 border border-border flex items-center justify-center">
                  <User size={14} className="text-fg/20" />
                </div>
                <p className="text-[11px] text-fg/40 leading-relaxed">
                  Your built projects<br />will appear here
                </p>
              </div>
            ) : (
              <div className="px-2 pb-3 space-y-0.5">
                {projects.map((project, i) => (
                  <ProjectItem key={project.id} project={project} index={i} />
                ))}
              </div>
            )}
          </div>

          {/* Footer badge */}
          <div className="px-3 py-3 border-t border-border">
            <div
              className="text-[10px] text-center py-1.5 px-3 rounded-lg font-medium"
              style={{ background: `${currentColor}18`, color: currentColor }}
            >
              HelloBuildIt ✦ Learn by Building
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}

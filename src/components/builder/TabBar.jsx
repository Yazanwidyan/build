import { motion } from 'framer-motion'
import { X, MonitorSmartphone } from 'lucide-react'
import { getFileIcon } from '../../lib/utils.js'
import useStore from '../../store/useStore.js'

export default function TabBar() {
  const { openTabs, activeFile, openTab, closeTab, switchToPreview, previewMode } = useStore()

  return (
    <div
      className="flex items-end gap-0 overflow-x-auto bg-surface-1 border-b border-border px-2 pt-2 flex-shrink-0"
      style={{ scrollbarWidth: 'none' }}
    >
      {/* Preview tab */}
      <button
        onClick={switchToPreview}
        className={`tab-item flex-shrink-0 ${previewMode === 'visual' ? 'active' : ''}`}
      >
        <MonitorSmartphone size={13} />
        <span>Preview</span>
      </button>

      {/* File tabs */}
      {openTabs.map((filename) => (
        <motion.div
          key={filename}
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          className={`tab-item flex-shrink-0 group ${
            activeFile === filename && previewMode === 'code' ? 'active' : ''
          }`}
          onClick={() => openTab(filename)}
        >
          <span className="text-xs leading-none">{getFileIcon(filename)}</span>
          <span className="max-w-[100px] truncate">{filename}</span>
          <button
            className="opacity-0 group-hover:opacity-100 transition-opacity ml-1 hover:text-fg rounded"
            onClick={(e) => {
              e.stopPropagation()
              closeTab(filename)
            }}
          >
            <X size={11} />
          </button>
        </motion.div>
      ))}
    </div>
  )
}

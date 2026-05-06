import { useCallback } from 'react'
import Editor from '@monaco-editor/react'
import { getLanguage } from '../../lib/utils.js'
import useStore from '../../store/useStore.js'
import { useTheme } from '../../hooks/useTheme.js'

const EDITOR_OPTIONS = {
  minimap: { enabled: false },
  fontSize: 13,
  fontFamily: '"JetBrains Mono", "Fira Code", Menlo, monospace',
  fontLigatures: true,
  lineNumbers: 'on',
  wordWrap: 'on',
  scrollBeyondLastLine: false,
  renderLineHighlight: 'line',
  smoothScrolling: true,
  cursorBlinking: 'smooth',
  cursorSmoothCaretAnimation: 'on',
  padding: { top: 16, bottom: 16 },
  lineDecorationsWidth: 8,
  glyphMargin: false,
  folding: true,
  automaticLayout: true,
  tabSize: 2,
  bracketPairColorization: { enabled: true },
  guides: { bracketPairs: true, indentation: true },
}

export default function CodeEditor() {
  const { files, activeFile, updateFile } = useStore()
  const { isDark } = useTheme()

  const handleChange = useCallback(
    (value) => {
      if (activeFile) updateFile(activeFile, value ?? '')
    },
    [activeFile, updateFile]
  )

  if (!activeFile) {
    return (
      <div className="flex-1 flex items-center justify-center bg-surface-0">
        <p className="text-white/20 text-sm">Select a file to edit</p>
      </div>
    )
  }

  return (
    <div className="flex-1 overflow-hidden bg-surface-0">
      <Editor
        height="100%"
        language={getLanguage(activeFile)}
        value={files[activeFile] || ''}
        onChange={handleChange}
        theme={isDark ? 'vs-dark' : 'vs'}
        options={EDITOR_OPTIONS}
        loading={
          <div className="flex items-center justify-center h-full bg-surface-0">
            <p className="text-white/20 text-sm">Loading editor…</p>
          </div>
        }
      />
    </div>
  )
}

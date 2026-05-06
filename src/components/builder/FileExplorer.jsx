import { AnimatePresence, motion } from "framer-motion";
import { FolderOpen, X } from "lucide-react";

import { formatBytes, getFileIcon } from "../../lib/utils.js";
import useStore from "../../store/useStore.js";

export default function FileExplorer() {
  const {
    files,
    activeFile,
    openTabs,
    openTab,
    setShowFileExplorer,
    selectedProject,
  } = useStore();

  const fileList = Object.keys(files);

  return (
    <AnimatePresence>
      <motion.div
        key="file-explorer"
        initial={{ x: "100%", opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: "100%", opacity: 0 }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="w-64 flex-shrink-0 bg-surface-1 border-l border-border flex flex-col"
        style={{ height: "100%" }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-border">
          <div className="flex items-center gap-2">
            <FolderOpen size={14} className="text-accent" />
            <span className="text-xs font-semibold text-fg/70 uppercase tracking-wider">
              Files
            </span>
          </div>
          <button
            onClick={() => setShowFileExplorer(false)}
            className="text-fg/60 hover:text-fg/70 transition-colors rounded p-0.5"
          >
            <X size={14} />
          </button>
        </div>

        {/* Project name */}
        {selectedProject && (
          <div className="px-4 py-2.5 border-b border-border/50">
            <p className="text-xs text-fg/60 truncate">
              {selectedProject.name}
            </p>
          </div>
        )}

        {/* File list */}
        <div className="flex-1 overflow-y-auto p-2">
          {fileList.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-2 text-center">
              <p className="text-xs text-fg/45">No files yet</p>
            </div>
          ) : (
            <div className="space-y-0.5">
              {fileList.map((filename) => {
                const isActive = activeFile === filename;
                const isOpen = openTabs.includes(filename);
                const content = files[filename] || "";
                const size = formatBytes(
                  new TextEncoder().encode(content).length,
                );

                return (
                  <motion.button
                    key={filename}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    onClick={() => openTab(filename)}
                    className={`file-item w-full text-left group ${isActive ? "active" : ""}`}
                  >
                    <span className="text-sm leading-none">
                      {getFileIcon(filename)}
                    </span>
                    <span className="flex-1 truncate">{filename}</span>
                    <span className="text-xs text-fg/20 group-hover:text-fg/60 transition-colors">
                      {size}
                    </span>
                    {isOpen && !isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-accent/50 flex-shrink-0" />
                    )}
                  </motion.button>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-4 py-2.5 border-t border-border/50">
          <p className="text-xs text-fg/45">
            {fileList.length} file{fileList.length !== 1 ? "s" : ""}
          </p>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

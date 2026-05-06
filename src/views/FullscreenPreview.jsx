import { ArrowLeft, Code2, Maximize2, Minimize2, Sparkles } from "lucide-react";
import { useState } from "react";

import { useAppStore } from "../store/appStore";
import { useProjectStore } from "../store/projectStore";

export default function FullscreenPreview() {
  const { goToEditor, goToDashboard } = useAppStore();
  const { currentProject, currentCode, remixProject, setCurrentProject } =
    useProjectStore();
  const [isFullscreen, setIsFullscreen] = useState(false);

  function handleRemix() {
    const remix = remixProject(currentProject);
    setCurrentProject(remix);
  }

  if (!currentProject) {
    return (
      <div className="h-full flex items-center justify-center flex-col gap-4 bg-bg-primary">
        <div className="text-5xl">🤔</div>
        <p className="text-sm text-white/40">No project loaded.</p>
        <button
          onClick={goToDashboard}
          className="text-blue-400 hover:text-blue-300 text-sm transition-colors"
        >
          Go to dashboard
        </button>
      </div>
    );
  }

  return (
    <div
      className={`flex flex-col bg-bg-primary ${isFullscreen ? "fixed inset-0 z-50" : "h-full"}`}
    >
      <div className="flex items-center gap-3 px-4 py-2.5 border-b border-white/[0.06] flex-shrink-0">
        <button
          onClick={isFullscreen ? () => setIsFullscreen(false) : goToDashboard}
          className="text-white/40 hover:text-white/80 transition-colors"
        >
          <ArrowLeft size={16} />
        </button>

        <div className="flex items-center gap-2 flex-1 min-w-0">
          <span className="text-base">{currentProject.thumbnail}</span>
          <span className="text-sm font-medium text-white/80 truncate">
            {currentProject.name}
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 capitalize hidden sm:block">
            {currentProject.type}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={handleRemix}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white/[0.04] border border-white/[0.07] text-white/50 hover:text-white/80 text-xs font-medium transition-all"
          >
            <Sparkles size={12} />
            <span className="hidden sm:inline">Remix</span>
          </button>
          <button
            onClick={goToEditor}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-blue-600 text-white hover:bg-blue-500 text-xs font-medium transition-colors"
          >
            <Code2 size={12} />
            <span className="hidden sm:inline">Edit Code</span>
          </button>
          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-1.5 rounded-lg text-white/30 hover:text-white/70 transition-colors"
          >
            {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
          </button>
        </div>
      </div>

      <div className="flex-1 bg-white">
        <iframe
          srcDoc={currentCode}
          sandbox="allow-scripts allow-same-origin"
          className="w-full h-full border-0"
          title="Project Preview"
        />
      </div>
    </div>
  );
}

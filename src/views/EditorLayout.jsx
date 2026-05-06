import Editor from "@monaco-editor/react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ChevronRight,
  Code2,
  Eye,
  Info,
  Lightbulb,
  Maximize2,
  Minimize2,
  Sparkles,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

import { mockAI } from "../lib/mockAI";
import { useAppStore } from "../store/appStore";
import { useProjectStore } from "../store/projectStore";
import { useUserStore } from "../store/userStore";

export default function EditorLayout() {
  const {
    goToDashboard,
    theme,
    explainMode,
    toggleExplainMode,
    showExplainPanel,
    explainedElement,
    closeExplainPanel,
    setExplainedElement,
  } = useAppStore();
  const {
    currentProject,
    currentCode,
    setCurrentCode,
    saveProject,
    remixProject,
    setCurrentProject,
  } = useProjectStore();
  const { addXP } = useUserStore();

  const [activeTab, setActiveTab] = useState("preview");
  const [showExplainHint, setShowExplainHint] = useState(false);
  const [selectedCode, setSelectedCode] = useState("");
  const [explaining, setExplaining] = useState(false);
  const [codeExplanation, setCodeExplanation] = useState(null);
  const [elementExplaining, setElementExplaining] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const editorRef = useRef(null);
  const iframeRef = useRef(null);

  // Listen for element clicks from the preview iframe
  useEffect(() => {
    const handler = async (e) => {
      if (e.data?.type === "elementClick" && explainMode) {
        setElementExplaining(true);
        const explanation = await mockAI.explainElement(e.data.tagName);
        setExplainedElement({
          ...explanation,
          tagName: e.data.tagName,
          text: e.data.text,
        });
        setElementExplaining(false);
      }
    };
    window.addEventListener("message", handler);
    return () => window.removeEventListener("message", handler);
  }, [explainMode]);

  // Inject click listener into preview HTML when explain mode is on
  function getPreviewCode(html) {
    if (!explainMode) return html;
    const script = `
<script>
  document.body.addEventListener('click', function(e) {
    e.preventDefault();
    e.stopPropagation();
    window.parent.postMessage({
      type: 'elementClick',
      tagName: e.target.tagName,
      id: e.target.id,
      className: e.target.className,
      text: e.target.textContent.slice(0, 60)
    }, '*');
  }, true);
  document.body.style.cursor = 'crosshair';
</script>`;
    return html.includes("</body>")
      ? html.replace("</body>", script + "</body>")
      : html + script;
  }

  function handleEditorMount(editor, monaco) {
    editorRef.current = editor;
    editor.onDidChangeCursorSelection(() => {
      const selection = editor
        .getModel()
        .getValueInRange(editor.getSelection());
      if (selection.trim().length > 5) {
        setSelectedCode(selection);
        setShowExplainHint(true);
      } else {
        setShowExplainHint(false);
        setSelectedCode("");
      }
    });
  }

  async function handleExplainSelected() {
    if (!selectedCode.trim() || explaining) return;
    setExplaining(true);
    setShowExplainHint(false);
    setCodeExplanation(null);
    try {
      const explanation = await mockAI.explainCode(selectedCode);
      setCodeExplanation(explanation);
    } finally {
      setExplaining(false);
    }
  }

  function handleSave() {
    if (currentProject) {
      saveProject({ ...currentProject, code: currentCode });
      toast.success("Project saved!");
      addXP(5);
    }
  }

  function handleRemix() {
    if (currentProject) {
      const remix = remixProject(currentProject);
      setCurrentProject(remix);
      toast.success("Remixed!");
    }
  }

  const showPreview = activeTab === "preview" || activeTab === "split";
  const showEditor = activeTab === "code" || activeTab === "split";

  if (!currentProject && !currentCode) {
    return (
      <div className="h-full flex items-center justify-center flex-col gap-4 bg-bg-primary">
        <div className="text-5xl">🤔</div>
        <p className="text-sm text-white/40">No project to edit.</p>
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
      className={`flex flex-col bg-bg-primary overflow-hidden ${isFullscreen ? "fixed inset-0 z-50" : "h-full"}`}
    >
      {/* Top bar */}
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-white/[0.06] flex-shrink-0">
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <span className="text-sm font-medium text-white/80 truncate">
            {currentProject?.name || "Editor"}
          </span>
          {currentProject?.type && (
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 capitalize hidden sm:block flex-shrink-0">
              {currentProject.type}
            </span>
          )}
        </div>

        {/* Tab switcher */}
        <div className="flex bg-white/[0.04] border border-white/[0.07] rounded-xl p-0.5 text-xs flex-shrink-0">
          {[
            ["code", <Code2 size={11} />, "Code"],
            ["split", <ChevronRight size={11} />, "Split"],
            ["preview", <Eye size={11} />, "Preview"],
          ].map(([tab, icon, label]) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg transition-all ${
                activeTab === tab
                  ? "bg-blue-600 text-white"
                  : "text-white/40 hover:text-white/70"
              }`}
            >
              {icon}
              <span className="hidden sm:inline">{label}</span>
            </button>
          ))}
        </div>

        {/* Explain mode toggle — only useful when preview is visible */}
        {showPreview && (
          <button
            onClick={toggleExplainMode}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium transition-all flex-shrink-0 ${
              explainMode
                ? "bg-amber-500/15 text-amber-400 border border-amber-500/30"
                : "bg-white/[0.04] border border-white/[0.07] text-white/40 hover:text-white/70"
            }`}
          >
            <Eye size={12} />
            <span className="hidden sm:inline">
              {explainMode ? "Click any!" : "Explain"}
            </span>
          </button>
        )}

        <button
          onClick={() => setIsFullscreen(!isFullscreen)}
          className="p-1.5 rounded-lg text-white/30 hover:text-white/70 transition-colors flex-shrink-0"
          title={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
        >
          {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
        </button>

        <button
          onClick={handleSave}
          className="px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium hover:bg-emerald-500/20 transition-colors flex-shrink-0"
        >
          Save
        </button>
      </div>

      {/* Main area */}
      <div className="flex-1 flex overflow-hidden min-h-0">
        {/* ── Editor panel ── */}
        {showEditor && (
          <div
            className={`flex flex-col ${activeTab === "split" ? "w-1/2" : "flex-1"} min-w-0 border-r border-white/[0.06] relative`}
          >
            {/* "Explain this" floating button */}
            <AnimatePresence>
              {showExplainHint && (
                <motion.button
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  onClick={handleExplainSelected}
                  disabled={explaining}
                  className="absolute top-2 right-2 z-20 flex items-center gap-1.5 px-3 py-1.5 bg-amber-500/10 border border-amber-500/25 text-amber-400 rounded-xl text-xs font-medium hover:bg-amber-500/20 transition-colors disabled:opacity-50"
                >
                  <Lightbulb size={11} />
                  {explaining ? "Explaining…" : "Explain this"}
                </motion.button>
              )}
            </AnimatePresence>

            {/* Monaco */}
            <div className="flex-1 min-h-0">
              <Editor
                height="100%"
                language="html"
                theme={theme === "dark" ? "vs-dark" : "vs"}
                value={currentCode}
                onChange={(val) => setCurrentCode(val || "")}
                onMount={handleEditorMount}
                options={{
                  minimap: { enabled: false },

                  fontSize: 14,
                  lineHeight: 22,
                  fontWeight: "500",

                  wordWrap: "on",
                  scrollBeyondLastLine: false,
                  automaticLayout: true,

                  padding: {
                    top: 18,
                    bottom: 18,
                  },

                  fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                  fontLigatures: true,

                  smoothScrolling: true,
                  cursorBlinking: "smooth",
                  cursorSmoothCaretAnimation: "on",
                  cursorWidth: 2,

                  renderLineHighlight: "all",
                  roundedSelection: true,
                  selectionHighlight: true,
                  occurrencesHighlight: "singleFile",

                  overviewRulerLanes: 0,
                  hideCursorInOverviewRuler: true,

                  scrollbar: {
                    verticalScrollbarSize: 8,
                    horizontalScrollbarSize: 8,
                    useShadows: false,
                  },

                  suggest: {
                    preview: true,
                    showIcons: true,
                  },

                  quickSuggestions: true,
                  parameterHints: {
                    enabled: true,
                  },

                  bracketPairColorization: {
                    enabled: true,
                  },

                  guides: {
                    bracketPairs: true,
                    indentation: true,
                  },
                }}
              />
            </div>

            {/* Code explanation panel */}
            <AnimatePresence>
              {codeExplanation && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  className="flex-shrink-0 border-t border-amber-500/20 bg-amber-500/[0.06] px-4 py-3"
                >
                  <div className="flex items-start gap-2">
                    <Lightbulb
                      size={13}
                      className="text-amber-400 mt-0.5 flex-shrink-0"
                    />
                    <p className="text-xs text-amber-400/90 leading-relaxed flex-1">
                      {codeExplanation}
                    </p>
                    <button
                      onClick={() => setCodeExplanation(null)}
                      className="text-amber-400/40 hover:text-amber-400 flex-shrink-0 transition-colors ml-1"
                    >
                      <X size={13} />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* ── Preview panel ── */}
        {showPreview && (
          <div
            className={`${activeTab === "split" ? "w-1/2" : "flex-1"} bg-white relative flex flex-col`}
          >
            {/* Explain mode hint banner */}
            <AnimatePresence>
              {explainMode && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="absolute top-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 bg-amber-500/90 text-white text-xs px-4 py-2 rounded-full shadow-lg pointer-events-none"
                >
                  <Eye size={11} /> Click any element to learn about it
                </motion.div>
              )}
            </AnimatePresence>

            <iframe
              ref={iframeRef}
              srcDoc={getPreviewCode(currentCode)}
              sandbox="allow-scripts allow-same-origin"
              className="w-full flex-1 border-0"
              title="Live Preview"
            />
          </div>
        )}
      </div>

      {/* Element explain panel (floating overlay) */}
      <AnimatePresence>
        {showExplainPanel && explainedElement && (
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 16 }}
            className="fixed right-4 top-16 w-72 bg-bg-card border border-bg-border rounded-2xl shadow-2xl z-30 overflow-hidden"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.06]">
              <div className="flex items-center gap-2">
                <span className="text-lg">{explainedElement.emoji}</span>
                <span className="font-semibold text-white/90 text-sm">
                  {explainedElement.title}
                </span>
              </div>
              <button
                onClick={closeExplainPanel}
                className="text-white/30 hover:text-white/70 transition-colors"
              >
                <X size={14} />
              </button>
            </div>
            <div className="p-4 space-y-3">
              <p className="text-white/60 text-sm leading-relaxed">
                {explainedElement.body}
              </p>
              <div className="bg-bg-primary rounded-xl p-3 border border-white/[0.06]">
                <p className="text-[10px] text-white/30 mb-1 font-medium uppercase tracking-wide">
                  Example
                </p>
                <code className="text-xs text-cyan-400 font-mono whitespace-pre-wrap">
                  {explainedElement.code}
                </code>
              </div>
              <div className="flex items-start gap-2 bg-amber-500/[0.07] rounded-xl p-3 border border-amber-500/15">
                <Info
                  size={12}
                  className="text-amber-400 mt-0.5 flex-shrink-0"
                />
                <p className="text-xs text-amber-400/80">
                  {explainedElement.tip}
                </p>
              </div>
              <button
                onClick={() => {
                  closeExplainPanel();
                  setActiveTab("code");
                }}
                className="w-full py-2 rounded-xl bg-blue-600/10 border border-blue-500/20 text-blue-400 text-xs font-medium hover:bg-blue-600/20 transition-colors"
              >
                See this in the code →
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Element explain loading overlay */}
      {elementExplaining && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/30 backdrop-blur-sm pointer-events-none">
          <div className="bg-bg-card border border-bg-border rounded-2xl px-6 py-4 flex items-center gap-3">
            <div className="w-4 h-4 rounded-full border border-blue-500 border-t-transparent animate-spin" />
            <span className="text-sm text-white/80">Explaining element…</span>
          </div>
        </div>
      )}
    </div>
  );
}

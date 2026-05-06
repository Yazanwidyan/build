import { create } from "zustand";

function getInitialTheme() {
  try {
    const saved = localStorage.getItem("ai-builder-theme");
    if (saved === "dark" || saved === "light") return saved;
    return window.matchMedia?.("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  } catch {
    return "dark";
  }
}

const useStore = create((set, get) => ({
  // ── User ─────────────────────────────────────────────────────
  username: "Yazan",
  showUserPanel: false,
  toggleUserPanel: () =>
    set((state) => ({ showUserPanel: !state.showUserPanel })),

  // ── Theme ────────────────────────────────────────────────────
  theme: getInitialTheme(),

  setTheme: (theme) => {
    try {
      localStorage.setItem("ai-builder-theme", theme);
    } catch {}
    document.documentElement.classList.toggle("dark", theme === "dark");
    set({ theme });
  },

  // ── Current accent color ─────────────────────────────────────
  currentColor: "#6366f1",
  setCurrentColor: (color) => set({ currentColor: color }),

  // ── Projects ─────────────────────────────────────────────────
  projects: [],
  selectedProject: null,

  // ── Files — key/value map ────────────────────────────────────
  files: {},

  // ── Editor state ─────────────────────────────────────────────
  activeFile: null,
  openTabs: [],

  // ── UI state ─────────────────────────────────────────────────
  previewMode: "visual",
  showFileExplorer: false,
  showEditor: false,
  showApiKeyModal: false,
  showDidYouKnow: false,
  toggleDidYouKnow: () =>
    set((state) => ({ showDidYouKnow: !state.showDidYouKnow })),

  // ── AI status ────────────────────────────────────────────────
  // 'idle' | 'analyzing' | 'generating' | 'creating' | 'done' | 'chatting' | 'error'
  aiStatus: "idle",
  aiMessage: "",
  aiProgress: 0,

  // ── Chat messages ─────────────────────────────────────────────
  chatMessages: [],

  // ── Selected category ─────────────────────────────────────────
  selectedCategory: null,

  // ── File actions ──────────────────────────────────────────────
  setFiles: (files) => set({ files }),

  updateFile: (filename, content) =>
    set((state) => ({ files: { ...state.files, [filename]: content } })),

  // ── Tab / editor actions ──────────────────────────────────────
  openTab: (filename) => {
    const { openTabs } = get();
    const tabs = openTabs.includes(filename)
      ? openTabs
      : [...openTabs, filename];
    set({
      openTabs: tabs,
      activeFile: filename,
      showEditor: true,
      previewMode: "code",
    });
  },

  closeTab: (filename) => {
    const { openTabs, activeFile } = get();
    const newTabs = openTabs.filter((t) => t !== filename);
    const nextActive =
      activeFile === filename
        ? (newTabs[newTabs.length - 1] ?? null)
        : activeFile;
    set({
      openTabs: newTabs,
      activeFile: nextActive,
      showEditor: newTabs.length > 0,
      previewMode: newTabs.length > 0 ? "code" : "visual",
    });
  },

  setActiveFile: (filename) => set({ activeFile: filename }),

  switchToPreview: () => set({ previewMode: "visual", showEditor: false }),

  // ── Explorer ──────────────────────────────────────────────────
  toggleFileExplorer: () =>
    set((state) => ({ showFileExplorer: !state.showFileExplorer })),

  setShowFileExplorer: (v) => set({ showFileExplorer: v }),

  // ── API Key modal ─────────────────────────────────────────────
  openApiKeyModal: () => set({ showApiKeyModal: true }),
  closeApiKeyModal: () => set({ showApiKeyModal: false }),

  // ── AI status ─────────────────────────────────────────────────
  setAiStatus: (status, message = "", progress = 0) =>
    set({ aiStatus: status, aiMessage: message, aiProgress: progress }),

  // ── Chat ──────────────────────────────────────────────────────
  addChatMessage: (msg) =>
    set((state) => ({
      chatMessages: [
        ...state.chatMessages,
        { ...msg, id: msg.id ?? Date.now() + Math.random() },
      ],
    })),

  clearChatMessages: () => set({ chatMessages: [] }),

  setSelectedCategory: (category) => set({ selectedCategory: category }),

  // ── Project actions ───────────────────────────────────────────
  createProject: (project) => {
    const { projects } = get();
    const newProject = {
      ...project,
      id: Date.now(),
      createdAt: new Date().toISOString(),
    };
    set({ projects: [newProject, ...projects], selectedProject: newProject });
    return newProject;
  },

  setSelectedProject: (project) => set({ selectedProject: project }),

  // ── Start a new build (atomic reset → analyzing) ──────────────
  startBuild: (category) =>
    set({
      files: {},
      activeFile: null,
      openTabs: [],
      previewMode: "visual",
      showFileExplorer: false,
      showEditor: false,
      aiStatus: "analyzing",
      aiMessage: "Starting build…",
      aiProgress: 5,
      chatMessages: [],
      selectedCategory: category ?? null,
    }),

  // ── Reset for new build ───────────────────────────────────────
  resetBuilder: () =>
    set({
      files: {},
      activeFile: null,
      openTabs: [],
      previewMode: "visual",
      showFileExplorer: false,
      showEditor: false,
      aiStatus: "idle",
      aiMessage: "",
      aiProgress: 0,
      chatMessages: [],
      selectedCategory: null,
    }),
}));

export default useStore;

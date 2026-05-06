import { create } from "zustand";

import { routerRef } from "../routerRef";

const savedTheme =
  typeof localStorage !== "undefined"
    ? localStorage.getItem("hbi-theme") || "light"
    : "light";
document.documentElement.classList.add(savedTheme);

function nav(path) {
  routerRef.current?.navigate({ to: path });
}

export const useAppStore = create((set, get) => ({
  // ── Theme ────────────────────────────────────────────────────────
  theme: savedTheme,

  toggleTheme: () =>
    set((s) => {
      const next = s.theme === "dark" ? "light" : "dark";
      document.documentElement.classList.remove(s.theme);
      document.documentElement.classList.add(next);
      localStorage.setItem("hbi-theme", next);
      return { theme: next };
    }),

  // ── Onboarding state (kept for ChatSidebar build init compat) ────
  onboardingStep: 1,
  selectedType: null,
  selectedStyle: null,
  hasCodedBefore: null,

  // ── Home chat → builder ──────────────────────────────────────────
  initialUserMessage: null,
  setInitialUserMessage: (msg) => set({ initialUserMessage: msg }),
  clearInitialUserMessage: () => set({ initialUserMessage: null }),

  // ── AI assistant ─────────────────────────────────────────────────
  aiState: "idle",
  showAIPopup: false,
  aiPopupMessage: null,
  aiPopupButtons: null,

  // ── Explain mode ─────────────────────────────────────────────────
  explainMode: false,
  showExplainPanel: false,
  explainedElement: null,

  // ── Setters ──────────────────────────────────────────────────────
  setOnboardingStep: (step) => set({ onboardingStep: step }),
  setSelectedType: (type) => set({ selectedType: type }),
  setSelectedStyle: (style) => set({ selectedStyle: style }),
  setHasCodedBefore: (val) => set({ hasCodedBefore: val }),

  setAIState: (state) => set({ aiState: state }),
  showAI: (message, buttons = null) =>
    set({
      showAIPopup: true,
      aiPopupMessage: message,
      aiPopupButtons: buttons,
    }),
  hideAI: () =>
    set({ showAIPopup: false, aiPopupMessage: null, aiPopupButtons: null }),

  toggleExplainMode: () =>
    set((s) => ({ explainMode: !s.explainMode, showExplainPanel: false })),
  setExplainedElement: (el) =>
    set({ explainedElement: el, showExplainPanel: !!el }),
  closeExplainPanel: () =>
    set({ showExplainPanel: false, explainedElement: null }),

  // ── Navigation ───────────────────────────────────────────────────
  goHome: () => {
    set({ explainMode: false });
    nav("/");
  },
  goToDashboard: () => {
    set({ explainMode: false });
    nav("/dashboard");
  },
  goToAuth: () => nav("/auth"),
  goToChat: () => nav("/chat"),
  goToGenerating: () => nav("/generating"),
  goToPreview: () => {
    set({ explainMode: false });
    nav("/editor");
  },
  goToEditor: () => {
    set({ explainMode: false });
    nav("/editor");
  },
  goToLearning: () => nav("/learning"),
  goToChallenge: () => nav("/challenge"),

  goTo: (view) => {
    const map = {
      home: "/",
      auth: "/auth",
      chat: "/chat",
      generating: "/generating",
      editor: "/editor",
      dashboard: "/dashboard",
      learning: "/learning",
      challenge: "/challenge",
    };
    nav(map[view] || "/");
  },

  // ── Reset ─────────────────────────────────────────────────────────
  resetOnboarding: () =>
    set({
      onboardingStep: 1,
      selectedType: null,
      selectedStyle: null,
      hasCodedBefore: null,
    }),
}));

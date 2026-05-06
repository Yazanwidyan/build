import { create } from "zustand";
import { persist } from "zustand/middleware";

import { TEMPLATES } from "../lib/templates";
import { generateId } from "../lib/utils";

const DEFAULT_PROJECTS = [
  {
    id: "demo-1",
    name: "Catch the Star",
    type: "game",
    style: "simple",
    thumbnail: "⭐",
    code: TEMPLATES.game.simple.html,
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
    lastEditedAt: new Date(Date.now() - 86400000 * 1).toISOString(),
  },
  {
    id: "demo-2",
    name: "About Me",
    type: "website",
    style: "simple",
    thumbnail: "👤",
    code: TEMPLATES.website.simple.html,
    createdAt: new Date(Date.now() - 86400000 * 7).toISOString(),
    lastEditedAt: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
];

export const useProjectStore = create(
  persist(
    (set, get) => ({
      projects: DEFAULT_PROJECTS,
      currentProject: null,
      currentCode: "",
      conversation: [], // chat messages in builder
      editorChat: [], // chat messages in editor
      highlightedLines: [], // for editor code highlights

      // Project CRUD
      setCurrentProject: (project) =>
        set({
          currentProject: project,
          currentCode: project?.code || "",
          editorChat: [],
        }),

      setCurrentCode: (code) =>
        set((s) => ({
          currentCode: code,
          currentProject: s.currentProject
            ? {
                ...s.currentProject,
                code,
                lastEditedAt: new Date().toISOString(),
              }
            : s.currentProject,
        })),

      saveProject: (project) =>
        set((s) => {
          const idx = s.projects.findIndex((p) => p.id === project.id);
          if (idx >= 0) {
            const projects = [...s.projects];
            projects[idx] = {
              ...project,
              lastEditedAt: new Date().toISOString(),
            };
            return { projects, currentProject: projects[idx] };
          }
          const newProject = {
            ...project,
            lastEditedAt: new Date().toISOString(),
          };
          return {
            projects: [newProject, ...s.projects],
            currentProject: newProject,
          };
        }),

      createProject: (templateData) => {
        const project = {
          id: generateId(),
          name: templateData.name || "My Project",
          type: templateData.type || "game",
          style: templateData.style || "simple",
          thumbnail: templateData.thumbnail || "🚀",
          code: templateData.html || "",
          createdAt: new Date().toISOString(),
          lastEditedAt: new Date().toISOString(),
        };
        set((s) => ({
          projects: [project, ...s.projects],
          currentProject: project,
          currentCode: project.code,
        }));
        return project;
      },

      deleteProject: (id) =>
        set((s) => ({
          projects: s.projects.filter((p) => p.id !== id),
          currentProject: s.currentProject?.id === id ? null : s.currentProject,
        })),

      remixProject: (project) => {
        const remix = {
          ...project,
          id: generateId(),
          name: `${project.name} (remix)`,
          createdAt: new Date().toISOString(),
          lastEditedAt: new Date().toISOString(),
        };
        set((s) => ({
          projects: [remix, ...s.projects],
          currentProject: remix,
          currentCode: remix.code,
        }));
        return remix;
      },

      // Builder conversation
      addMessage: (msg) =>
        set((s) => ({ conversation: [...s.conversation, msg] })),
      clearConversation: () => set({ conversation: [] }),

      // Editor chat
      addEditorMessage: (msg) =>
        set((s) => ({ editorChat: [...s.editorChat, msg] })),
      clearEditorChat: () => set({ editorChat: [] }),

      // Code highlights
      setHighlightedLines: (lines) => set({ highlightedLines: lines }),
    }),
    {
      name: "helloBuildIt-v1",
      partialize: (s) => ({ projects: s.projects }),
    },
  ),
);

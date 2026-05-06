import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Eye,
  Gamepad2,
  Globe,
  LogIn,
  MoreVertical,
  Palette,
  Plus,
  Sparkles,
  Trash2,
  Trophy,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { formatDate } from "../lib/utils";
import { useAppStore } from "../store/appStore";
import { useAuthStore } from "../store/authStore";
import { useProjectStore } from "../store/projectStore";
import { useUserStore } from "../store/userStore";

const TYPE_ICONS = { game: "🎮", website: "🌐", art: "🎨" };
const TYPE_COLORS = {
  game: "from-blue-600/20 to-indigo-600/20 border-blue-500/20",
  website: "from-cyan-500/20 to-blue-600/20 border-cyan-500/20",
  art: "from-pink-500/20 to-rose-500/20 border-pink-500/20",
};

const NEW_PROJECT_TYPES = [
  {
    type: "game",
    emoji: "🎮",
    label: "Game",
    desc: "Arcade, platformer, puzzle",
    hoverBorder: "hover:border-blue-500/60",
  },
  {
    type: "website",
    emoji: "🌐",
    label: "Website",
    desc: "Portfolio, profile, blog",
    hoverBorder: "hover:border-cyan-500/60",
  },
  {
    type: "art",
    emoji: "🎨",
    label: "Art",
    desc: "Drawing, animation, canvas",
    hoverBorder: "hover:border-pink-500/60",
  },
];

function ProjectCard({ project, onOpen, onRemix, onDelete }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -4 }}
      className={`relative bg-gradient-to-br ${TYPE_COLORS[project.type] || "from-bg-card to-bg-secondary border-bg-border"} border rounded-2xl overflow-hidden group`}
    >
      <div className="h-32 flex items-center justify-center bg-bg-primary/50 text-5xl border-b border-white/5">
        {project.thumbnail}
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-white text-sm truncate">
              {project.name}
            </h3>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs text-white/40 capitalize">
                {project.type}
              </span>
              <span className="text-white/20">·</span>
              <span className="text-xs text-white/40">
                {formatDate(project.lastEditedAt)}
              </span>
            </div>
          </div>

          <DropdownMenu.Root>
            <DropdownMenu.Trigger asChild>
              <button className="p-1 rounded-lg text-white/40 hover:text-white hover:bg-white/10 transition-colors opacity-0 group-hover:opacity-100">
                <MoreVertical size={15} />
              </button>
            </DropdownMenu.Trigger>
            <DropdownMenu.Portal>
              <DropdownMenu.Content
                className="bg-bg-card border border-bg-border rounded-xl p-1 shadow-xl z-50 min-w-[140px]"
                sideOffset={5}
              >
                <DropdownMenu.Item
                  onClick={() => onOpen(project)}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-white/80 hover:bg-white/10 cursor-pointer outline-none"
                >
                  <Eye size={13} /> Open
                </DropdownMenu.Item>
                <DropdownMenu.Item
                  onClick={() => onRemix(project)}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-white/80 hover:bg-white/10 cursor-pointer outline-none"
                >
                  <Sparkles size={13} /> Remix
                </DropdownMenu.Item>
                <DropdownMenu.Separator className="my-1 h-px bg-bg-border" />
                <DropdownMenu.Item
                  onClick={() => onDelete(project.id)}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-red-400 hover:bg-red-500/10 cursor-pointer outline-none"
                >
                  <Trash2 size={13} /> Delete
                </DropdownMenu.Item>
              </DropdownMenu.Content>
            </DropdownMenu.Portal>
          </DropdownMenu.Root>
        </div>

        <div className="flex gap-2 mt-3">
          <button
            onClick={() => onOpen(project)}
            className="flex-1 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-medium transition-colors flex items-center justify-center gap-1"
          >
            <Eye size={11} /> Open
          </button>
          <button
            onClick={() => onRemix(project)}
            className="flex-1 py-1.5 rounded-xl bg-brand-purple/15 hover:bg-brand-purple/25 border border-brand-purple/30 text-brand-purple text-xs font-medium transition-colors flex items-center justify-center gap-1"
          >
            <Sparkles size={11} /> Remix
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function Dashboard() {
  const {
    goHome,
    goToAuth,
    goToEditor,
    goToLearning,
    goToChallenge,
    setSelectedType,
    resetOnboarding,
    goToChat,
  } = useAppStore();
  const { projects, deleteProject, remixProject, setCurrentProject } =
    useProjectStore();
  const { xp, level, xpProgress, completedChallenges } = useUserStore();
  const { user, mode: authMode } = useAuthStore();
  const [filter, setFilter] = useState("all");
  const [deleteId, setDeleteId] = useState(null);
  const [showNewModal, setShowNewModal] = useState(false);

  const filtered =
    filter === "all" ? projects : projects.filter((p) => p.type === filter);
  const progress = xpProgress();

  function handleOpen(project) {
    setCurrentProject(project);
    goToEditor();
  }

  function handleRemix(project) {
    const remixed = remixProject(project);
    setCurrentProject(remixed);
    goToEditor();
    toast.success(`Remixed "${project.name}"!`);
  }

  function handleDelete(id) {
    deleteProject(id);
    setDeleteId(null);
    toast.success("Project deleted");
  }

  function handleNewProject(type) {
    setShowNewModal(false);
    resetOnboarding();
    setSelectedType(type);
    goToChat();
  }

  return (
    <div className="min-h-screen bg-bg-primary">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-bg-border/50">
        <button
          onClick={goHome}
          className="flex items-center gap-2 text-white/40 hover:text-white/80 transition-colors text-sm"
        >
          <ArrowLeft size={16} /> Home
        </button>
        <h1 className="text-lg font-bold text-white">My Projects</h1>
        <button
          onClick={() => setShowNewModal(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-brand-purple text-white text-xs font-medium hover:bg-blue-500 transition-colors"
        >
          <Plus size={13} /> New Project
        </button>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Auth banner for guests */}
        {authMode !== "user" && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 bg-blue-500/10 border border-blue-500/20 rounded-2xl p-4 flex items-center justify-between gap-4"
          >
            <div className="min-w-0">
              <p className="text-sm font-semibold text-white">
                Save your projects
              </p>
              <p className="text-xs text-white/50 mt-0.5">
                Sign in to keep your work synced across devices
              </p>
            </div>
            <button
              onClick={goToAuth}
              className="flex-shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-semibold hover:bg-blue-500 transition-colors"
            >
              <LogIn size={13} /> Sign In
            </button>
          </motion.div>
        )}

        {/* Stats strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            {
              icon: <Trophy size={16} />,
              label: "Level",
              value: level,
              color: "text-brand-amber",
              bg: "bg-brand-amber/10 border-brand-amber/20",
            },
            {
              icon: <Zap size={16} />,
              label: "Total XP",
              value: xp,
              color: "text-brand-purple",
              bg: "bg-brand-purple/10 border-brand-purple/20",
            },
            {
              icon: <Sparkles size={16} />,
              label: "Projects",
              value: projects.length,
              color: "text-brand-cyan",
              bg: "bg-brand-cyan/10 border-brand-cyan/20",
            },
            {
              icon: <Zap size={16} />,
              label: "Challenges",
              value: completedChallenges.length,
              color: "text-brand-emerald",
              bg: "bg-brand-emerald/10 border-brand-emerald/20",
            },
          ].map(({ icon, label, value, color, bg }) => (
            <div
              key={label}
              className={`${bg} border rounded-2xl px-4 py-3 flex items-center gap-3`}
            >
              <div className={color}>{icon}</div>
              <div>
                <div className={`text-xl font-black ${color}`}>{value}</div>
                <div className="text-xs text-white/40">{label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* XP bar */}
        <div className="mb-8 bg-bg-card border border-bg-border rounded-2xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-white">
              Level {level} Progress
            </span>
            <span className="text-xs text-white/40">{xp % 100} / 100 XP</span>
          </div>
          <div className="h-2 bg-bg-primary rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-brand-purple to-brand-cyan rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress * 100}%` }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
          </div>
        </div>

        {/* Quick actions */}
        <div className="flex gap-3 mb-8">
          <button
            onClick={goToLearning}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-bg-card border border-bg-border hover:border-brand-purple/40 text-sm text-white/70 transition-colors"
          >
            📚 Learn to Code
          </button>
          <button
            onClick={goToChallenge}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-bg-card border border-bg-border hover:border-brand-amber/40 text-sm text-white/70 transition-colors"
          >
            ⚡ Challenges
          </button>
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {[
            { id: "all", label: "All", emoji: "✨" },
            { id: "game", label: "Games", emoji: "🎮" },
            { id: "website", label: "Websites", emoji: "🌐" },
            { id: "art", label: "Art", emoji: "🎨" },
          ].map(({ id, label, emoji }) => (
            <button
              key={id}
              onClick={() => setFilter(id)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                filter === id
                  ? "bg-brand-purple text-white"
                  : "bg-bg-card border border-bg-border text-white/50 hover:text-white/80"
              }`}
            >
              {emoji} {label}
            </button>
          ))}
        </div>

        {/* Projects grid */}
        {filtered.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="text-6xl mb-4">🌱</div>
            <h3 className="text-xl font-bold text-white mb-2">
              No projects yet
            </h3>
            <p className="text-white/40 mb-6 text-sm">
              Create your first project to see it here
            </p>
            <button
              onClick={() => setShowNewModal(true)}
              className="px-6 py-3 rounded-xl bg-brand-purple text-white font-semibold text-sm hover:bg-blue-500 transition-colors"
            >
              Create my first project
            </button>
          </motion.div>
        ) : (
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <AnimatePresence>
              {filtered.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onOpen={handleOpen}
                  onRemix={handleRemix}
                  onDelete={(id) => setDeleteId(id)}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* New Project modal */}
      <AnimatePresence>
        {showNewModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowNewModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-bg-card border border-bg-border rounded-3xl p-6 w-full max-w-sm"
            >
              <h3 className="text-lg font-bold text-white mb-1">
                What do you want to build?
              </h3>
              <p className="text-xs text-white/40 mb-5">
                Choose a type and we'll chat through the details.
              </p>
              <div className="space-y-2.5">
                {NEW_PROJECT_TYPES.map(
                  ({ type, emoji, label, desc, hoverBorder }) => (
                    <button
                      key={type}
                      onClick={() => handleNewProject(type)}
                      className={`w-full flex items-center gap-4 p-4 rounded-2xl border border-bg-border ${hoverBorder} hover:bg-white/[0.04] transition-all text-left`}
                    >
                      <span className="text-2xl">{emoji}</span>
                      <div>
                        <div className="font-semibold text-white text-sm">
                          {label}
                        </div>
                        <div className="text-xs text-white/40 mt-0.5">
                          {desc}
                        </div>
                      </div>
                    </button>
                  ),
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete confirm dialog */}
      <AnimatePresence>
        {deleteId && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setDeleteId(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-bg-card border border-bg-border rounded-2xl p-6 max-w-sm w-full"
            >
              <div className="text-4xl mb-3 text-center">🗑️</div>
              <h3 className="text-lg font-bold text-white text-center mb-1">
                Delete project?
              </h3>
              <p className="text-white/40 text-sm text-center mb-6">
                This can't be undone.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setDeleteId(null)}
                  className="flex-1 py-2.5 rounded-xl border border-bg-border text-white/60 text-sm font-medium hover:bg-white/5 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleDelete(deleteId)}
                  className="flex-1 py-2.5 rounded-xl bg-red-500/80 text-white text-sm font-medium hover:bg-red-500 transition-colors"
                >
                  Delete
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

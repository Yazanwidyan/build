import { motion } from "framer-motion";

import { useAppStore } from "../store/appStore";

const TYPE_META = {
  game: { emoji: "🎮", label: "Game", hint: "Arcade, platformer, puzzle..." },
  website: {
    emoji: "🌐",
    label: "Website",
    hint: "Portfolio, profile, store...",
  },
  art: { emoji: "🎨", label: "Art", hint: "Drawing, animation, canvas..." },
};

export default function ChatUI() {
  const { selectedType } = useAppStore();
  const meta = TYPE_META[selectedType] || {
    emoji: "✨",
    label: "Project",
    hint: "Something awesome...",
  };

  return (
    <div className="h-full flex flex-col items-center justify-center bg-bg-primary px-8 select-none">
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35 }}
        className="text-center"
      >
        <h2 className="text-lg font-semibold text-white/80 mb-1">
          Building your {meta.label}
        </h2>
        <p className="text-sm text-white/30">{meta.hint}</p>
        <p className="text-xs text-white/20 mt-6">
          Answer the questions on the left to continue
        </p>
      </motion.div>
    </div>
  );
}

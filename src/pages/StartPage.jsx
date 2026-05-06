import { motion } from "framer-motion";
import { Code2, Moon, Pencil, Smile, Sparkles, Sun, Zap } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import Mascot from "../components/Mascot.jsx";
import CategoryChips from "../components/start/CategoryChips.jsx";
import PromptInput from "../components/start/PromptInput.jsx";
import { useAIBuilder } from "../hooks/useAIBuilder.js";
import { useTheme } from "../hooks/useTheme.js";

const FEATURES = [
  { icon: Zap, label: "Super fast ⚡" },
  { icon: Smile, label: "Fun to use 😄" },
  { icon: Pencil, label: "Make it yours 🎨" },
];

export default function StartPage() {
  const [prompt, setPrompt] = useState("");
  const [category, setCategory] = useState(null);
  const { build, isPending } = useAIBuilder();
  const { isDark, toggleTheme } = useTheme();

  const handleSubmit = () => {
    if (!prompt.trim()) {
      toast.error("Tell me what you want to build 😊");
      return;
    }
    build({ prompt: prompt.trim(), category });
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center mx-auto container relative px-4 sm:px-6  ">
      {/* Soft glow blobs */}
      <div className="absolute w-96 h-96 bg-pink-300/30 blur-3xl rounded-full top-10 left-10 animate-pulse" />
      <div className="absolute w-96 h-96 bg-sky-300/30 blur-3xl rounded-full bottom-10 right-10 animate-pulse" />

      {/* Header */}
      <header className="absolute top-0 left-0 right-0 flex items-center justify-between px-4 sm:px-8 py-4">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-white/70 dark:bg-white/10 rounded-xl shadow-sm">
            <Code2 size={22} className="text-accent" />
          </div>
          <span className="font-bold text-accent dark:text-white text-sm sm:text-base">
            HelloBuildIt ✨
          </span>
        </div>

        <div className="flex items-center gap-3">
          {FEATURES.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="hidden sm:flex items-center gap-1.5 text-accent text-xs font-medium bg-white/60 dark:bg-white/10 px-3 py-1 rounded-full"
            >
              <Icon size={13} />
              {label}
            </div>
          ))}

          <button
            onClick={toggleTheme}
            className="p-2 rounded-full bg-white/60 dark:bg-white/10 hover:scale-110 transition"
          >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
      </header>

      {/* Main */}
      <main className="relative z-10 w-full max-w-2xl flex flex-col items-center gap-6 mt-24">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-3"
        >
          <h1 className="text-3xl sm:text-6xl max-w-xl font-extrabold leading-tight text-slate-800 dark:text-white">
            What do you want to create today?
          </h1>

          <p className="text-slate-500 dark:text-slate-300 text-sm sm:text-base">
            Just describe it — we’ll turn it into something fun!
          </p>
        </motion.div>

        {/* Input */}
        <div className="w-full bg-white/70 dark:bg-white/5 backdrop-blur-xl p-4 sm:p-6 rounded-2xl shadow-lg border border-white/40">
          <PromptInput
            value={prompt}
            onChange={setPrompt}
            onSubmit={handleSubmit}
            isLoading={isPending}
            category={category}
            setCategory={setCategory}
          />
        </div>
      </main>
    </div>
  );
}

import { motion } from "framer-motion";
import { Moon, Sparkles, Sun } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import PromptInput1 from "../components/start/PromptInput1.jsx";
import { useAIBuilder } from "../hooks/useAIBuilder.js";
import { useTheme } from "../hooks/useTheme.js";

const QUICK_IDEAS = [
  "Make a racing game",
  "Build a portfolio website",
  "Create a todo app",
  "Design a calculator",
];

export default function StartPage1() {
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
    <div className="h-screen w-full flex flex-col bg-surface-0 relative overflow-hidden px-4">
      {/* background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 30%, rgba(99,102,241,0.12), transparent 40%)",
        }}
      />

      {/* HEADER (minimal) */}
      <div className="w-full flex justify-between items-center pt-4 z-10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-accent flex items-center justify-center">
            <Sparkles size={14} className="text-white" />
          </div>
          <span className="font-bold text-fg text-sm">HelloBuildIt</span>
        </div>

        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg text-fg/60 hover:text-fg"
        >
          {isDark ? <Sun size={16} /> : <Moon size={16} />}
        </button>
      </div>

      {/* CENTER CONTENT */}
      <div className="flex-1 flex flex-col items-center justify-center text-center">
        {/* MAIN MESSAGE */}
        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl sm:text-4xl lg:text-5xl font-outfit font-extrabold leading-tight max-w-xl"
        >
          Build apps, games & websites with AI
        </motion.h1>

        {/* SUB MESSAGE (single line only) */}
        <p className="text-fg/60 text-sm sm:text-base mt-3 max-w-md">
          Just type your idea and watch it become a real project.
        </p>

        {/* INPUT CARD */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="mt-6 w-full max-w-xl p-4 rounded-2xl border border-fg/10 bg-fg/5 backdrop-blur-md"
        >
          <PromptInput1
            value={prompt}
            onChange={setPrompt}
            onSubmit={handleSubmit}
            isLoading={isPending}
            category={category}
            setCategory={setCategory}
          />

          {/* QUICK IDEAS */}
          {/* <div className="flex flex-wrap justify-center gap-2 mt-3">
            {QUICK_IDEAS.map((idea) => (
              <button
                key={idea}
                onClick={() => setPrompt(idea)}
                className="text-xs px-3 py-1 rounded-full bg-fg/5 hover:bg-fg/10 text-fg/70 transition"
              >
                {idea}
              </button>
            ))}
          </div> */}
        </motion.div>
      </div>
    </div>
  );
}

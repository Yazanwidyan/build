import { motion } from "framer-motion";
import { Loader2, Sparkles } from "lucide-react";
import { useEffect, useRef } from "react";

import CategoryChips from "./CategoryChips";

const PLACEHOLDERS = [
  "A neon-themed breakout game…",
  "A SaaS dashboard with analytics…",
  "A modern portfolio landing page…",
  "An interactive todo app with stats…",
  "A fitness tracker for beginner runners…",
];

const EXAMPLE_PROMPTS = [
  "Landing page for a crypto startup",
  "Browser-based brick breaker game",
  "Fitness tracker mobile app",
];

export default function PromptInput1({
  value,
  onChange,
  onSubmit,
  isLoading,
  category,
  setCategory,
}) {
  const textareaRef = useRef(null);

  // ✅ Auto focus on mount
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  }, []);

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      onSubmit();
    }
  };

  const handleInput = (e) => {
    const el = e.currentTarget;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 140) + "px";
    onChange(e.target.value);
  };

  return (
    <div className="w-full">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="relative"
      >
        {/* Input box */}
        <div
          className="relative rounded-2xl border border-border bg-surface-2
             transition-all duration-300
             focus-within:border-accent"
        >
          {/* Textarea */}
          <textarea
            ref={textareaRef}
            value={value}
            onChange={handleInput}
            onKeyDown={handleKeyDown}
            placeholder={"Describe what you want to make..."}
            disabled={isLoading}
            rows={1}
            className="w-full bg-transparent text-fg placeholder-fg/40 resize-none outline-none
               text-sm leading-relaxed p-4 pr-28 font-sans disabled:opacity-50"
          />

          {/* Button */}
          <button
            onClick={onSubmit}
            disabled={isLoading || !value.trim()}
            className="absolute right-2 top-1/2 -translate-y-1/2
               flex items-center justify-center
               w-12 h-12 rounded-xl bg-accent
               hover:bg-accent-hover disabled:opacity-40 disabled:cursor-not-allowed disabled:bg-transparent
               transition-all duration-200 hover:shadow-lg hover:shadow-accent/30 active:scale-95"
          >
            {isLoading ? (
              <Loader2 size={20} className="animate-spin text-gray-50" />
            ) : (
              <div className="flex flex-col items-center text-fg">
                <Sparkles size={18} />
              </div>
            )}
          </button>
        </div>

        {/* Submit button */}

        {/* Selected category */}
        {/* <div className="flex items-center justify-between mt-2 px-1">
          {category && (
            <span className="text-xs text-accent/70 font-medium flex items-center gap-1">
              <Sparkles size={10} />
              {category} selected
            </span>
          )}
        </div> */}
        {/* Categories */}
        <div className="mt-4 ">
          <CategoryChips selected={category} onSelect={setCategory} />
        </div>
        {/* Title */}
        {!value && !isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-5 text-center text-base font-extrabold text-fg/60"
          >
            Popular ideas to get started
          </motion.div>
        )}
        {/* Examples */}
        {!value && !isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="my-4 flex flex-wrap gap-2 justify-center"
          >
            {EXAMPLE_PROMPTS.map((p) => (
              <button
                key={p}
                onClick={() => {
                  onChange(p);
                  if (textareaRef.current) {
                    textareaRef.current.style.height = "auto";
                    textareaRef.current.focus();
                  }
                }}
                className="text-xs text-fg/55 hover:text-fg/70 px-3 py-1.5 rounded-lg
                                     border border-fg/8 hover:border-fg/16
                                     bg-fg/3 hover:bg-fg/6 transition-all duration-150"
              >
                "{p}"
              </button>
            ))}
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}

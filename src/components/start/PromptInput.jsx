// PromptInput.jsx
import { motion } from "framer-motion";
import { ArrowUpIcon, Loader2, Sparkles } from "lucide-react";
import { useMemo, useRef } from "react";

import CategoryChips from "./CategoryChips";

const PLACEHOLDERS = [
  "A neon-themed breakout game…",
  "A SaaS dashboard with analytics…",
  "A modern portfolio landing page…",
  "An interactive todo app…",
  "A fitness tracker app…",
];

export default function PromptInput({
  value,
  onChange,
  onSubmit,
  isLoading,
  category,
  setCategory,
}) {
  const textareaRef = useRef(null);

  const placeholder = useMemo(() => {
    return PLACEHOLDERS[Math.floor(Math.random() * PLACEHOLDERS.length)];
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
    el.style.height = Math.min(el.scrollHeight, 160) + "px";
    onChange(e.target.value);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="relative rounded-3xl border border-[#E5E7EB] bg-white shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
        <textarea
          ref={textareaRef}
          value={value}
          onChange={handleInput}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={isLoading}
          rows={1}
          className="w-full bg-transparent text-[#111] placeholder:text-[#9CA3AF] resize-none outline-none p-5 text-[15px]"
        />

        <div className="flex justify-end p-4">
          <button
            onClick={onSubmit}
            disabled={!value.trim() || isLoading}
            className="w-10 h-10 rounded-xl bg-[#111] flex items-center justify-center disabled:opacity-30 hover:opacity-90 transition"
          >
            {isLoading ? (
              <Loader2 size={16} className="animate-spin text-white" />
            ) : (
              <ArrowUpIcon size={16} className="text-white" />
            )}
          </button>
        </div>
      </div>

      {category && (
        <div className="mt-3 text-xs text-[#666] flex items-center gap-1">
          <Sparkles size={12} />
          {category}
        </div>
      )}

      <div className="mt-6">
        <CategoryChips selected={category} onSelect={setCategory} />
      </div>
    </motion.div>
  );
}

import { motion } from "framer-motion";
import {
  Brain,
  Bug,
  Code2,
  CornerDownLeft,
  Dice6,
  Gamepad2,
  Globe,
  Loader2,
  Rocket,
  Smartphone,
  Sparkles,
  Star,
  Terminal,
  User,
  Wand2,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import { useAppStore } from "../store/appStore";
import { useAuthStore } from "../store/authStore";

/* ---------------- helpers ---------------- */

function detectType(msg) {
  const l = msg.toLowerCase();
  if (/game|play|arcade|level|enemy|score|puzzle/i.test(l)) return "game";
  if (/website|site|page|portfolio|landing|blog/i.test(l)) return "website";
  if (/app|mobile|ios|android/i.test(l)) return "mobile";
  return null;
}

/* ---------------- floating icons ---------------- */

const floatingItems = [
  { Icon: Rocket, top: 15, left: 18 },
  { Icon: Brain, top: 20, left: 80 },
  { Icon: Code2, top: 35, left: 40 },
  { Icon: Sparkles, top: 65, left: 15 },
  { Icon: Gamepad2, top: 65, left: 90 },
  { Icon: Globe, top: 75, left: 30 },
  { Icon: Smartphone, top: 15, left: 55 },
  { Icon: Star, top: 38, left: 10 },
  { Icon: Bug, top: 60, left: 50 },
  { Icon: Terminal, top: 38, left: 62 },
].map((item, i) => ({
  ...item,
  size: 32,
  opacity: 0.15,
  delay: i * 0.25,
  duration: 6,
}));

/* ---------------- UI ---------------- */

const PLACEHOLDERS = [
  "a tic tac toe game with AI",
  "a flappy bird style space game",
  "a weather app with animated backgrounds",
  "a drawing app with brush tools",
  "a blog website with dark mode",
  "a simple e-commerce website",
];

const SURPRISE_PROMPTS = [
  "build a snake game",
  "create a memory card matching game",
  "make a tic tac toe game",
  "a typing speed challenge game",
  "a rock paper scissors app with animations",
  "a quiz app with leaderboard system",
  "a landing page for a startup",
  "a mini social media feed app",
];

const CATEGORIES = [
  {
    value: "website",
    label: "Website",
    image: "/browser.png",
    desc: "Build your world",
    bg: "bg-white",
  },
  {
    value: "game",
    label: "Game",
    image: "/gamepad.png",
    desc: "Create adventures",
    bg: "bg-white",
  },
  {
    value: "mobile",
    label: "Mobile",
    image: "/mobile.png",
    desc: "Apps in your pocket",
    bg: "bg-white",
  },
];

export default function HomePage() {
  const { goToChat, setSelectedType, setInitialUserMessage } = useAppStore();
  const { user } = useAuthStore();

  const [input, setInput] = useState("");
  const [category, setCategory] = useState(null);
  const [isPending, setIsPending] = useState(false);
  const [xpFlash, setXpFlash] = useState(false);

  const textareaRef = useRef(null);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    textareaRef.current?.focus();
  }, []);

  const placeholder = useMemo(
    () => PLACEHOLDERS[Math.floor(Math.random() * PLACEHOLDERS.length)],
    [],
  );

  const submit = (value) => {
    if (!value?.trim()) return;

    setIsPending(true);
    setXpFlash(true);
    setTimeout(() => setXpFlash(false), 800);

    const detected = category || detectType(value);
    if (detected) setSelectedType(detected);

    setInitialUserMessage(value.trim());

    setTimeout(() => {
      setInput("");
      setIsPending(false);
      goToChat();
    }, 350);
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    submit(input);
  };

  const surpriseMe = () => {
    const pick =
      SURPRISE_PROMPTS[Math.floor(Math.random() * SURPRISE_PROMPTS.length)];
    setInput(pick);
  };

  const handleInput = (e) => {
    const el = e.currentTarget;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 140) + "px";
    setInput(e.target.value);
  };

  const toggleCategory = (value) => {
    setCategory((p) => (p === value ? null : value));
    setSelectedType(value);
  };

  return (
    <div className="relative min-h-screen flex bg-blue-50 flex-col overflow-hidden">
      {/* GRID BACKGROUND */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          backgroundImage: "url('/bg-grid.png')",
          backgroundRepeat: "no-repeat",
        }}
      />

      {/* FLOATING ICONS */}
      <div className="absolute inset-0 pointer-events-none z-10">
        {floatingItems.map((item, i) => {
          const Icon = item.Icon;

          return (
            <motion.div
              key={i}
              className="absolute "
              style={{
                top: `${item.top}%`,
                left: `${item.left}%`,
                opacity: item.opacity,
              }}
              animate={{
                y: [0, -10, 0],
                rotate: [-2, 2, -2],
              }}
              transition={{
                duration: item.duration,
                repeat: Infinity,
                ease: "easeInOut",
                delay: item.delay,
              }}
            >
              <Icon size={item.size} strokeWidth={1.5} />
            </motion.div>
          );
        })}
      </div>

      {/* HEADER */}
      <header className="relative z-20 flex items-center justify-between px-5 py-3 bg-white/70 backdrop-blur border-b">
        <div className="flex items-center gap-2 font-semibold text-xl font-heading">
          <Code2 size={28} />
          HelloBuildIt
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 text-sm px-3 py-1.5 rounded-full bg-yellow-100">
            <Star size={14} />
            120 XP
          </div>

          <button className="w-9 h-9 rounded-full bg-white border flex items-center justify-center">
            <User size={16} />
          </button>
        </div>
      </header>

      {/* HERO */}
      <main className="relative z-20 flex-1 flex flex-col items-center justify-center px-6 text-center">
        <motion.h1
          initial={{
            opacity: 0,
            textShadow: "0px 10px 40px rgba(59,130,246,0.25)",
          }}
          animate={{
            opacity: 1,
            textShadow: "0px 10px 40px rgba(59,130,246,0.25)",
          }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-4xl md:text-6xl font-heading font-semibold max-w-4xl"
        >
          Build it. Understand it. Own it.
        </motion.h1>

        <p className="text-neutral-600 mt-3">What will you build today?</p>

        {/* INPUT */}
        <form onSubmit={handleSubmit} className="w-full max-w-2xl mt-8">
          <div
            className={`bg-white border-2 rounded-2xl p-4 shadow-sm transition-colors duration-150 ${focused ? "border-blue-400" : "border-transparent shadow-[0_0_0_1px_#e5e7eb]"}`}
          >
            <textarea
              ref={textareaRef}
              value={input}
              onChange={handleInput}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && e.ctrlKey) {
                  e.preventDefault();
                  handleSubmit();
                }
              }}
              placeholder={placeholder}
              disabled={isPending}
              rows={1}
              className="w-full resize-none outline-none text-sm p-2"
            />

            <div className="flex justify-between items-end mt-2">
              <button
                type="button"
                onClick={surpriseMe}
                className="text-xs flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-100"
              >
                <Dice6 size={14} />
                Surprise me
              </button>

              <button
                type="submit"
                disabled={!input.trim() || isPending}
                className="px-4  h-10 rounded-full bg-blue-500 border-4 hover:scale-105 duration-200 border-blue-400 text-white flex items-center gap-2 disabled:opacity-30"
              >
                {isPending ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <Wand2 size={16} />
                )}

                <span>Create</span>

                <span className="flex items-center gap-1 ml-1 text-[10px] opacity-70">
                  <kbd className="px-1.5 py-1 rounded-md bg-white/10 border border-white/20">
                    Ctrl
                  </kbd>
                  <span>+</span>
                  <kbd className="flex items-center gap-1 px-1.5 py-1 rounded-md bg-white/10 border border-white/20">
                    <CornerDownLeft size={12} />
                  </kbd>
                </span>
              </button>
            </div>
          </div>
        </form>

        {/* CATEGORIES */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 w-full max-w-2xl">
          {CATEGORIES.map((c) => {
            const active = category === c.value;

            return (
              <button
                key={c.value}
                onClick={() => toggleCategory(c.value)}
                className={`p-7 rounded-2xl border transition flex flex-col items-center hover:scale-[1.03] ${
                  active ? "border-black border-2 bg-slate-100" : c.bg
                }`}
              >
                <img
                  src={c.image}
                  alt={c.label}
                  className="w-12 h-12 mb-4 object-contain"
                />

                <div className="font-semibold">{c.label}</div>
                <div className="text-xs text-neutral-500 mt-1">{c.desc}</div>
              </button>
            );
          })}
        </div>
      </main>

      {/* XP POPUP */}
      {/* {xpFlash && (
        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 bg-yellow-200 px-4 py-2 rounded-full shadow z-30"
        >
          +10 Creativity XP
        </motion.div>
      )} */}
    </div>
  );
}

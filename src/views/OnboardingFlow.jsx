import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Gamepad2, Globe, Palette } from "lucide-react";
import { useState } from "react";

import { useAppStore } from "../store/appStore";
import { useUserStore } from "../store/userStore";

const slideVariants = {
  initial: (dir) => ({ opacity: 0, x: dir * 40 }),
  animate: { opacity: 1, x: 0, transition: { duration: 0.3, ease: "easeOut" } },
  exit: (dir) => ({ opacity: 0, x: dir * -40, transition: { duration: 0.2 } }),
};

const TYPES = [
  {
    id: "game",
    icon: Gamepad2,
    label: "Game",
    emoji: "🎮",
    desc: "Build something you can play",
    color: "from-blue-600 to-indigo-600",
    border: "border-blue-500/60",
  },
  {
    id: "website",
    icon: Globe,
    label: "Website",
    emoji: "🌐",
    desc: "Create your corner of the web",
    color: "from-cyan-500 to-blue-600",
    border: "border-cyan-500/60",
  },
  {
    id: "art",
    icon: Palette,
    label: "Art",
    emoji: "🎨",
    desc: "Make something beautiful",
    color: "from-pink-500 to-rose-500",
    border: "border-pink-500/60",
  },
];

const STYLES = [
  {
    id: "simple",
    emoji: "✨",
    label: "Simple",
    desc: "Clean and minimal",
    gradient: "from-slate-700 to-slate-800",
    border: "border-slate-500/40",
  },
  {
    id: "colorful",
    emoji: "🌈",
    label: "Colorful",
    desc: "Bright and fun",
    gradient: "from-pink-600 via-purple-600 to-blue-600",
    border: "border-purple-400/60",
  },
  {
    id: "surprise",
    emoji: "🎲",
    label: "Surprise me!",
    desc: "Something unexpected",
    gradient: "from-amber-500 to-orange-600",
    border: "border-amber-400/60",
  },
];

export default function OnboardingFlow() {
  const {
    onboardingStep,
    selectedType,
    selectedStyle,
    setOnboardingStep,
    setSelectedType,
    setSelectedStyle,
    setHasCodedBefore,
    goToChat,
    goHome,
    resetOnboarding,
  } = useAppStore();
  const { setIsFirstTime } = useUserStore();
  const [dir, setDir] = useState(1);

  function goNext(step) {
    setDir(1);
    setOnboardingStep(step);
  }

  function goBack() {
    setDir(-1);
    if (onboardingStep === 1) {
      resetOnboarding();
      goHome();
      return;
    }
    setOnboardingStep(onboardingStep - 1);
  }

  function finish(coded) {
    setHasCodedBefore(coded);
    setIsFirstTime(false);
    goToChat();
  }

  return (
    <div className="min-h-screen bg-bg-primary bg-dots flex flex-col">
      {/* Top bar */}
      <div className="flex items-center justify-between px-6 py-4">
        <button
          onClick={goBack}
          className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors text-sm"
        >
          <ArrowLeft size={16} /> Back
        </button>
        <div className="flex items-center gap-2">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                s <= onboardingStep ? "bg-brand-purple w-8" : "bg-bg-border w-4"
              }`}
            />
          ))}
        </div>
        <div className="w-12" />
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6">
        <AnimatePresence mode="wait" custom={dir}>
          {onboardingStep === 1 && (
            <motion.div
              key="s1"
              custom={dir}
              variants={slideVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="w-full max-w-lg"
            >
              <h2 className="text-3xl font-black text-white text-center mb-2">
                What do you want to create?
              </h2>
              <p className="text-slate-400 text-center mb-8">
                Choose a project type to get started
              </p>
              <div className="flex flex-col gap-4">
                {TYPES.map(
                  ({ id, icon: Icon, label, emoji, desc, color, border }) => (
                    <motion.button
                      key={id}
                      whileHover={{ scale: 1.02, x: 4 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        setSelectedType(id);
                        goNext(2);
                      }}
                      className={`relative flex items-center gap-4 p-5 rounded-2xl border ${
                        selectedType === id
                          ? `${border} bg-white/5`
                          : "border-bg-border bg-bg-card"
                      } hover:border-opacity-60 text-left transition-all`}
                    >
                      <div
                        className={`w-14 h-14 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center text-white flex-shrink-0`}
                      >
                        <span className="text-2xl">{emoji}</span>
                      </div>
                      <div>
                        <div className="text-lg font-bold text-white">
                          {label}
                        </div>
                        <div className="text-sm text-slate-400">{desc}</div>
                      </div>
                      <ArrowRight
                        size={18}
                        className="text-slate-600 ml-auto"
                      />
                    </motion.button>
                  ),
                )}
              </div>
            </motion.div>
          )}

          {onboardingStep === 2 && (
            <motion.div
              key="s2"
              custom={dir}
              variants={slideVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="w-full max-w-lg"
            >
              <h2 className="text-3xl font-black text-white text-center mb-2">
                What's your style?
              </h2>
              <p className="text-slate-400 text-center mb-8">
                Pick how you want it to look and feel
              </p>
              <div className="flex flex-col gap-4">
                {STYLES.map(({ id, emoji, label, desc, gradient, border }) => (
                  <motion.button
                    key={id}
                    whileHover={{ scale: 1.02, x: 4 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setSelectedStyle(id);
                      goNext(3);
                    }}
                    className={`relative flex items-center gap-4 p-5 rounded-2xl border ${
                      selectedStyle === id
                        ? `${border} bg-white/5`
                        : "border-bg-border bg-bg-card"
                    } hover:border-opacity-80 text-left transition-all overflow-hidden`}
                  >
                    <div
                      className={`absolute inset-0 bg-gradient-to-r ${gradient} opacity-5`}
                    />
                    <div
                      className={`relative w-14 h-14 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center text-2xl flex-shrink-0`}
                    >
                      {emoji}
                    </div>
                    <div className="relative">
                      <div className="text-lg font-bold text-white">
                        {label}
                      </div>
                      <div className="text-sm text-slate-400">{desc}</div>
                    </div>
                    <ArrowRight
                      size={18}
                      className="text-slate-600 ml-auto relative"
                    />
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {onboardingStep === 3 && (
            <motion.div
              key="s3"
              custom={dir}
              variants={slideVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="w-full max-w-lg text-center"
            >
              <div className="text-5xl mb-6">💻</div>
              <h2 className="text-3xl font-black text-white mb-2">
                Have you coded before?
              </h2>
              <p className="text-slate-400 mb-10">
                No pressure — we adapt to you either way
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => finish(false)}
                  className="flex-1 p-6 rounded-2xl border border-bg-border bg-bg-card hover:border-brand-cyan/50 transition-all text-left"
                >
                  <div className="text-3xl mb-3">🌱</div>
                  <div className="text-lg font-bold text-white mb-1">
                    Nope, first time!
                  </div>
                  <div className="text-sm text-slate-400">
                    I'll explain everything as we go
                  </div>
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => finish(true)}
                  className="flex-1 p-6 rounded-2xl border border-bg-border bg-bg-card hover:border-brand-purple/50 transition-all text-left"
                >
                  <div className="text-3xl mb-3">⚡</div>
                  <div className="text-lg font-bold text-white mb-1">
                    Yes, I know a bit
                  </div>
                  <div className="text-sm text-slate-400">
                    Let's move faster then
                  </div>
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const STEPS = [
  { label: "Thinking about your idea...", progress: 15 },
  { label: "Writing the code...", progress: 45 },
  { label: "Adding colors and styles...", progress: 75 },
  { label: "Making it look amazing...", progress: 92 },
  { label: "Almost ready!", progress: 100 },
];

export default function GeneratingScreen() {
  const [stepIdx, setStepIdx] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let i = 0;
    const tick = () => {
      if (i >= STEPS.length) return;
      setStepIdx(i);
      setProgress(STEPS[i].progress);
      i++;
      if (i < STEPS.length) setTimeout(tick, 550);
    };
    setTimeout(tick, 200);
  }, []);

  return (
    <div className="h-full flex flex-col items-center justify-center bg-bg-primary px-8">
      {/* Orb */}
      <div className="relative mb-10">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 rounded-full bg-blue-600/20 blur-2xl"
          style={{ width: 100, height: 100, top: -8, left: -8 }}
        />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="w-20 h-20 rounded-full border border-blue-500/20 border-t-blue-500/60 flex items-center justify-center"
        >
          <motion.div
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-3xl"
          >
            🚀
          </motion.div>
        </motion.div>
      </div>

      <motion.h2
        key={stepIdx}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-base font-semibold text-white/80 mb-1.5 text-center"
      >
        {STEPS[stepIdx]?.label}
      </motion.h2>
      <p className="text-xs text-white/30 mb-10">
        Building something just for you
      </p>

      {/* Progress bar */}
      <div className="w-56">
        <div className="h-1 bg-white/[0.06] rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-blue-500"
            initial={{ width: "0%" }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
        </div>
        <div className="flex justify-between mt-2">
          <span className="text-[10px] text-white/25">Progress</span>
          <span className="text-[10px] text-blue-400 font-medium">
            {progress}%
          </span>
        </div>
      </div>

      {/* Step dots */}
      <div className="flex gap-1.5 mt-8">
        {STEPS.map((_, i) => (
          <div
            key={i}
            className={`h-1 rounded-full transition-all duration-300 ${
              i <= stepIdx ? "bg-blue-500 w-4" : "bg-white/[0.08] w-1.5"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Mascot({ text = "" }) {
  const [state, setState] = useState("idle");

  useEffect(() => {
    if (!text) {
      setState("idle");
      return;
    }

    setState("typing");

    const timeout = setTimeout(() => {
      setState("thinking");
    }, 800);

    return () => clearTimeout(timeout);
  }, [text]);

  const variants = {
    idle: {
      scale: 1,
      rotate: 0,
      y: 0,
    },
    typing: {
      scale: 1.05,
      rotate: [-2, 2, -2],
      y: -2,
      transition: { repeat: Infinity, duration: 0.4 },
    },
    thinking: {
      scale: 1,
      rotate: 0,
      y: -6,
    },
  };

  const eyes = {
    idle: "🙂",
    typing: "😆",
    thinking: "🤔",
  };

  const bubbles = {
    idle: "",
    typing: "…",
    thinking: "💡",
  };

  return (
    <div className="flex flex-col items-center justify-center mb-4">
      {/* Speech bubble */}
      <motion.div
        className="mb-2 px-3 py-1 text-xs bg-white/70 dark:bg-white/10 rounded-full shadow-sm"
        animate={{ opacity: 1 }}
      >
        {bubbles[state]}
      </motion.div>

      {/* Mascot body */}
      <motion.div
        className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-gradient-to-br from-pink-300 via-yellow-200 to-sky-300 flex items-center justify-center text-3xl shadow-lg"
        variants={variants}
        animate={state}
      >
        {eyes[state]}
      </motion.div>

      {/* little bounce base */}
      <motion.div
        className="w-10 h-2 bg-black/10 rounded-full mt-2"
        animate={{
          scaleX: state === "typing" ? 1.2 : 1,
        }}
      />
    </div>
  );
}

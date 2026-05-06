// CategoryChips.jsx
import { motion } from "framer-motion";
import { Gamepad2, Globe, Smartphone } from "lucide-react";

const CATEGORIES = [
  {
    value: "website",
    label: "Website",
    icon: Globe,
    description: "Landing pages, portfolios",
  },
  {
    value: "game",
    label: "Game",
    icon: Gamepad2,
    description: "Browser & arcade games",
  },
  {
    value: "mobile",
    label: "Mobile",
    icon: Smartphone,
    description: "iOS & Android apps",
  },
];

export default function CategoryChips({ selected, onSelect }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {CATEGORIES.map((cat, i) => {
        const Icon = cat.icon;
        const active = selected === cat.value;

        return (
          <motion.div
            key={cat.value}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => onSelect(active ? null : cat.value)}
            className={`cursor-pointer p-5 rounded-2xl border transition-all duration-200 ${
              active
                ? "border-[#111] bg-[#FAFAFA] shadow-sm"
                : "border-[#E5E7EB] bg-white hover:border-[#D1D5DB]"
            }`}
          >
            <Icon className="text-[#111] mb-3" size={18} />

            <div className="text-[#111] text-sm font-medium">{cat.label}</div>

            <div className="text-[#777] text-xs mt-1">{cat.description}</div>
          </motion.div>
        );
      })}
    </div>
  );
}

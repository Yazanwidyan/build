import { motion } from "framer-motion";
import { Smartphone } from "lucide-react";

export default function MobileDeviceFrame({ children }) {
  return (
    <div className="flex flex-col items-center justify-start h-full overflow-y-auto py-8 px-4 bg-surface-0 dark:bg-[#0e0e16]">
      {/* Label */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-1.5 mb-5 text-xs text-fg/60 font-medium tracking-wide"
      >
        <Smartphone size={12} />
        Preview (Mobile)
      </motion.div>

      {/* Phone shell */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{
          type: "spring",
          damping: 22,
          stiffness: 180,
          delay: 0.05,
        }}
        style={{ width: 375, maxWidth: "92%" }}
      >
        <div
          style={{
            position: "relative",
            borderRadius: 44,
            overflow: "hidden",
            background: "linear-gradient(145deg, #1c1c2a, #0d0d18)",
            border: "9px solid #23233a",
            boxShadow:
              "0 0 0 1px rgba(255,255,255,0.06), 0 40px 100px rgba(0,0,0,0.7), inset 0 0 0 1px rgba(255,255,255,0.04)",
            aspectRatio: "9 / 19.5",
          }}
        >
          {/* Dynamic island / notch */}
          <div
            style={{
              position: "absolute",
              top: 10,
              left: "50%",
              transform: "translateX(-50%)",
              width: 120,
              height: 28,
              background: "#0a0a0f",
              borderRadius: 20,
              zIndex: 20,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
            }}
          >
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: "#1a1a2a",
              }}
            />
            <div
              style={{
                width: 36,
                height: 10,
                borderRadius: 8,
                background: "#141420",
              }}
            />
          </div>

          {/* Status bar */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 44,
              zIndex: 10,
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              padding: "0 22px 6px",
              pointerEvents: "none",
            }}
          >
            <span
              style={{
                color: "rgba(255,255,255,0.7)",
                fontSize: 12,
                fontWeight: 600,
              }}
            >
              9:41
            </span>
            <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
              {/* Signal bars */}
              <div
                style={{ display: "flex", alignItems: "flex-end", gap: 1.5 }}
              >
                {[3, 5, 7, 9].map((h, i) => (
                  <div
                    key={i}
                    style={{
                      width: 3,
                      height: h,
                      borderRadius: 1.5,
                      background:
                        i < 3
                          ? "rgba(255,255,255,0.7)"
                          : "rgba(255,255,255,0.25)",
                    }}
                  />
                ))}
              </div>
              {/* WiFi */}
              <svg width="12" height="9" viewBox="0 0 12 9" fill="none">
                <path
                  d="M6 7.5C6.6 7.5 7 7.9 7 8.5S6.6 9 6 9 5 8.6 5 8 5.4 7.5 6 7.5Z"
                  fill="rgba(255,255,255,0.7)"
                />
                <path
                  d="M3 5c1.6-1.4 3.4-1.4 5 0"
                  stroke="rgba(255,255,255,0.7)"
                  strokeWidth="1.2"
                  fill="none"
                  strokeLinecap="round"
                />
                <path
                  d="M1 3C3.4.8 8.6.8 11 3"
                  stroke="rgba(255,255,255,0.4)"
                  strokeWidth="1.2"
                  fill="none"
                  strokeLinecap="round"
                />
              </svg>
              {/* Battery */}
              <div style={{ display: "flex", alignItems: "center", gap: 1 }}>
                <div
                  style={{
                    width: 22,
                    height: 11,
                    borderRadius: 3,
                    border: "1px solid rgba(255,255,255,0.5)",
                    padding: 1.5,
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  <div
                    style={{
                      width: "75%",
                      height: "100%",
                      background: "rgba(255,255,255,0.7)",
                      borderRadius: 1.5,
                    }}
                  />
                </div>
                <div
                  style={{
                    width: 2,
                    height: 5,
                    background: "rgba(255,255,255,0.4)",
                    borderRadius: 1,
                  }}
                />
              </div>
            </div>
          </div>

          {/* App screen */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: 35,
              overflow: "hidden",
            }}
          >
            {children}
          </div>
        </div>

        {/* Home indicator */}
        <div
          style={{ display: "flex", justifyContent: "center", marginTop: 12 }}
        >
          <div
            style={{
              width: 120,
              height: 5,
              background: "rgba(255,255,255,0.15)",
              borderRadius: 3,
            }}
          />
        </div>
      </motion.div>
    </div>
  );
}

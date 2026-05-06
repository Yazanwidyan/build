import { motion } from "framer-motion";
import {
  ExternalLink,
  MonitorSmartphone,
  RefreshCw,
  Smartphone,
  Tablet,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { buildPreviewHTML } from "../../lib/previewBuilder.js";
import useStore from "../../store/useStore.js";
import MobileDeviceFrame from "./MobileDeviceFrame.jsx";

const BREAKPOINTS = [
  { icon: MonitorSmartphone, label: "Desktop", width: "100%" },
  { icon: Tablet, label: "Tablet", width: "768px" },
  { icon: Smartphone, label: "Mobile", width: "390px" },
];

export default function LivePreview() {
  const { files, aiStatus, selectedCategory } = useStore();
  const iframeRef = useRef(null);
  const [breakpoint, setBreakpoint] = useState(0);
  const [key, setKey] = useState(0);
  const isBuilding = aiStatus !== "idle" && aiStatus !== "done";
  const hasFiles = Object.keys(files).length > 0;
  const isMobileApp = selectedCategory === "Mobile App";

  useEffect(() => {
    if (!iframeRef.current || !hasFiles) return;
    const html = buildPreviewHTML(files);
    iframeRef.current.srcdoc = html;
  }, [files]);

  const refresh = () => setKey((k) => k + 1);

  const openInNewTab = () => {
    if (!hasFiles) return;
    const html = buildPreviewHTML(files);
    const blob = new Blob([html], { type: "text/html" });
    window.open(URL.createObjectURL(blob), "_blank");
  };

  const iframeContent =
    isBuilding && !hasFiles ? (
      <BuildingPlaceholder />
    ) : !hasFiles ? (
      <EmptyPreview />
    ) : (
      <iframe
        key={key}
        ref={iframeRef}
        title="Live Preview"
        sandbox="allow-scripts allow-same-origin allow-forms"
        className="w-full h-full border-0"
        style={isMobileApp ? {} : { minHeight: "calc(100vh - 200px)" }}
      />
    );

  if (isMobileApp) {
    return (
      <div className="flex flex-col h-full bg-surface-0 dark:bg-[#0e0e16]">
        {/* Minimal toolbar */}
        <div className="flex items-center justify-end px-4 py-2 border-b border-border bg-surface-1 flex-shrink-0">
          <div className="flex items-center gap-1">
            <button
              onClick={refresh}
              className="p-1.5 rounded-lg text-fg/60 hover:text-fg/60 hover:bg-fg/6 transition-all"
              title="Refresh"
            >
              <RefreshCw size={13} />
            </button>
            <button
              onClick={openInNewTab}
              disabled={!hasFiles}
              className="p-1.5 rounded-lg text-fg/60 hover:text-fg/60 hover:bg-fg/6 transition-all disabled:opacity-30"
              title="Open in new tab"
            >
              <ExternalLink size={13} />
            </button>
          </div>
        </div>

        {/* Mobile device frame fills the rest */}
        <div className="flex-1 overflow-hidden">
          <MobileDeviceFrame>{iframeContent}</MobileDeviceFrame>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-surface-0">
      {/* Preview toolbar */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-border bg-surface-1 flex-shrink-0">
        <div className="flex items-center gap-1">
          {BREAKPOINTS.map((bp, i) => {
            const Icon = bp.icon;
            return (
              <button
                key={bp.label}
                onClick={() => setBreakpoint(i)}
                title={bp.label}
                className={`p-1.5 rounded-lg transition-all ${
                  breakpoint === i
                    ? "bg-accent/20 text-accent"
                    : "text-fg/60 hover:text-fg/60 hover:bg-fg/6"
                }`}
              >
                <Icon size={14} />
              </button>
            );
          })}
        </div>

        {/* URL bar */}
        <div className="flex-1 mx-3 max-w-[300px]">
          <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-surface-2 border border-border text-fg/45 text-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-500/60 flex-shrink-0" />
            <span className="truncate">localhost (preview)</span>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={refresh}
            className="p-1.5 rounded-lg text-fg/60 hover:text-fg/60 hover:bg-fg/6 transition-all"
            title="Refresh"
          >
            <RefreshCw size={13} />
          </button>
          <button
            onClick={openInNewTab}
            disabled={!hasFiles}
            className="p-1.5 rounded-lg text-fg/60 hover:text-fg/60 hover:bg-fg/6 transition-all disabled:opacity-30"
            title="Open in new tab"
          >
            <ExternalLink size={13} />
          </button>
        </div>
      </div>

      {/* Preview area */}
      <div className="flex-1 flex items-start justify-center overflow-auto bg-surface-0 dark:bg-[#1a1a24] p-4">
        <motion.div
          animate={{ width: BREAKPOINTS[breakpoint].width }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className="h-full min-h-full rounded-lg overflow-hidden border border-border shadow-2xl"
          style={{ maxWidth: "100%", minHeight: "calc(100vh - 200px)" }}
        >
          {iframeContent}
        </motion.div>
      </div>
    </div>
  );
}

function BuildingPlaceholder() {
  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center gap-4 bg-surface-0"
      style={{ minHeight: "100%" }}
    >
      <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-6 h-6 border-2 border-accent/30 border-t-accent rounded-full"
        />
      </div>
      <p className="text-fg/60 text-sm">Building your app…</p>
    </div>
  );
}

function EmptyPreview() {
  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center gap-3 bg-surface-0"
      style={{ minHeight: "100%" }}
    >
      <MonitorSmartphone size={36} className="text-fg/10" />
      <p className="text-fg/45 text-sm">Preview will appear here</p>
    </div>
  );
}

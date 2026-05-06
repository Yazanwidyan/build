import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  Bot,
  CheckCircle2,
  FileCode,
  FilePlus,
  FileX,
  Lightbulb,
  Send,
  Sparkles,
  User,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { useAIBuilder } from "../../hooks/useAIBuilder.js";
import useStore from "../../store/useStore.js";

// ── Typing indicator ──────────────────────────────────────────────────────

function TypingIndicator() {
  return (
    <motion.div
      key="typing"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -4 }}
      className="flex items-center gap-3 px-4 py-2"
    >
      <div className="w-7 h-7 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
        <Bot size={13} className="text-accent" />
      </div>
      <div className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl rounded-tl-sm bg-surface-2 border border-border">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="w-1.5 h-1.5 rounded-full bg-fg/40"
            animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }}
            transition={{
              duration: 0.9,
              delay: i * 0.18,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
    </motion.div>
  );
}

// ── File change badge ─────────────────────────────────────────────────────

function ChangeBadge({ change }) {
  const icons = {
    add: <FilePlus size={10} className="text-emerald-400" />,
    modify: <FileCode size={10} className="text-accent" />,
    delete: <FileX size={10} className="text-red-400" />,
    replace: <FileCode size={10} className="text-accent" />,
  };
  const colors = {
    add: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400",
    modify: "bg-accent/10 border-accent/20 text-accent/80",
    delete: "bg-red-500/10 border-red-500/20 text-red-400",
    replace: "bg-accent/10 border-accent/20 text-accent/80",
  };
  const cls = colors[change.action] || colors.modify;
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border text-xs font-mono ${cls}`}
    >
      {icons[change.action] || icons.modify}
      {change.file}
    </span>
  );
}

// ── AI message ────────────────────────────────────────────────────────────

function AIMessage({ message }) {
  const isStep = message.subtype === "step";
  const isError = message.subtype === "error";
  const hasChanges = message.changes?.length > 0;
  const hasSteps = message.steps?.length > 0;
  const hasConcept = !!message.concept;

  return (
    <motion.div
      initial={{ opacity: 0, y: 14, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", damping: 22, stiffness: 220, delay: 0.04 }}
      className="flex items-start gap-3 px-4 py-2"
    >
      <div
        className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
          isError ? "bg-red-500/20" : "bg-accent/20"
        }`}
      >
        {isError ? (
          <AlertCircle size={13} className="text-red-400" />
        ) : (
          <Bot size={13} className="text-accent" />
        )}
      </div>

      <div className="flex-1 min-w-0 space-y-1.5">
        {message.title && (
          <p
            className={`text-xs font-semibold leading-tight ${
              isStep ? "text-accent" : "text-fg/80"
            }`}
          >
            {message.title}
          </p>
        )}

        <div
          className={`rounded-2xl rounded-tl-sm px-3.5 py-2.5 border space-y-2.5 ${
            isError
              ? "bg-red-500/8 border-red-500/20"
              : "bg-surface-2 border-border"
          }`}
        >
          <p className="text-sm text-fg/80 leading-relaxed whitespace-pre-line">
            {message.content}
          </p>

          {hasConcept && (
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-500/20 w-fit">
              <Lightbulb size={10} className="text-amber-400 flex-shrink-0" />
              <span className="text-xs text-amber-300/90 font-medium">
                Concept: {message.concept}
              </span>
            </div>
          )}

          {hasSteps && (
            <div className="space-y-1.5 border-t border-border/60 pt-2">
              {message.steps.map((step, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className="w-4 h-4 rounded-full bg-accent/20 text-accent text-[10px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <span className="text-xs text-fg/70 leading-relaxed">
                    {step}
                  </span>
                </div>
              ))}
            </div>
          )}

          {hasChanges && (
            <div className="border-t border-border/60 pt-2 space-y-1">
              <p className="text-[10px] font-medium text-fg/45 uppercase tracking-wider mb-1.5">
                Files changed
              </p>
              <div className="flex flex-wrap gap-1.5">
                {message.changes.map((c, i) => (
                  <ChangeBadge key={i} change={c} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

// ── User message ──────────────────────────────────────────────────────────

function UserMessage({ message }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", damping: 22, stiffness: 220 }}
      className="flex items-start gap-3 px-4 py-2 flex-row-reverse"
    >
      <div className="w-7 h-7 rounded-full bg-surface-3 border border-border flex items-center justify-center flex-shrink-0 mt-0.5">
        <User size={13} className="text-fg/60" />
      </div>
      <div className="flex-1 min-w-0 flex justify-end">
        <div className="bg-accent/15 border border-accent/25 rounded-2xl rounded-tr-sm px-3.5 py-2.5 max-w-[85%]">
          <p className="text-sm text-fg/90 leading-relaxed">
            {message.content}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

// ── Chat input ────────────────────────────────────────────────────────────

function ChatInput({ onSend, isLoading }) {
  const [value, setValue] = useState("");

  const handleSubmit = () => {
    if (!value.trim() || isLoading) return;
    onSend(value.trim());
    setValue("");
  };

  return (
    <div className="border-t border-border px-3 py-3 flex-shrink-0">
      <div className="flex items-end gap-2">
        <textarea
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            e.target.style.height = "auto";
            e.target.style.height = Math.min(e.target.scrollHeight, 120) + "px";
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSubmit();
            }
          }}
          placeholder='Ask for a change… e.g. "change the color to red"'
          disabled={isLoading}
          rows={1}
          className="flex-1 min-h-[56px] max-h-[120px] bg-surface-2 border border-border rounded-xl px-3 py-2 text-sm text-fg placeholder:text-fg/30 outline-none focus:border-accent/40 focus:ring-1 focus:ring-accent/15 transition-all resize-none disabled:opacity-40 leading-snug"
        />
        <button
          onClick={handleSubmit}
          disabled={isLoading || !value.trim()}
          className="h-9 w-9 rounded-xl flex items-center justify-center bg-accent hover:bg-accent/90 text-white disabled:opacity-35 disabled:cursor-not-allowed transition-all flex-shrink-0"
          title="Send (Enter)"
        >
          {isLoading ? (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full"
            />
          ) : (
            <Send size={14} />
          )}
        </button>
      </div>
    </div>
  );
}

// ── Main AIChat component ─────────────────────────────────────────────────

export default function AIChat() {
  const { chatMessages, aiStatus, files } = useStore();
  const { sendMessage, isChatPending } = useAIBuilder();
  const scrollRef = useRef(null);
  const hasFiles = Object.keys(files).length > 0;

  const isBuilding = ["analyzing", "generating", "creating"].includes(aiStatus);
  const isChatting = aiStatus === "chatting";
  const isDone = aiStatus === "done";
  const showInput = hasFiles && isDone;

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [chatMessages.length, isBuilding, isChatting]);

  return (
    <div className="flex flex-col h-full">
      {/* Panel header */}
      <div className="flex items-center gap-2.5 px-4 py-3 border-b border-border flex-shrink-0 bg-surface-1">
        <div className="w-7 h-7 rounded-lg bg-accent/15 flex items-center justify-center">
          <Sparkles size={13} className="text-accent" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold text-fg/90 leading-tight">
            AI Builder
          </p>
          <p className="text-xs text-fg/55 leading-tight">
            {isBuilding
              ? "Building your project…"
              : isChatting
                ? "Thinking…"
                : isDone
                  ? "Ready — ask for changes!"
                  : "Waiting for your idea"}
          </p>
        </div>
        {(isBuilding || isChatting) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-1.5 text-xs text-accent/80 font-medium"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            {isChatting ? "Thinking" : "Building"}
          </motion.div>
        )}
        {isDone && !isChatting && (
          <CheckCircle2 size={15} className="text-emerald-400" />
        )}
      </div>

      {/* Message list */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto py-2">
        {chatMessages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full gap-3 text-center px-6">
            <div className="w-12 h-12 rounded-2xl bg-surface-2 border border-border flex items-center justify-center">
              <Bot size={20} className="text-fg/20" />
            </div>
            <p className="text-sm text-fg/60">
              Your build conversation appears here
            </p>
          </div>
        )}

        <AnimatePresence initial={false}>
          {chatMessages.map((msg) =>
            msg.type === "user" ? (
              <UserMessage key={msg.id} message={msg} />
            ) : (
              <AIMessage key={msg.id} message={msg} />
            ),
          )}

          {(isBuilding || isChatting) && (
            <TypingIndicator key="typing-indicator" />
          )}
        </AnimatePresence>
      </div>

      {/* Chat input */}
      {showInput && (
        <ChatInput
          onSend={sendMessage}
          isLoading={isChatPending || isChatting}
        />
      )}
    </div>
  );
}

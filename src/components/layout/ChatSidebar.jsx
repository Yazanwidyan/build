import { useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, Code2, Code2Icon, Loader2, Moon, Send, Sun } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { mockAI } from "../../lib/mockAI";
import { generateId, triggerConfetti } from "../../lib/utils";
import { useAppStore } from "../../store/appStore";
import { useProjectStore } from "../../store/projectStore";
import { useUserStore } from "../../store/userStore";

function detectType(msg) {
  const l = msg.toLowerCase();
  if (
    /game|play|shoot|jump|arcade|puzzle|score|enemy|level|quiz|catch/i.test(l)
  )
    return "game";
  if (/website|site|page|portfolio|blog|store|shop/i.test(l)) return "website";
  if (/art|draw|paint|animate|visual|canvas|color/i.test(l)) return "art";
  return null;
}

const TYPE_LABELS = { game: "Game", website: "Website", art: "Art" };

export default function ChatSidebar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  const {
    selectedType,
    selectedStyle,
    hasCodedBefore,
    initialUserMessage,
    clearInitialUserMessage,
    setSelectedType,
    goToGenerating,
    goHome,
    theme,
    toggleTheme,
  } = useAppStore();

  const {
    conversation,
    addMessage,
    clearConversation,
    editorChat,
    addEditorMessage,
    clearEditorChat,
    currentProject,
    currentCode,
    setCurrentCode,
    createProject,
  } = useProjectStore();

  const { addXP } = useUserStore();

  const [input, setInput] = useState("");
  const [isAITyping, setIsAITyping] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const buildInitRef = useRef(false);

  const [isAIThinking, setIsAIThinking] = useState(false);
  const editInitRef = useRef(false);

  const buildEndRef = useRef(null);
  const editEndRef = useRef(null);

  const mode =
    pathname === "/chat" || pathname === "/generating" ? "build" : "edit";

  useEffect(() => {
    buildEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [conversation, isAITyping]);

  useEffect(() => {
    editEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [editorChat, isAIThinking]);

  // Initialize build conversation when entering /chat
  useEffect(() => {
    if (pathname === "/chat" && !buildInitRef.current) {
      buildInitRef.current = true;
      setIsReady(false);
      clearConversation();

      const initMsg = initialUserMessage;
      clearInitialUserMessage();

      if (initMsg) {
        const detected = detectType(initMsg) || "game";
        const type = selectedType || detected;
        setSelectedType(type);
        mockAI.initConversation(type, selectedStyle, hasCodedBefore);
        startWithInitialMessage(initMsg);
      } else {
        mockAI.initConversation(selectedType, selectedStyle, hasCodedBefore);
        startConversation();
      }
    }

    if (pathname === "/") {
      buildInitRef.current = false;
    }
  }, [pathname]);

  // Initialize edit conversation
  useEffect(() => {
    if (pathname === "/editor" && !editInitRef.current) {
      editInitRef.current = true;
      if (editorChat.length === 0) {
        addEditorMessage({
          id: generateId(),
          role: "ai",
          content: currentProject
            ? `Your ${currentProject.name} is ready! Tell me what you'd like to change.`
            : "Your project is ready! What would you like to change?",
          quickReplies: [
            "Make it blue",
            "Make it faster",
            "Change the title",
            "Make it dark",
          ],
        });
      }
    }

    if (pathname === "/generating") {
      editInitRef.current = false;
    }
  }, [pathname]);

  // ── Build conversation ────────────────────────────────────────────

  async function startConversation() {
    setIsAITyping(true);
    try {
      const opening = await mockAI.getOpeningMessage();
      addMessage(opening);
      await new Promise((r) => setTimeout(r, 300));
      const firstQ = await mockAI.getNextQuestion();
      if (firstQ) addMessage(firstQ);
    } finally {
      setIsAITyping(false);
    }
  }

  async function startWithInitialMessage(text) {
    addMessage({
      id: generateId(),
      role: "user",
      content: text,
      quickReplies: null,
    });
    setIsAITyping(true);
    try {
      const opening = await mockAI.getOpeningMessage();
      addMessage({
        ...opening,
        content:
          opening.content +
          " I saw your idea — let me ask a couple of quick things.",
      });
      await new Promise((r) => setTimeout(r, 300));
      const firstQ = await mockAI.getNextQuestion();
      if (firstQ) addMessage(firstQ);
    } finally {
      setIsAITyping(false);
    }
  }

  async function sendBuildMessage(text) {
    if (!text.trim() || isAITyping || isReady) return;
    addMessage({
      id: generateId(),
      role: "user",
      content: text,
      quickReplies: null,
    });
    setInput("");
    setIsAITyping(true);

    try {
      const response = await mockAI.processUserAnswer(text);
      if (response) {
        addMessage(response);
        if (response.isReady) {
          setIsReady(true);
          setTimeout(() => handleGenerate(), 1200);
        }
      }
    } finally {
      setIsAITyping(false);
    }
  }

  async function handleGenerate() {
    goToGenerating();
    clearEditorChat();
    editInitRef.current = false;
    const template = await mockAI.generateProject();
    createProject(template);
    useAppStore.getState().goToEditor();
  }

  // ── Edit conversation ─────────────────────────────────────────────

  async function sendEditMessage(text) {
    if (!text.trim() || isAIThinking) return;
    addEditorMessage({ id: generateId(), role: "user", content: text });
    setInput("");
    setIsAIThinking(true);

    try {
      const result = await mockAI.editCode(text, currentCode);
      if (result.changed) {
        setCurrentCode(result.code);
        addXP(10);
        triggerConfetti();
      }
      addEditorMessage({
        id: generateId(),
        role: "ai",
        content: result.message,
        quickReplies: result.changed
          ? ["What changed?", "Change something else", "Undo it"]
          : ["Try again", "Explain the code"],
      });
    } catch {
      addEditorMessage({
        id: generateId(),
        role: "ai",
        content: "Oops, try again!",
      });
    } finally {
      setIsAIThinking(false);
    }
  }

  // ── Render ────────────────────────────────────────────────────────

  return (
    <div className="w-72 flex-shrink-0 flex flex-col bg-blue-50 border-r border-gray-200">
      {/* Header */}
      <div className="flex items-center px-5 py-4 border-b border-gray-200 bg-white/70 backdrop-blur">
        <button
          onClick={goHome}
          className="flex items-center gap-2 flex-1 min-w-0"
        >
          <div className="flex items-center gap-2 font-semibold text-xl font-heading">
            <Code2 size={28} />
            HelloBuildIt
          </div>
        </button>
      </div>

      {/* Mode label */}
      <div className="px-4 py-2 border-b border-gray-200 bg-white/50">
        <span className="text-[10px] font-medium text-blue-400 uppercase tracking-widest">
          {mode === "build"
            ? isReady
              ? "Generating"
              : selectedType
                ? TYPE_LABELS[selectedType]
                : "Planning"
            : "Editing"}
        </span>
      </div>

      {/* ── BUILD mode ── */}
      {mode === "build" && (
        <>
          <div className="flex-1 overflow-y-auto px-3 py-4 min-h-0 space-y-3">
            <AnimatePresence initial={false}>
              {conversation.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  {msg.role === "ai" && (
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center flex-shrink-0 mr-2 mt-0.5 shadow-sm">
                      <Bot size={12} className="text-white" />
                    </div>
                  )}
                  <div className="max-w-[190px]">
                    <div
                      className={`px-3 py-2 rounded-2xl text-xs leading-relaxed ${
                        msg.role === "user"
                          ? "bg-blue-500 border-2 border-blue-400 text-white rounded-tr-sm shadow-sm"
                          : "bg-white border border-gray-200 text-gray-700 rounded-tl-sm shadow-sm"
                      }`}
                    >
                      {msg.content}
                    </div>

                    {msg.quickReplies && msg.role === "ai" && !isReady && (
                      <motion.div
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="flex flex-wrap gap-1 mt-1.5"
                      >
                        {msg.quickReplies.map((reply) => (
                          <button
                            key={reply}
                            onClick={() => sendBuildMessage(reply)}
                            disabled={isAITyping}
                            className="px-2 py-1 rounded-lg text-[10px] font-medium bg-white border border-blue-200 text-blue-600 hover:bg-blue-50 hover:border-blue-400 transition-colors disabled:opacity-40 shadow-sm"
                          >
                            {reply}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {isAITyping && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center gap-2"
              >
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center flex-shrink-0 shadow-sm">
                  <Bot size={12} className="text-white" />
                </div>
                <div className="bg-white border border-gray-200 rounded-2xl rounded-tl-sm px-3 py-2 flex items-center gap-1 shadow-sm">
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      className="w-1.5 h-1.5 rounded-full bg-blue-300"
                      animate={{ y: [0, -3, 0] }}
                      transition={{
                        duration: 0.6,
                        repeat: Infinity,
                        delay: i * 0.13,
                      }}
                    />
                  ))}
                </div>
              </motion.div>
            )}

            {isReady && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex justify-center py-1"
              >
                <div className="flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 text-emerald-600 px-3 py-1.5 rounded-full text-[10px] font-medium shadow-sm">
                  <Loader2 size={10} className="animate-spin" />
                  Building your project…
                </div>
              </motion.div>
            )}

            <div ref={buildEndRef} />
          </div>

          {!isReady && pathname === "/chat" && (
            <div className="p-3 border-t border-gray-200 bg-white/70 backdrop-blur">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendBuildMessage(input);
                }}
                className="flex gap-2"
              >
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type your answer…"
                  disabled={isAITyping}
                  className="flex-1 bg-white border-2 border-gray-200 rounded-xl px-3 py-2.5 text-xs text-gray-700 placeholder:text-gray-400 focus:outline-none focus:border-blue-400 disabled:opacity-40 transition-colors shadow-sm"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isAITyping}
                  className="w-9 h-9 my-auto text-white flex-shrink-0 rounded-xl bg-blue-500 border-2 border-blue-400 disabled:opacity-30 hover:scale-105 transition-transform flex items-center justify-center shadow-sm"
                >
                  <Send size={13} className="text-gray-50" />
                </button>
              </form>
            </div>
          )}
        </>
      )}

      {/* ── EDIT mode ── */}
      {mode === "edit" && (
        <>
          <div className="flex-1 overflow-y-auto px-3 py-4 min-h-0 space-y-3">
            {editorChat.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`px-3 py-2 rounded-2xl text-xs leading-relaxed max-w-[190px] ${
                    msg.role === "user"
                      ? "bg-blue-500 border-2 border-blue-400 text-white rounded-tr-sm shadow-sm"
                      : "bg-white border border-gray-200 text-gray-700 rounded-tl-sm shadow-sm"
                  }`}
                >
                  {msg.content}
                </div>
                {msg.quickReplies && msg.role === "ai" && (
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {msg.quickReplies.map((r) => (
                      <button
                        key={r}
                        onClick={() => sendEditMessage(r)}
                        disabled={isAIThinking}
                        className="px-2 py-1 rounded-lg text-[10px] font-medium bg-white border border-blue-200 text-blue-600 hover:bg-blue-50 hover:border-blue-400 transition-colors disabled:opacity-40 shadow-sm"
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {isAIThinking && (
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center flex-shrink-0 shadow-sm">
                  <Bot size={12} className="text-white" />
                </div>
                <div className="bg-white border border-gray-200 rounded-2xl rounded-tl-sm px-3 py-2 flex gap-1 shadow-sm">
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      className="w-1.5 h-1.5 rounded-full bg-blue-300"
                      animate={{ y: [0, -3, 0] }}
                      transition={{
                        duration: 0.6,
                        repeat: Infinity,
                        delay: i * 0.12,
                      }}
                    />
                  ))}
                </div>
              </div>
            )}
            <div ref={editEndRef} />
          </div>

          <div className="p-3 border-t border-gray-200 bg-white/70 backdrop-blur">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendEditMessage(input);
              }}
              className="flex gap-2"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder='Try "make it blue"…'
                disabled={isAIThinking}
                className="flex-1 bg-white border-2 border-gray-200 rounded-xl px-3 py-2.5 text-xs text-gray-700 placeholder:text-gray-400 focus:outline-none focus:border-blue-400 disabled:opacity-40 transition-colors shadow-sm"
              />
              <button
                type="submit"
                disabled={!input.trim() || isAIThinking}
                className="w-9 h-9 my-auto flex-shrink-0 rounded-xl bg-blue-500 border-2 border-blue-400 disabled:opacity-30 hover:scale-105 transition-transform flex items-center justify-center shadow-sm"
              >
                {isAIThinking ? (
                  <Loader2 size={11} className="animate-spin text-white" />
                ) : (
                  <Send size={13} className="text-gray-50" />
                )}
              </button>
            </form>
          </div>
        </>
      )}
    </div>
  );
}

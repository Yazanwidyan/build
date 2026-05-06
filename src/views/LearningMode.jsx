import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Code2,
  Lightbulb,
  Trophy,
  X,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { mockAI } from "../lib/mockAI";
import { triggerConfetti } from "../lib/utils";
import { useAppStore } from "../store/appStore";
import { useProjectStore } from "../store/projectStore";
import { useUserStore } from "../store/userStore";

export default function LearningMode() {
  const { goToDashboard, goToEditor } = useAppStore();
  const { currentProject } = useProjectStore();
  const { completedLessons, completeLesson, currentLessonIndex, xp } =
    useUserStore();
  const [expandedLesson, setExpandedLesson] = useState(null);
  const [taskDone, setTaskDone] = useState(false);

  const lessons = mockAI.getLearningLessons();

  function handleCompleteLesson(lesson) {
    if (completedLessons.includes(lesson.id)) return;
    completeLesson(lesson.id, lesson.xpReward);
    triggerConfetti();
    toast.success(`+${lesson.xpReward} XP earned! 🎉`);
    setTaskDone(true);
    setTimeout(() => {
      setExpandedLesson(null);
      setTaskDone(false);
    }, 2000);
  }

  return (
    <div className="min-h-screen bg-bg-primary">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-bg-border/50">
        <button
          onClick={goToDashboard}
          className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm"
        >
          <ArrowLeft size={16} /> Back
        </button>
        <div className="flex items-center gap-2">
          <BookOpen size={18} className="text-brand-purple" />
          <h1 className="text-lg font-bold text-white">Learning Mode</h1>
        </div>
        <div className="flex items-center gap-2 bg-bg-card border border-bg-border rounded-xl px-3 py-1.5">
          <Trophy size={13} className="text-brand-amber" />
          <span className="text-sm font-bold text-brand-amber">{xp} XP</span>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-6 py-8">
        {/* Intro */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <div className="text-5xl mb-4">📚</div>
          <h2 className="text-3xl font-black text-white mb-2">
            Learn by Building
          </h2>
          <p className="text-slate-400">
            Each lesson is short and has a real task. Do the task, earn XP.
          </p>
        </motion.div>

        {/* Progress bar */}
        <div className="bg-bg-card border border-bg-border rounded-2xl p-4 mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-white">
              {completedLessons.length} / {lessons.length} lessons done
            </span>
            <span className="text-xs text-slate-500">
              {Math.round((completedLessons.length / lessons.length) * 100)}%
            </span>
          </div>
          <div className="h-2.5 bg-bg-primary rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-brand-purple to-brand-cyan rounded-full"
              initial={{ width: 0 }}
              animate={{
                width: `${(completedLessons.length / lessons.length) * 100}%`,
              }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            />
          </div>
          <div className="flex justify-between mt-2">
            {lessons.map((l, i) => (
              <div
                key={l.id}
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                  completedLessons.includes(l.id)
                    ? "bg-brand-emerald text-white"
                    : i === completedLessons.length
                      ? "bg-brand-purple/30 border-2 border-brand-purple text-brand-purple"
                      : "bg-bg-primary border border-bg-border text-slate-600"
                }`}
              >
                {completedLessons.includes(l.id) ? "✓" : i + 1}
              </div>
            ))}
          </div>
        </div>

        {/* Lessons */}
        <div className="space-y-4">
          {lessons.map((lesson, i) => {
            const isDone = completedLessons.includes(lesson.id);
            const isActive = i === completedLessons.length;
            const isLocked = i > completedLessons.length;
            const isExpanded = expandedLesson === lesson.id;

            return (
              <motion.div
                key={lesson.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className={`rounded-2xl border overflow-hidden transition-all ${
                  isDone
                    ? "border-brand-emerald/30 bg-brand-emerald/5"
                    : isActive
                      ? "border-brand-purple/50 bg-brand-purple/5"
                      : "border-bg-border bg-bg-card opacity-60"
                }`}
              >
                <button
                  onClick={() =>
                    !isLocked &&
                    setExpandedLesson(isExpanded ? null : lesson.id)
                  }
                  disabled={isLocked}
                  className="w-full flex items-center gap-4 p-4 text-left"
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0 ${
                      isDone
                        ? "bg-brand-emerald/20"
                        : isActive
                          ? "bg-brand-purple/20"
                          : "bg-bg-primary"
                    }`}
                  >
                    {isDone ? "✅" : lesson.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div
                      className={`font-bold text-sm ${isDone ? "text-brand-emerald" : isActive ? "text-white" : "text-slate-600"}`}
                    >
                      {lesson.title}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5 truncate">
                      {lesson.task}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                        isDone
                          ? "bg-brand-emerald/20 text-brand-emerald"
                          : "bg-brand-amber/15 text-brand-amber"
                      }`}
                    >
                      {isDone ? "Done!" : `+${lesson.xpReward} XP`}
                    </span>
                    {!isLocked && (
                      <ChevronRight
                        size={15}
                        className={`text-slate-500 transition-transform ${isExpanded ? "rotate-90" : ""}`}
                      />
                    )}
                    {isLocked && <span className="text-lg">🔒</span>}
                  </div>
                </button>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-4 space-y-4 border-t border-bg-border/50 pt-4">
                        {/* Content */}
                        <div className="text-sm text-slate-300 leading-relaxed">
                          {lesson.content.split("**").map((part, j) =>
                            j % 2 === 0 ? (
                              part
                            ) : (
                              <strong key={j} className="text-white">
                                {part}
                              </strong>
                            ),
                          )}
                        </div>

                        {/* Code block */}
                        {lesson.content.includes("`") && (
                          <div className="bg-bg-primary rounded-xl p-3 border border-bg-border">
                            <code className="text-xs text-brand-cyan font-mono">
                              {lesson.content
                                .match(/`([^`]+)`/g)
                                ?.map((m) => m.slice(1, -1))
                                .join(", ")}
                            </code>
                          </div>
                        )}

                        {/* Task */}
                        <div className="bg-brand-amber/10 border border-brand-amber/25 rounded-xl p-4">
                          <div className="flex items-center gap-2 mb-2">
                            <Lightbulb size={13} className="text-brand-amber" />
                            <span className="text-xs font-bold text-brand-amber uppercase tracking-wide">
                              Your Task
                            </span>
                          </div>
                          <p className="text-sm text-white font-medium">
                            {lesson.task}
                          </p>
                          <p className="text-xs text-slate-500 mt-1">
                            Hint: {lesson.taskHint}
                          </p>
                        </div>

                        {/* Actions */}
                        {!isDone && !taskDone && (
                          <div className="flex gap-3">
                            {currentProject && (
                              <button
                                onClick={goToEditor}
                                className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-bg-primary border border-bg-border text-sm text-slate-300 hover:border-brand-purple/40 hover:text-white transition-all"
                              >
                                <Code2 size={13} /> Open Editor
                              </button>
                            )}
                            <button
                              onClick={() => handleCompleteLesson(lesson)}
                              className="flex-1 py-2.5 rounded-xl bg-brand-emerald text-white text-sm font-semibold hover:bg-emerald-400 transition-colors"
                            >
                              Mark as Done ✓
                            </button>
                          </div>
                        )}

                        {taskDone && expandedLesson === lesson.id && (
                          <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="flex items-center justify-center gap-2 py-3 bg-brand-emerald/20 rounded-xl border border-brand-emerald/30 text-brand-emerald font-semibold text-sm"
                          >
                            <CheckCircle2 size={16} /> Lesson complete! +
                            {lesson.xpReward} XP
                          </motion.div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Completion badge */}
        {completedLessons.length === lessons.length && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-8 text-center bg-gradient-to-br from-brand-amber/20 to-brand-purple/20 border border-brand-amber/30 rounded-2xl p-8"
          >
            <div className="text-5xl mb-3">🏆</div>
            <h3 className="text-2xl font-black text-white mb-2">
              All Lessons Complete!
            </h3>
            <p className="text-slate-400 text-sm mb-4">
              You've learned the fundamentals of web development. Now go build
              something amazing!
            </p>
            <button
              onClick={() => {
                useAppStore.getState().resetOnboarding();
                useAppStore.getState().goHome();
              }}
              className="px-6 py-3 rounded-xl bg-brand-purple text-white font-semibold text-sm hover:bg-blue-500 transition-colors"
            >
              Build a New Project
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, Trophy, Zap, ChevronRight, Code2, CheckCircle2, Lock, Star } from 'lucide-react'
import { useAppStore } from '../store/appStore'
import { useProjectStore } from '../store/projectStore'
import { useUserStore } from '../store/userStore'
import { mockAI } from '../lib/mockAI'
import { triggerConfetti } from '../lib/utils'
import { toast } from 'sonner'

const DIFFICULTY_COLORS = {
  Easy: 'text-brand-emerald bg-brand-emerald/10 border-brand-emerald/20',
  Medium: 'text-brand-amber bg-brand-amber/10 border-brand-amber/20',
  Hard: 'text-red-400 bg-red-500/10 border-red-400/20',
}

export default function ChallengeMode() {
  const { goToDashboard, goToEditor } = useAppStore()
  const { currentProject } = useProjectStore()
  const { completedChallenges, completeChallenge, xp, level } = useUserStore()
  const [activeChallenge, setActiveChallenge] = useState(null)
  const [showHint, setShowHint] = useState(false)
  const [completing, setCompleting] = useState(false)

  const challenges = mockAI.getChallenges()
  const totalXP = challenges.reduce((s, c) => s + c.xpReward, 0)
  const earnedXP = challenges.filter(c => completedChallenges.includes(c.id)).reduce((s, c) => s + c.xpReward, 0)

  async function handleComplete(challenge) {
    setCompleting(true)
    await new Promise(r => setTimeout(r, 600))
    completeChallenge(challenge.id, challenge.xpReward)
    triggerConfetti()
    toast.success(`+${challenge.xpReward} XP! Challenge complete!`)
    setCompleting(false)
    setActiveChallenge(null)
  }

  return (
    <div className="min-h-screen bg-bg-primary">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-bg-border/50">
        <button onClick={goToDashboard} className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm">
          <ArrowLeft size={16} /> Back
        </button>
        <div className="flex items-center gap-2">
          <Zap size={18} className="text-brand-amber" />
          <h1 className="text-lg font-bold text-white">Challenges</h1>
        </div>
        <div className="flex items-center gap-2 bg-bg-card border border-bg-border rounded-xl px-3 py-1.5">
          <Trophy size={13} className="text-brand-amber" />
          <span className="text-sm font-bold text-brand-amber">{xp} XP</span>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-8">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <div className="text-5xl mb-4">⚡</div>
          <h2 className="text-3xl font-black text-white mb-2">Daily Challenges</h2>
          <p className="text-slate-400">Complete challenges to earn XP and level up your skills</p>
        </motion.div>

        {/* XP progress */}
        <div className="bg-bg-card border border-bg-border rounded-2xl p-5 mb-8">
          <div className="flex items-center justify-between mb-3">
            <div>
              <div className="text-sm font-bold text-white">Challenge Progress</div>
              <div className="text-xs text-slate-500 mt-0.5">
                {completedChallenges.length} / {challenges.length} complete
              </div>
            </div>
            <div className="text-right">
              <div className="text-lg font-black text-brand-amber">{earnedXP}</div>
              <div className="text-xs text-slate-500">of {totalXP} XP</div>
            </div>
          </div>
          <div className="h-2.5 bg-bg-primary rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-brand-amber to-brand-purple rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${(earnedXP / totalXP) * 100}%` }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            />
          </div>
          <div className="flex justify-between mt-2">
            <span className="text-xs text-slate-600">0 XP</span>
            <span className="text-xs text-brand-amber">{totalXP} XP</span>
          </div>
        </div>

        {/* Challenge cards */}
        <div className="grid sm:grid-cols-2 gap-4">
          {challenges.map((challenge, i) => {
            const isDone = completedChallenges.includes(challenge.id)

            return (
              <motion.div
                key={challenge.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className={`rounded-2xl border overflow-hidden ${
                  isDone
                    ? 'border-brand-emerald/30 bg-brand-emerald/5'
                    : 'border-bg-border bg-bg-card hover:border-brand-purple/40 transition-colors'
                }`}
              >
                <div className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div className="text-3xl">{isDone ? '✅' : challenge.emoji}</div>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${DIFFICULTY_COLORS[challenge.difficulty]}`}>
                        {challenge.difficulty}
                      </span>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${isDone ? 'bg-brand-emerald/20 text-brand-emerald' : 'bg-brand-amber/15 text-brand-amber'}`}>
                        +{challenge.xpReward}
                      </span>
                    </div>
                  </div>

                  <h3 className={`font-bold text-base mb-1 ${isDone ? 'text-brand-emerald' : 'text-white'}`}>
                    {challenge.title}
                  </h3>
                  <p className="text-sm text-slate-400 mb-4 leading-relaxed">{challenge.description}</p>

                  {isDone ? (
                    <div className="flex items-center gap-2 text-sm text-brand-emerald font-medium">
                      <CheckCircle2 size={15} /> Challenge Complete!
                    </div>
                  ) : (
                    <button
                      onClick={() => setActiveChallenge(challenge)}
                      className="w-full py-2.5 rounded-xl bg-brand-purple/15 border border-brand-purple/30 text-brand-purple text-sm font-semibold hover:bg-brand-purple/25 transition-colors flex items-center justify-center gap-1.5"
                    >
                      Start Challenge <ChevronRight size={14} />
                    </button>
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* All done banner */}
        {completedChallenges.length === challenges.length && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-8 text-center bg-gradient-to-br from-brand-amber/20 to-brand-purple/20 border border-brand-amber/30 rounded-2xl p-8"
          >
            <div className="text-5xl mb-3">🏆</div>
            <h3 className="text-2xl font-black text-white mb-2">All Challenges Done!</h3>
            <p className="text-slate-400 text-sm">You've earned all {totalXP} XP. You're a real builder!</p>
          </motion.div>
        )}
      </div>

      {/* Challenge modal */}
      <AnimatePresence>
        {activeChallenge && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => { setActiveChallenge(null); setShowHint(false) }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-bg-card border border-bg-border rounded-2xl p-6 max-w-md w-full"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="text-3xl">{activeChallenge.emoji}</div>
                <span className={`text-xs px-2.5 py-1 rounded-full border font-medium ${DIFFICULTY_COLORS[activeChallenge.difficulty]}`}>
                  {activeChallenge.difficulty}
                </span>
              </div>

              <h3 className="text-xl font-black text-white mb-1">{activeChallenge.title}</h3>
              <p className="text-slate-400 text-sm mb-4">{activeChallenge.description}</p>

              {/* Hint */}
              {showHint && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-brand-amber/10 border border-brand-amber/25 rounded-xl p-3 mb-4"
                >
                  <div className="text-xs font-bold text-brand-amber mb-1 uppercase tracking-wide">Hint</div>
                  <p className="text-sm text-slate-300">{activeChallenge.hint}</p>
                </motion.div>
              )}

              <div className="flex flex-col gap-3">
                {currentProject && (
                  <button
                    onClick={() => { setActiveChallenge(null); goToEditor() }}
                    className="flex items-center justify-center gap-2 py-3 rounded-xl bg-bg-primary border border-bg-border text-sm text-slate-300 hover:border-brand-purple/40 hover:text-white transition-all"
                  >
                    <Code2 size={14} /> Open Editor to Complete
                  </button>
                )}

                {!showHint && (
                  <button
                    onClick={() => setShowHint(true)}
                    className="py-2.5 rounded-xl border border-brand-amber/30 text-brand-amber text-sm font-medium hover:bg-brand-amber/10 transition-colors"
                  >
                    Show Hint 💡
                  </button>
                )}

                <button
                  onClick={() => handleComplete(activeChallenge)}
                  disabled={completing}
                  className="py-3 rounded-xl bg-brand-emerald text-white text-sm font-bold hover:bg-emerald-400 transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
                >
                  {completing ? (
                    <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                  ) : (
                    <><CheckCircle2 size={15} /> Mark as Complete (+{activeChallenge.xpReward} XP)</>
                  )}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

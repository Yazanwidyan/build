import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useUserStore = create(
  persist(
    (set, get) => ({
      xp: 0,
      level: 1,
      isFirstTime: true,
      completedChallenges: [],
      completedLessons: [],
      currentLessonIndex: 0,

      addXP: (amount) => set((s) => {
        const newXP = s.xp + amount
        const newLevel = Math.floor(newXP / 100) + 1
        return { xp: newXP, level: newLevel }
      }),

      completeChallenge: (id, xpReward) => set((s) => {
        if (s.completedChallenges.includes(id)) return {}
        const newXP = s.xp + xpReward
        return {
          completedChallenges: [...s.completedChallenges, id],
          xp: newXP,
          level: Math.floor(newXP / 100) + 1,
        }
      }),

      completeLesson: (id, xpReward) => set((s) => {
        if (s.completedLessons.includes(id)) return {}
        const newXP = s.xp + xpReward
        return {
          completedLessons: [...s.completedLessons, id],
          xp: newXP,
          level: Math.floor(newXP / 100) + 1,
          currentLessonIndex: s.currentLessonIndex + 1,
        }
      }),

      setCurrentLessonIndex: (idx) => set({ currentLessonIndex: idx }),

      setIsFirstTime: (val) => set({ isFirstTime: val }),

      xpToNextLevel: () => {
        const { xp } = get()
        return 100 - (xp % 100)
      },

      xpProgress: () => {
        const { xp } = get()
        return (xp % 100) / 100
      },
    }),
    { name: 'helloBuildIt-user-v1' }
  )
)

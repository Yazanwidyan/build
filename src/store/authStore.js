import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      mode: 'guest', // 'guest' | 'user'

      login: (email, password) => {
        if (!email.trim() || !password.trim()) return { error: 'Please fill in all fields' }
        const user = {
          id: btoa(email.toLowerCase()),
          name: email.split('@')[0],
          email: email.toLowerCase(),
          initials: email[0].toUpperCase(),
        }
        set({ user, mode: 'user' })
        return { success: true }
      },

      signup: (name, email, password) => {
        if (!name.trim() || !email.trim() || !password.trim()) return { error: 'Please fill in all fields' }
        if (password.length < 6) return { error: 'Password must be at least 6 characters' }
        if (!email.includes('@')) return { error: 'Please enter a valid email' }
        const user = {
          id: btoa(email.toLowerCase()),
          name: name.trim(),
          email: email.toLowerCase(),
          initials: name.trim()[0].toUpperCase(),
        }
        set({ user, mode: 'user' })
        return { success: true }
      },

      logout: () => set({ user: null, mode: 'guest' }),
    }),
    { name: 'helloBuildIt-auth-v1' }
  )
)

import useStore from '../store/useStore.js'

export function useTheme() {
  const { theme, setTheme } = useStore()
  const isDark = theme === 'dark'

  const toggleTheme = () => setTheme(isDark ? 'light' : 'dark')

  return { theme, toggleTheme, isDark }
}

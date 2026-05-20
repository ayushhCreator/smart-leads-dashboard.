import { create } from 'zustand'

type Theme = 'light' | 'dark' | 'system'

interface ThemeState {
  theme: Theme
  setTheme: (theme: Theme) => void
  resolvedTheme: 'light' | 'dark'
  _setResolvedTheme: (t: 'light' | 'dark') => void
}

const getSystemTheme = (): 'light' | 'dark' =>
  window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'

const getStoredTheme = (): Theme => {
  try {
    return (localStorage.getItem('smart-leads-theme') as Theme) ?? 'system'
  } catch {
    return 'system'
  }
}

const resolveTheme = (theme: Theme): 'light' | 'dark' =>
  theme === 'system' ? getSystemTheme() : theme

const applyTheme = (resolved: 'light' | 'dark') => {
  if (resolved === 'dark') {
    document.documentElement.classList.add('dark')
  } else {
    document.documentElement.classList.remove('dark')
  }
}

const initialTheme = getStoredTheme()
const initialResolved = resolveTheme(initialTheme)
applyTheme(initialResolved)

export const useThemeStore = create<ThemeState>((set) => ({
  theme: initialTheme,
  resolvedTheme: initialResolved,

  setTheme: (theme) => {
    localStorage.setItem('smart-leads-theme', theme)
    const resolved = resolveTheme(theme)
    applyTheme(resolved)
    set({ theme, resolvedTheme: resolved })
  },

  _setResolvedTheme: (t) => {
    applyTheme(t)
    set({ resolvedTheme: t })
  },
}))

// Listen for system theme changes
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
  const { theme, _setResolvedTheme } = useThemeStore.getState()
  if (theme === 'system') {
    _setResolvedTheme(e.matches ? 'dark' : 'light')
  }
})

import { createContext, useContext, useEffect, useState } from 'react'

// ─────────────────────────────────────────
//  FinControl — ThemeContext
//  Provides dark/light theme to entire app
//  Colors: green #00c97a | blue #3b82f6 | black
// ─────────────────────────────────────────

const ThemeContext = createContext(null)

export function ThemeProvider({ children }) {
  // Read saved theme from localStorage, default to 'dark'
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('fc-theme') || 'dark'
  })

  // Every time theme changes:
  // 1. Apply data-theme to <html> so CSS variables switch
  // 2. Save choice to localStorage so it persists on reload
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('fc-theme', theme)
  }, [theme])

  // Toggle between dark and light
  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'))
  }

  // Set a specific theme directly
  const setDark  = () => setTheme('dark')
  const setLight = () => setTheme('light')

  const isDark  = theme === 'dark'
  const isLight = theme === 'light'

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setDark, setLight, isDark, isLight }}>
      {children}
    </ThemeContext.Provider>
  )
}

// ─── Custom hook ───────────────────────────
// Usage in any component:
//   const { theme, toggleTheme, isDark } = useTheme()
export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used inside <ThemeProvider>')
  }
  return context
}

export default ThemeContext

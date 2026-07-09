import { createContext, useContext, useEffect, useState } from 'react'

// ─────────────────────────────────────────
//  FinControl — AuthContext
//  Manages login state, JWT token, user info
//  Used by every protected page in the app
// ─────────────────────────────────────────

const AuthContext = createContext(null)

export function AuthProvider({ children }) {

  // Load user and token from localStorage on first render
  const [token, setToken] = useState(() => {
    return localStorage.getItem('fc-token') || null
  })

  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('fc-user')
    return saved ? JSON.parse(saved) : null
  })

  const [loading, setLoading] = useState(false)

  // ── login ──────────────────────────────
  // Call this after a successful API login response
  // Example: login(response.token, response.user)
  const login = (newToken, newUser) => {
    setToken(newToken)
    setUser(newUser)
    localStorage.setItem('fc-token', newToken)
    localStorage.setItem('fc-user', JSON.stringify(newUser))
  }

  // ── logout ─────────────────────────────
  // Clears everything from state and localStorage
  const logout = () => {
    setToken(null)
    setUser(null)
    localStorage.removeItem('fc-token')
    localStorage.removeItem('fc-user')
  }

  // ── updateUser ─────────────────────────
  // Call this when user updates their profile in Settings
  const updateUser = (updatedUser) => {
    setUser(updatedUser)
    localStorage.setItem('fc-user', JSON.stringify(updatedUser))
  }

  // ── isAuthenticated ────────────────────
  // true if token exists, false if not
  const isAuthenticated = !!token

  // ── isTokenExpired ─────────────────────
  // Decode JWT and check expiry date
  const isTokenExpired = () => {
    if (!token) return true
    try {
      const payload = JSON.parse(atob(token.split('.')[1]))
      const now = Math.floor(Date.now() / 1000)
      return payload.exp < now
    } catch {
      return true
    }
  }

  // ── Auto logout if token is expired ────
  useEffect(() => {
    if (token && isTokenExpired()) {
      logout()
    }
  }, [token])

  return (
    <AuthContext.Provider value={{
      token,
      user,
      loading,
      setLoading,
      login,
      logout,
      updateUser,
      isAuthenticated,
      isTokenExpired,
    }}>
      {children}
    </AuthContext.Provider>
  )
}

// ─── Custom hook ───────────────────────────
// Usage in any component:
//   const { user, login, logout, isAuthenticated } = useAuth()
export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used inside <AuthProvider>')
  }
  return context
}

export default AuthContext
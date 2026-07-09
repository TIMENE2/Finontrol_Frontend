import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import { AuthProvider, useAuth } from './context/AuthContext'
import { lazy, Suspense } from 'react'

// ── Pages already built ───────────────────
const LandingPage      = lazy(() => import('./pages/LandingPage'))
const LoginPage        = lazy(() => import('./pages/LoginPage'))
const RegisterPage     = lazy(() => import('./pages/RegisterPage'))
const DashboardPage    = lazy(() => import('./pages/DashboardPage'))
const TransactionsPage = lazy(() => import('./pages/TransactionsPage'))
const BudgetPage       = lazy(() => import('./pages/BudgetPage'))
const PredictionsPage  = lazy(() => import('./pages/PredictionsPage'))
const GoalsPage        = lazy(() => import('./pages/GoalsPage'))
const SettingsPage     = lazy(() => import('./pages/SettingsPage'))
const ReportsPage      = lazy(() => import('./pages/ReportsPage'))

// ── Pages not built yet ───────────────────
function ComingSoon({ name }) {
  return (
    <div style={{
      minHeight: '100vh', background: '#0d0f0e',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      gap: '16px', fontFamily: 'sans-serif',
    }}>
      <div style={{
        width: 52, height: 52, borderRadius: 14, background: '#00c97a',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none"
          stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2L2 7l10 5 10-5-10-5z"/>
          <path d="M2 17l10 5 10-5"/>
          <path d="M2 12l10 5 10-5"/>
        </svg>
      </div>
      <h2 style={{ color: '#eef2ef', fontWeight: 800, fontSize: '1.8rem' }}>
        Fin<span style={{ color: '#00c97a' }}>Control</span>
      </h2>
      <p style={{
        color: '#8a9e8f', fontSize: '0.9rem',
        background: '#161b17', border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: '10px', padding: '8px 20px',
      }}>
        Building: <strong style={{ color: '#00c97a' }}>{name}</strong>
      </p>
      <a href="/dashboard" style={{ color: '#00c97a', fontSize: '0.85rem' }}>
        ← Back to Dashboard
      </a>
    </div>
  )
}

// ── Page loader spinner ───────────────────
function Loader() {
  return (
    <div style={{
      minHeight: '100vh', background: '#0d0f0e',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <div style={{
        width: 40, height: 40,
        border: '3px solid rgba(0,201,122,0.2)',
        borderTopColor: '#00c97a', borderRadius: '50%',
        animation: 'spin 0.8s linear infinite',
      }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}

// ── Route guards ──────────────────────────
function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth()
  if (!isAuthenticated) return <Navigate to="/login" replace />
  return children
}

function PublicRoute({ children }) {
  const { isAuthenticated } = useAuth()
  if (isAuthenticated) return <Navigate to="/dashboard" replace />
  return children
}

// ── All routes ────────────────────────────
function AppRoutes() {
  return (
    <Suspense fallback={<Loader />}>
      <Routes>

        {/* Public pages */}
        <Route path="/" element={<LandingPage />} />

        <Route path="/login" element={
          <PublicRoute><LoginPage /></PublicRoute>
        } />

        <Route path="/register" element={
          <PublicRoute><RegisterPage /></PublicRoute>
        } />

        {/* Protected pages */}
        <Route path="/dashboard" element={
          <ProtectedRoute><DashboardPage /></ProtectedRoute>
        } />

        <Route path="/transactions" element={
          <ProtectedRoute><TransactionsPage /></ProtectedRoute>
        } />

        <Route path="/budget" element={
          <ProtectedRoute><BudgetPage /></ProtectedRoute>
        } />

        
        <Route path="/predictions" element={
          <ProtectedRoute><PredictionsPage /></ProtectedRoute>
        } />

        <Route path="/goals" element={
          <ProtectedRoute><GoalsPage /></ProtectedRoute>
        } />

        <Route path="/settings" element={
          <ProtectedRoute><SettingsPage/></ProtectedRoute>
        } />
        <Route path="/reports" element={
          <ProtectedRoute><ReportsPage /></ProtectedRoute>
        } />

        {/* 404 */}
        <Route path="*" element={
          <div style={{
            minHeight: '100vh', background: '#0d0f0e',
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
            fontFamily: 'sans-serif', gap: '12px',
          }}>
            <h1 style={{ color: '#00c97a', fontSize: '5rem', fontWeight: 800 }}>404</h1>
            <p style={{ color: '#8a9e8f' }}>Page not found</p>
            <a href="/" style={{ color: '#00c97a' }}>Go back home</a>
          </div>
        } />

      </Routes>
    </Suspense>
  )
}

// ── Root ──────────────────────────────────
export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  )
}
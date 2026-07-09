import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { useTheme } from '../context/ThemeContext'
import { useAuth } from '../context/AuthContext'
import { authAPI } from '../services/api' 

// ─────────────────────────────────────────
//  FinControl — LoginPage.jsx
//  Colors: green #00c97a | blue #3b82f6 | black
//  Built for degree defense — Cameroon 🇨🇲
// ─────────────────────────────────────────

// ── Logo ──────────────────────────────────
function Logo() {
  return (
    <Link to="/" style={{
      display: 'flex', alignItems: 'center', gap: '10px',
      fontFamily: 'var(--font-head)', fontSize: '1.25rem',
      fontWeight: 800, color: 'var(--text-1)', textDecoration: 'none',
    }}>
      <div style={{
        width: 34, height: 34, borderRadius: 9,
        background: 'var(--fc-green)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
          stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2L2 7l10 5 10-5-10-5z"/>
          <path d="M2 17l10 5 10-5"/>
          <path d="M2 12l10 5 10-5"/>
        </svg>
      </div>
      <span style={{ color: 'var(--fc-blue)' }}>Fin</span><span style={{ color: 'var(--fc-green)' }}>Control</span>
    </Link>
  )
}

// ── Input Field ───────────────────────────
function InputField({ label, icon, type = 'text', placeholder, name, register, error, extra }) {
  const [show, setShow] = useState(false)
  const isPassword = type === 'password'
  const inputType = isPassword ? (show ? 'text' : 'password') : type

  return (
    <div style={{ marginBottom: '1.1rem' }}>
      <label style={{
        display: 'block', fontSize: '0.8rem',
        fontWeight: 500, color: 'var(--text-2)', marginBottom: '0.4rem',
      }}>{label}</label>
      <div style={{ position: 'relative' }}>
        {/* Left icon */}
        <span style={{
          position: 'absolute', left: 13, top: '50%',
          transform: 'translateY(-50%)',
          fontSize: '0.9rem', color: error ? 'var(--fc-red)' : 'var(--text-3)',
          pointerEvents: 'none',
          display: 'flex', alignItems: 'center'
        }}>{icon}</span>

        <input
          type={inputType}
          placeholder={placeholder}
          {...register(name)}
          style={{
            width: '100%',
            padding: '0.72rem 2.5rem 0.72rem 2.4rem',
            borderRadius: 'var(--r-sm)',
            border: `1px solid ${error ? 'var(--fc-red)' : 'var(--border-md)'}`,
            background: error ? 'var(--fc-red-soft)' : 'var(--input-bg)',
            color: 'var(--text-1)',
            fontFamily: 'var(--font-body)', fontSize: '0.9rem',
            outline: 'none',
            boxShadow: error ? '0 0 0 3px var(--fc-red-soft)' : 'none',
            transition: 'border-color var(--tr), box-shadow var(--tr)',
          }}
          onFocus={e => {
            if (!error) {
              e.target.style.borderColor = 'var(--fc-green)'
              e.target.style.boxShadow = '0 0 0 3px var(--fc-green-glow)'
            }
          }}
          onBlur={e => {
            if (!error) {
              e.target.style.borderColor = 'var(--border-md)'
              e.target.style.boxShadow = 'none'
            }
          }}
        />

        {/* Show/hide password toggle */}
        {isPassword && (
          <button type="button" onClick={() => setShow(!show)} style={{
            position: 'absolute', right: 12, top: '50%',
            transform: 'translateY(-50%)',
            background: 'none', border: 'none', cursor: 'pointer',
            color: 'var(--text-3)', fontSize: '0.85rem',
            transition: 'color var(--tr)',
            display: 'flex', alignItems: 'center'
          }}
          onMouseEnter={e => e.currentTarget.style.color = 'var(--fc-green)'}
          onMouseLeave={e => e.currentTarget.style.color = 'var(--text-3)'}
          >
            {show ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                <line x1="1" y1="1" x2="23" y2="23"></line>
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                <circle cx="12" cy="12" r="3"></circle>
              </svg>
            )}
          </button>
        )}
      </div>

      {/* Extra slot (e.g. forgot password link) */}
      {extra}

      {/* Error message */}
      {error && (
        <p style={{
          fontSize: '0.75rem', color: 'var(--fc-red)',
          marginTop: '0.35rem', display: 'flex',
          alignItems: 'center', gap: '5px',
        }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" y1="8" x2="12" y2="12"></line>
            <line x1="12" y1="16" x2="12.01" y2="16"></line>
          </svg>
          {error.message}
        </p>
      )}
    </div>
  )
}

// ── Left info panel ───────────────────────
function LeftPanel() {
  return (
    <div style={{
      background: 'var(--bg-2)',
      position: 'relative', overflow: 'hidden',
      display: 'flex', flexDirection: 'column',
      justifyContent: 'space-between',
      padding: '3.5rem',
      minHeight: '100%',
    }}>
      {/* Grid background */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
        backgroundSize: '40px 40px', opacity: 0.4, pointerEvents: 'none',
      }} />

      {/* Glow */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse 65% 50% at 30% 50%, rgba(0,201,122,0.10) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Top content */}
      <div style={{ position: 'relative' }}>
        <div className="fc-live-badge" style={{ marginBottom: '1.5rem', width: 'fit-content', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <div className="fc-live-dot" />
          <span>Cameroon's #1 Finance App</span>
          <svg width="14" height="10" viewBox="0 0 3 2">
            <rect width="1" height="2" fill="#007a5e"/>
            <rect x="1" width="1" height="2" fill="#ce1126"/>
            <rect x="2" width="1" height="2" fill="#fcd116"/>
            <polygon points="1.5,0.8 1.58,1.05 1.8,1.05 1.62,1.2 1.68,1.45 1.5,1.3 1.32,1.45 1.38,1.2 1.2,1.05 1.42,1.05" fill="#fcd116"/>
          </svg>
        </div>

        <h2 style={{
          fontFamily: 'var(--font-head)',
          fontSize: 'clamp(1.8rem, 3vw, 2.6rem)',
          fontWeight: 800, lineHeight: 1.1,
          color: 'var(--text-1)', marginBottom: '1rem',
        }}>
          Your Money,<br />
          <span style={{ color: 'var(--fc-green)' }}>Your Control.</span>
        </h2>

        <p style={{
          fontSize: '0.95rem', color: 'var(--text-2)',
          lineHeight: 1.75, maxWidth: '340px',
          fontWeight: 300, marginBottom: '2rem',
        }}>
          Join 35+ Cameroonians who track spending,
          predict budgets, and build wealth — all in one platform.
        </p>

        {/* Stats */}
        <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
          {[
            { num: '35+', label: 'Active users' },
            { num: '92%',  label: 'Prediction accuracy' },
            { num: 'XAF 6.5M', label: 'Money managed' },
          ].map(s => (
            <div key={s.num}>
              <strong style={{
                display: 'block',
                fontFamily: 'var(--font-head)',
                fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-1)',
              }}>{s.num}</strong>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-2)' }}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom: mini dashboard preview */}
      <div style={{
        position: 'relative',
        background: 'var(--card)',
        border: '1px solid var(--border-md)',
        borderRadius: 'var(--r-md)',
        padding: '1.2rem 1.4rem',
        marginTop: '2.5rem',
      }}>
        <p style={{
          fontSize: '0.68rem', fontWeight: 500,
          textTransform: 'uppercase', letterSpacing: '0.08em',
          color: 'var(--text-3)', marginBottom: '0.9rem',
        }}>This month's spending</p>

        {[
          { label: 'Food & Groceries', pct: 72, color: 'var(--fc-green)' },
          { label: 'Transport',        pct: 45, color: 'var(--fc-blue)' },
          { label: 'Utilities',        pct: 28, color: '#a855f7' },
          { label: 'Entertainment',    pct: 18, color: '#ec4899' },
        ].map(item => (
          <div key={item.label} style={{
            display: 'flex', alignItems: 'center',
            justifyContent: 'space-between', marginBottom: '0.65rem',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{
                width: 8, height: 8, borderRadius: '50%',
                background: item.color, flexShrink: 0,
              }} />
              <span style={{ fontSize: '0.78rem', color: 'var(--text-2)' }}>{item.label}</span>
            </div>
            <div style={{ flex: 1, margin: '0 12px', height: 4, background: 'var(--bg-3)', borderRadius: 99, overflow: 'hidden' }}>
              <div style={{ width: `${item.pct}%`, height: '100%', background: item.color, borderRadius: 99 }} />
            </div>
            <span style={{ fontSize: '0.78rem', fontWeight: 500, color: 'var(--text-1)' }}>
              {item.pct}%
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Forgot Password Modal ─────────────────
function ForgotModal({ onClose }) {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSend = async (e) => {
    e.preventDefault()
    if (!email) return
    setLoading(true)
    // Simulate API call — replace with: await authAPI.forgotPassword(email)
    await new Promise(r => setTimeout(r, 1500))
    setLoading(false)
    setSent(true)
  }

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 200,
      background: 'rgba(0,0,0,0.6)',
      backdropFilter: 'blur(4px)',
      display: 'flex', alignItems: 'center',
      justifyContent: 'center', padding: '2rem',
    }}
    onClick={e => e.target === e.currentTarget && onClose()}
    >
      <div style={{
        background: 'var(--card)',
        border: '1px solid var(--border-md)',
        borderRadius: 'var(--r-lg)',
        padding: '2rem', width: '100%',
        maxWidth: '400px',
        boxShadow: 'var(--shadow-lg)',
        animation: 'fc-modal-in 0.3s cubic-bezier(0.34,1.56,0.64,1) both',
        position: 'relative',
      }}>
        <button onClick={onClose} style={{
          position: 'absolute', top: '1.2rem', right: '1.2rem',
          background: 'none', border: 'none', cursor: 'pointer',
          color: 'var(--text-2)', fontSize: '1.1rem',
        }}>✕</button>

        <div style={{
          width: 44, height: 44, borderRadius: 12,
          background: 'var(--fc-green-soft)',
          border: '1px solid var(--fc-green-border)',
          display: 'flex', alignItems: 'center',
          justifyContent: 'center', marginBottom: '1rem', color: 'var(--fc-green)'
        }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"></path>
          </svg>
        </div>

        {!sent ? (
          <>
            <h3 style={{
              fontFamily: 'var(--font-head)', fontSize: '1.25rem',
              fontWeight: 700, color: 'var(--text-1)', marginBottom: '0.4rem',
            }}>Reset your password</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-2)', marginBottom: '1.5rem', lineHeight: 1.55 }}>
              Enter your email and we'll send you a link to reset your password.
            </p>
            <form onSubmit={handleSend}>
              <div style={{ position: 'relative', marginBottom: '1rem' }}>
                <span style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-3)', display: 'flex', alignItems: 'center' }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2 v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                </span>
                <input
                  type="email" value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="you@example.com" required
                  style={{
                    width: '100%', padding: '0.72rem 1rem 0.72rem 2.4rem',
                    borderRadius: 'var(--r-sm)',
                    border: '1px solid var(--border-md)',
                    background: 'var(--input-bg)',
                    color: 'var(--text-1)',
                    fontFamily: 'var(--font-body)', fontSize: '0.9rem', outline: 'none',
                  }}
                />
              </div>
              <button type="submit" disabled={loading} className="btn btn-green" style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                {loading ? 'Sending...' : 'Send Reset Link'}
              </button>
            </form>
          </>
        ) : (
          <div style={{ textAlign: 'center', padding: '1rem 0' }}>
            <div style={{ color: 'var(--fc-green)', display: 'flex', justifyContent: 'center', marginBottom: '0.75rem' }}>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14.01 9 11.01"></polyline>
              </svg>
            </div>
            <p style={{ fontWeight: 600, color: 'var(--text-1)', marginBottom: '0.3rem' }}>Check your inbox!</p>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-2)' }}>
              A reset link has been sent to your email address.
            </p>
            <button onClick={onClose} className="btn btn-outline btn-sm" style={{ marginTop: '1.25rem' }}>
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

// ─────────────────────────────────────────
//  MAIN LOGIN PAGE
// ─────────────────────────────────────────
export default function LoginPage() {
  const { isDark, toggleTheme } = useTheme()
  const { login } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [serverError, setServerError] = useState('')
  const [showForgot, setShowForgot] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm()

  // ── Submit handler ─────────────────────
 const onSubmit = async (data) => {
    setLoading(true)
    setServerError('')
    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email:    data.email,
          password: data.password,
        }),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || 'Invalid email or password')
      }

      login(result.token, result.user)
      navigate('/dashboard')

    } catch (err) {
      setServerError(err.message || 'Invalid email or password. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--bg)',
      fontFamily: 'var(--font-body)',
    }}>

      {/* ── Top bar ── */}
      <header style={{
        position: 'sticky', top: 0, zIndex: 10,
        height: 62,
        background: 'var(--bg-2)',
        borderBottom: '1px solid var(--border)',
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 2rem',
        transition: 'background var(--tr)',
      }}>
        <Logo />
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Link to="/" style={{
            fontSize: '0.85rem', color: 'var(--text-2)',
            textDecoration: 'none', transition: 'color var(--tr)',
            display: 'flex', alignItems: 'center', gap: '4px'
          }}
          onMouseEnter={e => e.target.style.color = 'var(--fc-green)'}
          onMouseLeave={e => e.target.style.color = 'var(--text-2)'}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
            Back to home
          </Link>
          <button className="fc-theme-btn" onClick={toggleTheme} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 32, height: 32, padding: 0 }}>
            {isDark ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="5"></circle>
                <line x1="12" y1="1" x2="12" y2="3"></line>
                <line x1="12" y1="21" x2="12" y2="23"></line>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                <line x1="1" y1="12" x2="3" y2="12"></line>
                <line x1="21" y1="12" x2="23" y2="12"></line>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
              </svg>
            )}
          </button>
        </div>
      </header>

      {/* ── Split layout ── */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        minHeight: 'calc(100vh - 62px)',
      }}>

        {/* Left panel — hidden on small screens */}
        <div style={{ display: 'grid' }} className="hide-mobile">
          <LeftPanel />
        </div>

        {/* Right: login form */}
        <div style={{
          display: 'flex', alignItems: 'center',
          justifyContent: 'center',
          padding: '3rem 2rem',
          background: 'var(--bg)',
        }}>
          <div style={{
            width: '100%', maxWidth: '420px',
            background: 'var(--card)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--r-lg)',
            padding: '2.5rem',
            boxShadow: 'var(--shadow-lg)',
            animation: 'fc-modal-in 0.4s cubic-bezier(0.34,1.56,0.64,1) both',
          }}>

            {/* Heading */}
            <h2 style={{
              fontFamily: 'var(--font-head)', fontSize: '1.6rem',
              fontWeight: 800, color: 'var(--text-1)', marginBottom: '0.4rem',
            }}>Welcome back</h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-2)', marginBottom: '1.75rem' }}>
              Sign in to your FinControl account to continue.
            </p>

            {/* Server error */}
            {serverError && (
              <div style={{
                background: 'var(--fc-red-soft)',
                border: '1px solid rgba(255,92,92,0.3)',
                borderRadius: 'var(--r-sm)',
                padding: '0.75rem 1rem',
                marginBottom: '1rem',
                fontSize: '0.85rem', color: 'var(--fc-red)',
                display: 'flex', alignItems: 'center', gap: '8px',
              }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
                  <line x1="12" y1="9" x2="12" y2="13"></line>
                  <line x1="12" y1="17" x2="12.01" y2="17"></line>
                </svg>
                {serverError}
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit(onSubmit)} noValidate>

              <InputField
                label="Email address"
                icon={
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2 v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                }
                type="email"
                name="email"
                placeholder="you@example.com"
                register={register}
                error={errors.email}
                {...register('email', {
                  required: 'Email is required',
                  pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email address' },
                })}
              />

              <InputField
                label="Password"
                icon={
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                  </svg>
                }
                type="password"
                name="password"
                placeholder="Your password"
                register={register}
                error={errors.password}
                extra={
                  <button type="button" onClick={() => setShowForgot(true)} style={{
                    float: 'right', marginTop: '4px',
                    background: 'none', border: 'none', cursor: 'pointer',
                    fontSize: '0.78rem', color: 'var(--fc-green)',
                    fontFamily: 'var(--font-body)',
                  }}>Forgot password?</button>
                }
                {...register('password', {
                  required: 'Password is required',
                  minLength: { value: 6, message: 'Password must be at least 6 characters' },
                })}
              />

              {/* Remember me */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1.25rem' }}>
                <input type="checkbox" id="remember"
                  {...register('remember')}
                  style={{ accentColor: 'var(--fc-green)', width: 15, height: 15 }}
                />
                <label htmlFor="remember" style={{ fontSize: '0.82rem', color: 'var(--text-2)' }}>
                  Keep me signed in for 30 days
                </label>
              </div>

              {/* Submit */}
              <button type="submit" disabled={loading} className="btn btn-green" style={{ width: '100%', marginBottom: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                {loading ? (
                  <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{
                      width: 16, height: 16,
                      border: '2px solid rgba(255,255,255,0.3)',
                      borderTopColor: '#fff',
                      borderRadius: '50%',
                      animation: 'fc-spin 0.7s linear infinite',
                      display: 'inline-block',
                    }} />
                    Signing in...
                  </span>
                ) : (
                  <>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                      <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                    </svg>
                    Sign In
                  </>
                )}
              </button>

              {/* Divider */}
              <div className="fc-divider"><span>or continue with</span></div>

              {/* Social buttons */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '1.25rem' }}>
                {[
                  { 
                    icon: (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12.24 10.285V13.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.866-3.577-7.866-8s3.536-8 7.866-8c2.46 0 4.105 1.025 5.047 1.926l2.427-2.334C17.955 2.192 15.34 1 12.24 1 6.033 1 1 6.033 1 12.24s5.033 11.24 11.24 11.24c6.478 0 10.793-4.537 10.793-10.997 0-.746-.08-1.32-.176-1.885H12.24z"/>
                      </svg>
                    ), 
                    label: 'Google' 
                  },
                  { 
                    icon: (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                      </svg>
                    ), 
                    label: 'Facebook' 
                  },
                ].map(s => (
                  <button key={s.label} type="button"
                    onClick={() => alert(`${s.label} login coming soon!`)}
                    style={{
                      padding: '0.68rem',
                      borderRadius: 'var(--r-xs)',
                      border: '1px solid var(--border-md)',
                      background: 'var(--input-bg)',
                      cursor: 'pointer',
                      display: 'flex', alignItems: 'center',
                      justifyContent: 'center', gap: '8px',
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.83rem', fontWeight: 500,
                      color: 'var(--text-1)',
                      transition: 'all var(--tr)',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--fc-green)'; e.currentTarget.style.color = 'var(--fc-green)' }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border-md)'; e.currentTarget.style.color = 'var(--text-1)' }}
                  >
                    {s.icon} {s.label}
                  </button>
                ))}
              </div>

              {/* Switch to register */}
              <p style={{ textAlign: 'center', fontSize: '0.83rem', color: 'var(--text-2)' }}>
                Don't have an account?{' '}
                <Link to="/register" style={{ color: 'var(--fc-green)', fontWeight: 500, textDecoration: 'none' }}>
                  Create one free
                </Link>
              </p>

            </form>
          </div>
        </div>
      </div>

      {/* Forgot password modal */}
      {showForgot && <ForgotModal onClose={() => setShowForgot(false)} />}

      {/* Spinner keyframe */}
      <style>{`
        @keyframes fc-spin { to { transform: rotate(360deg); } }
        .hide-mobile { display: grid; }
        @media (max-width: 768px) { .hide-mobile { display: none !important; } }
      `}</style>
    </div>
  )
}
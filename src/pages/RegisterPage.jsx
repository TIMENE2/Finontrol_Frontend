import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { useTheme } from '../context/ThemeContext'
import { useAuth } from '../context/AuthContext'

// ─────────────────────────────────────────
//  FinControl — RegisterPage.jsx
//  3-step registration form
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
      Fin<span style={{ color: 'var(--fc-green)' }}>Control</span>
    </Link>
  )
}

// ── Step indicator ────────────────────────
function StepIndicator({ current, steps }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0', marginBottom: '2rem' }}>
      {steps.map((s, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', flex: i < steps.length - 1 ? 1 : 'none' }}>
          {/* Circle */}
          <div style={{
            width: 32, height: 32, borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'var(--font-head)', fontSize: '0.8rem', fontWeight: 700,
            flexShrink: 0,
            background: i < current
              ? 'var(--fc-green)'
              : i === current
              ? 'var(--fc-blue)'
              : 'var(--bg-4)',
            color: i <= current ? '#fff' : 'var(--text-3)',
            border: i === current ? '2px solid var(--fc-blue)' : 'none',
            boxShadow: i === current ? '0 0 0 4px rgba(59,130,246,0.15)' : 'none',
            transition: 'all var(--tr)',
          }}>
            {i < current ? '✓' : i + 1}
          </div>
          {/* Label below */}
          <div style={{ position: 'relative' }}>
            <span style={{
              position: 'absolute', top: 36, left: '50%',
              transform: 'translateX(-50%)',
              fontSize: '0.65rem', whiteSpace: 'nowrap',
              color: i === current ? 'var(--fc-blue)' : 'var(--text-3)',
              fontWeight: i === current ? 600 : 400,
            }}>{s}</span>
          </div>
          {/* Line between steps */}
          {i < steps.length - 1 && (
            <div style={{
              flex: 1, height: 2, margin: '0 4px',
              background: i < current ? 'var(--fc-green)' : 'var(--bg-4)',
              transition: 'background var(--tr)',
            }} />
          )}
        </div>
      ))}
    </div>
  )
}

// ── Input field ───────────────────────────
function Field({ label, icon, type = 'text', placeholder, name, register, rules, error }) {
  const [show, setShow] = useState(false)
  const [isFocused, setIsFocused] = useState(false)
  const isPassword = type === 'password'
  
  return (
    <div style={{ marginBottom: '1rem' }}>
      <label style={{
        display: 'block', fontSize: '0.8rem',
        fontWeight: 500, color: 'var(--text-2)', marginBottom: '0.4rem',
      }}>{label}</label>
      <div style={{ position: 'relative' }}>
        <span style={{
          position: 'absolute', left: 13, top: '50%',
          transform: 'translateY(-50%)',
          fontSize: '0.9rem', color: error ? 'var(--fc-red)' : 'var(--text-3)',
          pointerEvents: 'none',
          zIndex: 2,
        }}>{icon}</span>
        <input
          type={isPassword ? (show ? 'text' : 'password') : type}
          placeholder={placeholder}
          {...register(name, rules)}
          onFocus={() => setIsFocused(true)}
          onBlur={(e) => {
            register(name, rules).onBlur(e); // Ensure react-hook-form native blur triggers
            setIsFocused(false);
          }}
          style={{
            width: '100%',
            padding: '0.72rem 2.5rem 0.72rem 2.4rem',
            borderRadius: 'var(--r-sm)',
            border: `1px solid ${
              error ? 'var(--fc-red)' : isFocused ? 'var(--fc-green)' : 'var(--border-md)'
            }`,
            background: error ? 'var(--fc-red-soft)' : 'var(--input-bg)',
            color: 'var(--text-1)',
            fontFamily: 'var(--font-body)', fontSize: '0.9rem', outline: 'none',
            boxShadow: (!error && isFocused) ? '0 0 0 3px var(--fc-green-glow)' : 'none',
            transition: 'border-color var(--tr), box-shadow var(--tr)',
          }}
        />
        {isPassword && (
          <button type="button" onClick={() => setShow(!show)} style={{
            position: 'absolute', right: 12, top: '50%',
            transform: 'translateY(-50%)',
            background: 'none', border: 'none', cursor: 'pointer',
            color: 'var(--text-3)', fontSize: '0.85rem',
            zIndex: 2,
          }}>{show ? '🙈' : '👁️'}</button>
        )}
      </div>
      {error && (
        <p style={{
          fontSize: '0.75rem', color: 'var(--fc-red)',
          marginTop: '0.3rem', display: 'flex', alignItems: 'center', gap: '4px',
        }}>⚠ {error.message}</p>
      )}
    </div>
  )
}

// ── Password strength meter ───────────────
function StrengthMeter({ password }) {
  if (!password) return null
  let score = 0
  if (password.length >= 8)           score++
  if (password.length >= 12)          score++
  if (/[A-Z]/.test(password))         score++
  if (/[0-9]/.test(password))         score++
  if (/[^A-Za-z0-9]/.test(password)) score++

  const levels = [
    { label: 'Too weak', color: 'var(--fc-red)',   width: '20%' },
    { label: 'Weak',     color: '#f97316',          width: '40%' },
    { label: 'Fair',     color: 'var(--fc-amber)',  width: '60%' },
    { label: 'Good',     color: 'var(--fc-blue)',   width: '80%' },
    { label: 'Strong',   color: 'var(--fc-green)',  width: '100%' },
  ]
  const lvl = levels[Math.min(score, 4)]

  return (
    <div style={{ marginTop: '6px', marginBottom: '4px' }}>
      <div style={{
        height: 3, background: 'var(--bg-4)',
        borderRadius: 99, overflow: 'hidden', marginBottom: '4px',
      }}>
        <div style={{
          height: '100%', width: lvl.width,
          background: lvl.color, borderRadius: 99,
          transition: 'width 0.4s ease, background 0.4s ease',
        }} />
      </div>
      <span style={{ fontSize: '0.72rem', color: lvl.color, fontWeight: 500 }}>
        {lvl.label}
      </span>
    </div>
  )
}

// ── Left Panel ────────────────────────────
function LeftPanel() {
  const benefits = [
    { icon: '📊', text: 'Track income & expenses in seconds' },
    { icon: '🤖', text: 'AI predicts your next month budget' },
    { icon: '🎯', text: 'Set and achieve savings goals' },
    { icon: '🔒', text: 'Bank-level security & encryption' },
    { icon: '🇨🇲', text: 'Built for Cameroon with XAF support' },
  ]
  return (
    <div style={{
      background: 'var(--bg-2)',
      position: 'relative', overflow: 'hidden',
      display: 'flex', flexDirection: 'column',
      justifyContent: 'center',
      padding: '3.5rem',
      minHeight: '100%',
    }}>
      {/* Grid bg */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
        backgroundSize: '40px 40px', opacity: 0.4, pointerEvents: 'none',
      }} />
      {/* Glow */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse 65% 50% at 30% 50%, rgba(59,130,246,0.10) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ position: 'relative' }}>
        {/* Blue live badge */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          background: 'rgba(59,130,246,0.08)',
          border: '1px solid rgba(59,130,246,0.25)',
          borderRadius: 'var(--r-pill)', padding: '0.35rem 0.9rem',
          fontSize: '0.75rem', fontWeight: 500, color: 'var(--fc-blue)',
          marginBottom: '1.5rem',
        }}>
          <div style={{
            width: 6, height: 6, borderRadius: '50%',
            background: 'var(--fc-blue)',
            animation: 'fc-blink 1.6s ease-in-out infinite',
          }} />
          Join 18,000+ Cameroonians 🇨🇲
        </div>

        <h2 style={{
          fontFamily: 'var(--font-head)',
          fontSize: 'clamp(1.8rem, 3vw, 2.5rem)',
          fontWeight: 800, lineHeight: 1.1,
          color: 'var(--text-1)', marginBottom: '1rem',
        }}>
          Start Managing<br />
          <span style={{ color: 'var(--fc-blue)' }}>Your Finances</span><br />
          <span style={{ color: 'var(--fc-green)' }}>For Free</span>
        </h2>

        <p style={{
          fontSize: '0.9rem', color: 'var(--text-2)',
          lineHeight: 1.7, maxWidth: '320px',
          fontWeight: 300, marginBottom: '2rem',
        }}>
          Everything you need to take control of your money
          — all in one smart platform.
        </p>

        {/* Benefits list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {benefits.map((b, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: '12px',
              padding: '0.75rem 1rem',
              background: 'var(--bg-3)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--r-sm)',
            }}>
              <span style={{ fontSize: '1.1rem' }}>{b.icon}</span>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-2)' }}>{b.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────
//  MAIN REGISTER PAGE
// ─────────────────────────────────────────
export default function RegisterPage() {
  const { isDark, toggleTheme } = useTheme()
  const { login } = useAuth()
  const navigate = useNavigate()

  const [step, setStep] = useState(0)
  const [loading, setLoading] = useState(false)
  const [serverError, setServerError] = useState('')
  const [isLinkHovered, setIsLinkHovered] = useState(false)

  const STEPS = ['Personal Info', 'Security', 'Confirm']

  const stepHeadings = [
    { h: 'Create your account',  s: 'Start managing your finances in minutes. Free forever.' },
    { h: 'Secure your account',  s: 'Choose a strong password to protect your finances.' },
    { h: 'Almost done!',          s: 'Review and agree to complete your account.' },
  ]

  const {
    register, handleSubmit, watch, trigger,
    formState: { errors },
  } = useForm({
    defaultValues: {
      firstName: '', lastName: '', email: '',
      phone: '', password: '', confirm: '',
      currency: 'XAF', terms: false, newsletter: false,
    },
  })

  const password = watch('password')

  // ── Move to next step after validating current fields ──
  const handleNext = async () => {
    let fields = []
    if (step === 0) fields = ['firstName', 'lastName', 'email']
    if (step === 1) fields = ['password', 'confirm']
    const ok = await trigger(fields)
    if (ok) setStep(s => s + 1)
  }

  // ── Final submit ───────────────────────
  const onSubmit = async (data) => {
    if (!data.terms) {
      setServerError('You must agree to the Terms of Service to continue.')
      return
    }
    setLoading(true)
    setServerError('')
    try {
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: data.firstName,
          lastName:  data.lastName,
          email:     data.email,
          password:  data.password,
          currency:  data.currency,
        }),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || 'Registration failed')
      }

      login(result.token, result.user)
      navigate('/dashboard')

    } catch (err) {
      setServerError(err.message || 'Something went wrong. Please try again.')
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

      {/* Top bar */}
      <header style={{
        position: 'sticky', top: 0, zIndex: 10, height: 62,
        background: 'var(--bg-2)',
        borderBottom: '1px solid var(--border)',
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', padding: '0 2rem',
      }}>
        <Logo />
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Link 
            to="/" 
            onMouseEnter={() => setIsLinkHovered(true)}
            onMouseLeave={() => setIsLinkHovered(false)}
            style={{
              fontSize: '0.85rem', 
              color: isLinkHovered ? 'var(--fc-green)' : 'var(--text-2)',
              textDecoration: 'none',
              transition: 'color var(--tr)',
            }}
          >← Back to home</Link>
          <button className="fc-theme-btn" onClick={toggleTheme}>
            {isDark ? '☀️' : '🌙'}
          </button>
        </div>
      </header>

      {/* Split layout */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        minHeight: 'calc(100vh - 62px)',
      }}>

        {/* Left panel */}
        <div className="hide-mobile">
          <LeftPanel />
        </div>

        {/* Right: form */}
        <div style={{
          display: 'flex', alignItems: 'center',
          justifyContent: 'center',
          padding: '3rem 2rem',
          background: 'var(--bg)',
        }}>
          <div style={{
            width: '100%', maxWidth: '440px',
            background: 'var(--card)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--r-lg)',
            padding: '2.5rem',
            boxShadow: 'var(--shadow-lg)',
            animation: 'fc-modal-in 0.4s cubic-bezier(0.34,1.56,0.64,1) both',
          }}>

            {/* Step indicator */}
            <StepIndicator current={step} steps={STEPS} />

            {/* Heading */}
            <h2 style={{
              fontFamily: 'var(--font-head)', fontSize: '1.5rem',
              fontWeight: 800, color: 'var(--text-1)',
              marginBottom: '0.35rem', marginTop: '1rem',
            }}>{stepHeadings[step].h}</h2>
            <p style={{
              fontSize: '0.85rem', color: 'var(--text-2)',
              marginBottom: '1.75rem',
            }}>{stepHeadings[step].s}</p>

            {/* Server error */}
            {serverError && (
              <div style={{
                background: 'var(--fc-red-soft)',
                border: '1px solid rgba(255,92,92,0.3)',
                borderRadius: 'var(--r-sm)',
                padding: '0.75rem 1rem', marginBottom: '1rem',
                fontSize: '0.85rem', color: 'var(--fc-red)',
              }}>
                ⚠️ {serverError}
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} noValidate>

              {/* ══ STEP 0: Personal info ══ */}
              {step === 0 && (
                <div>
                  {/* First + Last name row */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                    <Field
                      label="First name" icon="👤" name="firstName"
                      placeholder="Jean-Baptiste"
                      register={register}
                      rules={{ required: 'First name is required' }}
                      error={errors.firstName}
                    />
                    <Field
                      label="Last name" icon="👤" name="lastName"
                      placeholder="Essono"
                      register={register}
                      rules={{ required: 'Last name is required' }}
                      error={errors.lastName}
                    />
                  </div>
                  <Field
                    label="Email address" icon="✉️" type="email" name="email"
                    placeholder="you@example.com"
                    register={register}
                    rules={{
                      required: 'Email is required',
                      pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email' },
                    }}
                    error={errors.email}
                  />
                  <Field
                    label="Phone number (optional)" icon="📱" type="tel" name="phone"
                    placeholder="+237 6XX XXX XXX"
                    register={register}
                    rules={{}}
                    error={errors.phone}
                  />
                  <button type="button" onClick={handleNext} className="btn btn-green" style={{ width: '100%', marginTop: '0.5rem' }}>
                    Continue →
                  </button>
                </div>
              )}

              {/* ══ STEP 1: Security ══ */}
              {step === 1 && (
                <div>
                  <Field
                    label="Create a password" icon="🔒" type="password" name="password"
                    placeholder="At least 8 characters"
                    register={register}
                    rules={{
                      required: 'Password is required',
                      minLength: { value: 8, message: 'Password must be at least 8 characters' },
                    }}
                    error={errors.password}
                  />
                  <StrengthMeter password={password} />

                  <div style={{ marginTop: '1rem' }}>
                    <Field
                      label="Confirm password" icon="🔒" type="password" name="confirm"
                      placeholder="Repeat your password"
                      register={register}
                      rules={{
                        required: 'Please confirm your password',
                        validate: val => val === password || 'Passwords do not match',
                      }}
                      error={errors.confirm}
                    />
                  </div>

                  {/* Currency */}
                  <div style={{ marginBottom: '1rem' }}>
                    <label style={{
                      display: 'block', fontSize: '0.8rem',
                      fontWeight: 500, color: 'var(--text-2)', marginBottom: '0.4rem',
                    }}>Preferred currency</label>
                    <div style={{ position: 'relative' }}>
                      <span style={{
                        position: 'absolute', left: 13, top: '50%',
                        transform: 'translateY(-50%)', pointerEvents: 'none',
                      }}>🪙</span>
                      <select
                        {...register('currency')}
                        style={{
                          width: '100%',
                          padding: '0.72rem 1rem 0.72rem 2.4rem',
                          borderRadius: 'var(--r-sm)',
                          border: '1px solid var(--border-md)',
                          background: 'var(--input-bg)',
                          color: 'var(--text-1)',
                          fontFamily: 'var(--font-body)', fontSize: '0.9rem',
                          outline: 'none', appearance: 'none', cursor: 'pointer',
                        }}
                      >
                        <option value="XAF">XAF — Central African Franc 🇨🇲</option>
                        <option value="USD">USD — US Dollar 🇺🇸</option>
                        <option value="EUR">EUR — Euro 🇪🇺</option>
                        <option value="GBP">GBP — British Pound 🇬🇧</option>
                        <option value="NGN">NGN — Nigerian Naira 🇳🇬</option>
                      </select>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '10px', marginTop: '0.5rem' }}>
                    <button type="button" onClick={() => setStep(0)} className="btn btn-outline" style={{ flexShrink: 0 }}>
                      ← Back
                    </button>
                    <button type="button" onClick={handleNext} className="btn btn-green" style={{ flex: 1 }}>
                      Continue →
                    </button>
                  </div>
                </div>
              )}

              {/* ══ STEP 2: Confirm & submit ══ */}
              {step === 2 && (
                <div>
                  {/* Security notice */}
                  <div style={{
                    background: 'var(--fc-green-soft)',
                    border: '1px solid var(--fc-green-border)',
                    borderRadius: 'var(--r-sm)',
                    padding: '0.9rem 1.1rem', marginBottom: '1.25rem',
                    fontSize: '0.82rem', color: 'var(--text-2)', lineHeight: 1.6,
                  }}>
                    🔒 Your data is encrypted with AES-256 and never sold to third parties.
                    FinControl complies with Cameroon data protection regulations.
                  </div>

                  {/* Summary card */}
                  <div style={{
                    background: 'var(--bg-3)',
                    border: '1px solid var(--border)',
                    borderRadius: 'var(--r-sm)',
                    padding: '1rem 1.1rem', marginBottom: '1.25rem',
                  }}>
                    <p style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '0.6rem' }}>
                      Account summary
                    </p>
                    {[
                      { label: 'Name', value: `${watch('firstName')} ${watch('lastName')}` },
                      { label: 'Email', value: watch('email') },
                      { label: 'Currency', value: watch('currency') },
                    ].map(row => (
                      <div key={row.label} style={{
                        display: 'flex', justifyContent: 'space-between',
                        fontSize: '0.83rem', marginBottom: '0.4rem',
                      }}>
                        <span style={{ color: 'var(--text-3)' }}>{row.label}</span>
                        <span style={{ color: 'var(--text-1)', fontWeight: 500 }}>{row.value}</span>
                      </div>
                    ))}
                  </div>

                  {/* Terms checkbox */}
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '0.75rem' }}>
                    <input
                      type="checkbox" id="terms"
                      {...register('terms')}
                      style={{ accentColor: 'var(--fc-green)', width: 16, height: 16, marginTop: 2, flexShrink: 0 }}
                    />
                    <label htmlFor="terms" style={{ fontSize: '0.82rem', color: 'var(--text-2)', lineHeight: 1.5 }}>
                      I agree to the{' '}
                      <a href="#" style={{ color: 'var(--fc-green)', textDecoration: 'none' }}>Terms of Service</a>
                      {' '}and{' '}
                      <a href="#" style={{ color: 'var(--fc-green)', textDecoration: 'none' }}>Privacy Policy</a>
                    </label>
                  </div>

                  {/* Newsletter checkbox */}
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '1.25rem' }}>
                    <input
                      type="checkbox" id="newsletter"
                      {...register('newsletter')}
                      style={{ accentColor: 'var(--fc-green)', width: 16, height: 16, marginTop: 2, flexShrink: 0 }}
                    />
                    <label htmlFor="newsletter" style={{ fontSize: '0.82rem', color: 'var(--text-2)', lineHeight: 1.5 }}>
                      Send me weekly finance tips and updates (optional)
                    </label>
                  </div>

                  <div style={{ display: 'flex', gap: '10px' }}>
                    <button type="button" onClick={() => setStep(1)} className="btn btn-outline" style={{ flexShrink: 0 }}>
                      ← Back
                    </button>
                    <button type="submit" disabled={loading} className="btn btn-green" style={{ flex: 1 }}>
                      {loading ? (
                        <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                          <span style={{
                            width: 16, height: 16,
                            border: '2px solid rgba(255,255,255,0.3)',
                            borderTopColor: '#fff', borderRadius: '50%',
                            animation: 'fc-spin 0.7s linear infinite',
                            display: 'inline-block',
                          }} />
                          Creating account...
                        </span>
                      ) : '🚀 Create My Account'}
                    </button>
                  </div>
                </div>
              )}

            </form>

            {/* Switch to login */}
            <p style={{ textAlign: 'center', fontSize: '0.83rem', color: 'var(--text-2)', marginTop: '1.5rem' }}>
              Already have an account?{' '}
              <Link to="/login" style={{ color: 'var(--fc-green)', fontWeight: 500, textDecoration: 'none' }}>
                Sign in here
              </Link>
            </p>

          </div>
        </div>
      </div>

      <style>{`
        @keyframes fc-spin { to { transform: rotate(360deg); } }
        .hide-mobile { display: block; }
        @media (max-width: 768px) { .hide-mobile { display: none !important; } }
      `}</style>
    </div>
  )
}
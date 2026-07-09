import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  AreaChart, Area, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine, Legend,
} from 'recharts'
import { useTheme } from '../context/ThemeContext'
import { useAuth } from '../context/AuthContext'

// ─────────────────────────────────────────
//  FinControl — PredictionsPage.jsx
//  Connected to real backend linear regression
//  Colors: green #00c97a | blue #3b82f6 | black
//  Built for degree defense — Cameroon 🇨🇲
// ─────────────────────────────────────────

const GREEN = '#00c97a'
const BLUE  = '#3b82f6'
const RED   = '#ff5c5c'
const AMBER = '#f59e0b'

function fmt(n) { return 'XAF ' + Number(n || 0).toLocaleString() }

// ── Logo ──────────────────────────────────
function Logo() {
  return (
    <Link to="/" style={{
      display: 'flex', alignItems: 'center', gap: 10,
      fontFamily: 'var(--font-head)', fontSize: '1.2rem',
      fontWeight: 800, color: 'var(--text-1)', textDecoration: 'none',
    }}>
      <div style={{ width: 34, height: 34, borderRadius: 9, background: GREEN, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
        </svg>
      </div>
      Fin<span style={{ color: GREEN }}>Control</span>
    </Link>
  )
}

// ── Sidebar ───────────────────────────────
function Sidebar({ sideOpen }) {
  const { logout } = useAuth()
  const navigate = useNavigate()
  const links = [
    { icon: 'fa-gauge-high',             label: 'Dashboard',    to: '/dashboard' },
    { icon: 'fa-arrow-right-arrow-left', label: 'Transactions', to: '/transactions' },
    { icon: 'fa-chart-pie',              label: 'Budget',       to: '/budget' },
    { icon: 'fa-chart-line',             label: 'Predictions',  to: '/predictions' },
    { icon: 'fa-bullseye',               label: 'Goals',        to: '/goals' },
    { icon: 'fa-file-chart-column',      label: 'Reports',      to: '/reports' },
    { icon: 'fa-gear',                   label: 'Settings',     to: '/settings' },
  ]
  return (
    <aside style={{
      position: 'fixed', top: 0, left: sideOpen ? 0 : -250, width: 250, height: '100vh', zIndex: 50,
      background: 'var(--bg-2)', borderRight: '1px solid var(--border)',
      display: 'flex', flexDirection: 'column', transition: 'left var(--tr)', overflowY: 'auto',
    }}>
      <div style={{ height: 64, display: 'flex', alignItems: 'center', padding: '0 1.25rem', borderBottom: '1px solid var(--border)', flexShrink: 0 }}>
        <Logo />
      </div>
      <nav style={{ flex: 1, padding: '1rem 0.75rem', display: 'flex', flexDirection: 'column', gap: 4 }}>
        <p style={{ fontSize: '0.65rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-3)', padding: '0 0.5rem', marginBottom: '0.5rem' }}>Main Menu</p>
        {links.map(link => {
          const isActive = link.to === '/predictions'
          return (
            <Link key={link.to} to={link.to} style={{
              display: 'flex', alignItems: 'center', gap: 12, padding: '0.7rem 1rem',
              borderRadius: 'var(--r-sm)', fontSize: '0.875rem', fontWeight: 500,
              color: isActive ? GREEN : 'var(--text-2)',
              background: isActive ? 'var(--fc-green-soft)' : 'transparent',
              border: isActive ? '1px solid var(--fc-green-border)' : '1px solid transparent',
              textDecoration: 'none', transition: 'all var(--tr-fast)',
            }}
            onMouseEnter={e => { if (!isActive) { e.currentTarget.style.background = 'var(--bg-3)'; e.currentTarget.style.color = 'var(--text-1)' }}}
            onMouseLeave={e => { if (!isActive) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-2)' }}}
            >
              <i className={`fa-solid ${link.icon}`} style={{ width: 18, textAlign: 'center', fontSize: '0.95rem' }} />
              {link.label}
              {isActive && <div style={{ marginLeft: 'auto', width: 6, height: 6, borderRadius: '50%', background: GREEN }} />}
            </Link>
          )
        })}
      </nav>
      <div style={{ padding: '1rem 0.75rem', borderTop: '1px solid var(--border)', flexShrink: 0 }}>
        <button onClick={() => { logout(); navigate('/login') }} style={{
          display: 'flex', alignItems: 'center', gap: 10, width: '100%', padding: '0.7rem 1rem',
          borderRadius: 'var(--r-sm)', background: 'none', border: '1px solid transparent',
          cursor: 'pointer', color: 'var(--text-2)', fontSize: '0.875rem', fontWeight: 500, transition: 'all var(--tr-fast)',
        }}
        onMouseEnter={e => { e.currentTarget.style.background = 'var(--fc-red-soft)'; e.currentTarget.style.color = RED }}
        onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-2)' }}
        >
          <i className="fa-solid fa-right-from-bracket" style={{ width: 18, textAlign: 'center' }} /> Sign out
        </button>
      </div>
    </aside>
  )
}

// ── Topbar ────────────────────────────────
function Topbar({ onMenuToggle, user }) {
  const { isDark, toggleTheme } = useTheme()
  return (
    <header style={{
      position: 'fixed', top: 0, left: 250, right: 0, zIndex: 40, height: 64,
      background: 'var(--bg-2)', borderBottom: '1px solid var(--border)',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 1.75rem',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <button onClick={onMenuToggle} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-2)', fontSize: '1.1rem' }}>
          <i className="fa-solid fa-bars" />
        </button>
        <div>
          <h1 style={{ fontFamily: 'var(--font-head)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-1)', lineHeight: 1 }}>AI Budget Predictions</h1>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-3)', marginTop: 2 }}>Powered by Linear Regression</p>
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <button className="fc-theme-btn" onClick={toggleTheme}>
          <i className={`fa-solid ${isDark ? 'fa-sun' : 'fa-moon'}`} />
        </button>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8, background: 'var(--bg-3)',
          border: '1px solid var(--border)', borderRadius: 'var(--r-pill)',
          padding: '0.35rem 0.75rem 0.35rem 0.35rem',
        }}>
          <div style={{
            width: 28, height: 28, borderRadius: '50%',
            background: `linear-gradient(135deg,${GREEN},${BLUE})`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', fontFamily: 'var(--font-head)', fontSize: '0.7rem', fontWeight: 700,
          }}>{user?.firstName?.[0]}{user?.lastName?.[0]}</div>
          <span style={{ fontSize: '0.82rem', fontWeight: 500, color: 'var(--text-1)' }}>{user?.firstName}</span>
        </div>
      </div>
    </header>
  )
}

// ── Chart Tooltip ─────────────────────────
function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div style={{ background: 'var(--card)', border: '1px solid var(--border-md)', borderRadius: 'var(--r-sm)', padding: '0.75rem 1rem', boxShadow: 'var(--shadow-md)', fontSize: '0.8rem' }}>
      <p style={{ color: 'var(--text-2)', marginBottom: 6, fontWeight: 600 }}>{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color || p.stroke, marginBottom: 2 }}>
          {p.name}: {p.value ? fmt(p.value) : '—'}
        </p>
      ))}
    </div>
  )
}

// ─────────────────────────────────────────
//  MAIN PREDICTIONS PAGE
// ─────────────────────────────────────────
export default function PredictionsPage() {
  const { user } = useAuth()
  const [sideOpen, setSideOpen]         = useState(true)
  const [predictions, setPredictions]   = useState([])
  const [trend, setTrend]               = useState([])
  const [accuracy, setAccuracy]         = useState([])
  const [loading, setLoading]           = useState(true)
  const [monthsAnalyzed, setMonthsAnalyzed] = useState(0)
  const [notEnoughData, setNotEnoughData]   = useState(false)

  const token = localStorage.getItem('fc-token')

  // ── Load all prediction data ──────────
  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true)

        // Load predictions
        const predRes  = await fetch('http://localhost:5000/api/predictions', {
          headers: { Authorization: `Bearer ${token}` },
        })
        const predData = await predRes.json()

        if (predData.minRequired && predData.current < predData.minRequired) {
          setNotEnoughData(true)
          setMonthsAnalyzed(predData.current || 0)
        } else {
          setPredictions(predData.predictions || [])
          setMonthsAnalyzed(predData.monthsAnalyzed || 0)
        }

        // Load trend data
        const trendRes  = await fetch('http://localhost:5000/api/predictions/trend', {
          headers: { Authorization: `Bearer ${token}` },
        })
        const trendData = await trendRes.json()
        setTrend(trendData.trend || [])

        // Load accuracy data
        const accRes  = await fetch('http://localhost:5000/api/predictions/accuracy', {
          headers: { Authorization: `Bearer ${token}` },
        })
        const accData = await accRes.json()
        setAccuracy(accData.accuracy || [])

      } catch (err) {
        console.error('Failed to load predictions:', err)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const totalPredicted = predictions.reduce((s, p) => s + p.predicted, 0)
  const overBudget     = predictions.filter(p => p.status === 'over')
  const avgAccuracy    = accuracy.length > 0
    ? Math.round(accuracy.reduce((s, a) => s + a.accuracy, 0) / accuracy.length)
    : 0

  // Find "today" divider in trend chart
  const todayMonth = (() => {
    const d = new Date()
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
  })()

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', fontFamily: 'var(--font-body)' }}>
      <Sidebar sideOpen={sideOpen} />
      <Topbar onMenuToggle={() => setSideOpen(!sideOpen)} user={user} />

      <main style={{ marginLeft: sideOpen ? 250 : 0, paddingTop: 64, transition: 'margin-left var(--tr)' }}>
        <div style={{ padding: '2rem' }}>

          {/* ── PAGE HEADER ── */}
          <div style={{ marginBottom: '1.75rem' }}>
            <h2 style={{ fontFamily: 'var(--font-head)', fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-1)', marginBottom: 4 }}>AI Budget Predictions</h2>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-3)' }}>
              Based on {monthsAnalyzed} months of your spending data
            </p>
          </div>

          {loading ? (
            <div style={{ textAlign: 'center', padding: '5rem', color: 'var(--text-3)' }}>
              <i className="fa-solid fa-spinner fa-spin" style={{ fontSize: '2.5rem', color: GREEN, display: 'block', marginBottom: '1rem' }} />
              <p>Running prediction model...</p>
            </div>
          ) : notEnoughData ? (
            /* ── NOT ENOUGH DATA STATE ── */
            <div style={{
              background: 'var(--card)', border: '1px solid var(--border)',
              borderRadius: 'var(--r-lg)', padding: '3rem 2rem', textAlign: 'center',
            }}>
              <div style={{
                width: 72, height: 72, borderRadius: '50%',
                background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 1.5rem', fontSize: '1.8rem', color: BLUE,
              }}>
                <i className="fa-solid fa-brain" />
              </div>
              <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '1.3rem', fontWeight: 700, color: 'var(--text-1)', marginBottom: '0.75rem' }}>
                More data needed
              </h3>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-2)', maxWidth: 480, margin: '0 auto 1.5rem', lineHeight: 1.7 }}>
                The prediction engine needs at least <strong style={{ color: BLUE }}>3 months</strong> of transaction history to generate accurate forecasts. You currently have <strong style={{ color: GREEN }}>{monthsAnalyzed} month{monthsAnalyzed !== 1 ? 's' : ''}</strong> of data.
              </p>

              {/* Progress toward 3 months */}
              <div style={{ maxWidth: 360, margin: '0 auto 2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: '0.82rem', color: 'var(--text-2)' }}>
                  <span>Progress to predictions</span>
                  <span style={{ color: BLUE, fontWeight: 600 }}>{monthsAnalyzed}/3 months</span>
                </div>
                <div style={{ height: 10, background: 'var(--bg-4)', borderRadius: 99, overflow: 'hidden' }}>
                  <div style={{ width: `${(monthsAnalyzed / 3) * 100}%`, height: '100%', background: `linear-gradient(90deg,${BLUE},${GREEN})`, borderRadius: 99, transition: 'width 0.8s ease' }} />
                </div>
              </div>

              <Link to="/transactions" style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                padding: '0.75rem 2rem', borderRadius: 'var(--r-pill)',
                background: GREEN, color: '#fff', fontWeight: 600,
                fontSize: '0.9rem', textDecoration: 'none',
              }}>
                <i className="fa-solid fa-plus" /> Add Transactions
              </Link>
            </div>
          ) : (
            <>
              {/* ── KPI CARDS ── */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '1.25rem', marginBottom: '1.75rem' }}>
                {[
                  { icon: 'fa-brain',              bg: `linear-gradient(135deg,${GREEN},#00a863)`,  label: 'Predicted Spending',    value: fmt(totalPredicted),       sub: 'Next month estimate' },
                  { icon: 'fa-bullseye',            bg: `linear-gradient(135deg,${BLUE},#2563eb)`,  label: 'Model Accuracy',        value: `${avgAccuracy}%`,         sub: 'Avg over history' },
                  { icon: 'fa-triangle-exclamation',bg: `linear-gradient(135deg,${AMBER},#d97706)`, label: 'Categories at Risk',    value: overBudget.length,         sub: 'Predicted to overspend' },
                  { icon: 'fa-calendar-day',        bg: `linear-gradient(135deg,#a855f7,#7c3aed)`,  label: 'Months Analyzed',       value: monthsAnalyzed,            sub: 'Of transaction data' },
                ].map((k, i) => (
                  <div key={i} style={{
                    background: 'var(--card)', border: '1px solid var(--border)',
                    borderRadius: 'var(--r-md)', padding: '1.4rem', transition: 'all var(--tr)',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)' }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-2)', fontWeight: 500 }}>{k.label}</span>
                      <div style={{ width: 38, height: 38, borderRadius: 10, background: k.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <i className={`fa-solid ${k.icon}`} style={{ color: '#fff', fontSize: '0.95rem' }} />
                      </div>
                    </div>
                    <div style={{ fontFamily: 'var(--font-head)', fontSize: '1.45rem', fontWeight: 800, color: 'var(--text-1)', marginBottom: 4 }}>{k.value}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-3)' }}>{k.sub}</div>
                  </div>
                ))}
              </div>

              {/* ── OVERSPEND ALERT ── */}
              {overBudget.length > 0 && (
                <div style={{
                  background: 'rgba(255,92,92,0.08)', border: '1px solid rgba(255,92,92,0.25)',
                  borderRadius: 'var(--r-sm)', padding: '0.9rem 1.1rem', marginBottom: '1.75rem',
                  display: 'flex', alignItems: 'flex-start', gap: 12,
                }}>
                  <i className="fa-solid fa-triangle-exclamation" style={{ color: RED, fontSize: '1.1rem', marginTop: 1, flexShrink: 0 }} />
                  <div>
                    <p style={{ fontSize: '0.875rem', fontWeight: 600, color: RED, marginBottom: 4 }}>
                      Budget Alert — {overBudget.length} {overBudget.length === 1 ? 'category' : 'categories'} predicted to overspend
                    </p>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-2)' }}>
                      {overBudget.map(c => c.category).join(', ')} — consider reducing spending or adjusting your limits.
                    </p>
                  </div>
                </div>
              )}

              {/* ── FORECAST CHART ── */}
              <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 'var(--r-md)', padding: '1.5rem', marginBottom: '1.75rem' }}>
                <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '1rem', fontWeight: 700, color: 'var(--text-1)', marginBottom: '0.4rem' }}>Spending Forecast</h3>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-3)', marginBottom: '1.25rem' }}>
                  Solid line = actual data &nbsp;|&nbsp; Dashed line = AI prediction &nbsp;|&nbsp; Shaded area = confidence interval
                </p>
                <ResponsiveContainer width="100%" height={260}>
                  <AreaChart data={trend}>
                    <defs>
                      <linearGradient id="confGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%"  stopColor={BLUE} stopOpacity={0.15} />
                        <stop offset="95%" stopColor={BLUE} stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                    <XAxis dataKey="month" tick={{ fill: 'var(--text-3)', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: 'var(--text-3)', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => `${v/1000}K`} />
                    <Tooltip content={<ChartTooltip />} />
                    <Legend wrapperStyle={{ fontSize: 12, color: 'var(--text-2)' }} />
                    <Area type="monotone" dataKey="upper" name="Upper bound" stroke="none" fill="url(#confGrad)" legendType="none" />
                    <Area type="monotone" dataKey="lower" name="Lower bound" stroke="none" fill="var(--bg)" legendType="none" />
                    <Line type="monotone" dataKey="actual"    name="Actual"    stroke={GREEN} strokeWidth={2.5} dot={{ fill: GREEN, r: 4 }} connectNulls={false} />
                    <Line type="monotone" dataKey="predicted" name="Predicted" stroke={BLUE}  strokeWidth={2} strokeDasharray="6 3" dot={{ fill: BLUE, r: 4 }} connectNulls />
                    <ReferenceLine x={todayMonth} stroke="var(--border-md)" strokeDasharray="4 4" label={{ value: 'Today', fill: 'var(--text-3)', fontSize: 10 }} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* ── CATEGORY PREDICTIONS TABLE ── */}
              <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 'var(--r-md)', padding: '1.5rem', marginBottom: '1.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                  <div>
                    <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '1rem', fontWeight: 700, color: 'var(--text-1)', marginBottom: 2 }}>Category Breakdown</h3>
                    <p style={{ fontSize: '0.78rem', color: 'var(--text-3)' }}>Predicted spending vs limit for next month</p>
                  </div>
                  <Link to="/budget" style={{ fontSize: '0.8rem', color: GREEN, textDecoration: 'none', fontWeight: 500, display: 'flex', alignItems: 'center', gap: 5 }}>
                    Adjust Limits <i className="fa-solid fa-arrow-right" style={{ fontSize: '0.7rem' }} />
                  </Link>
                </div>

                {/* Table header */}
                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr', padding: '0.7rem 1rem', background: 'var(--bg-3)', borderRadius: 'var(--r-sm)', marginBottom: 4 }}>
                  {['Category', 'Last Month', 'Predicted', 'Budget Limit', 'Status'].map(h => (
                    <span key={h} style={{ fontSize: '0.7rem', fontWeight: 600, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.07em' }}>{h}</span>
                  ))}
                </div>

                {predictions.map((c, i) => {
                  const isOver      = c.status === 'over'
                  const isNear      = c.status === 'near'
                  const pct         = c.limit > 0 ? Math.min(Math.round((c.predicted / c.limit) * 100), 100) : 0
                  const barColor    = isOver ? RED : isNear ? AMBER : GREEN
                  const statusLabel = isOver ? 'Over budget' : isNear ? 'Near limit' : 'On track'
                  const statusColor = isOver ? RED : isNear ? AMBER : GREEN
                  const statusBg    = isOver ? 'var(--fc-red-soft)' : isNear ? 'var(--fc-amber-soft)' : 'var(--fc-green-soft)'

                  return (
                    <div key={c.category} style={{
                      display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr',
                      padding: '0.9rem 1rem', alignItems: 'center',
                      borderBottom: i < predictions.length - 1 ? '1px solid var(--border)' : 'none',
                      transition: 'background var(--tr-fast)',
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-3)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <div>
                          <p style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-1)', marginBottom: 2 }}>{c.category}</p>
                          <div style={{ width: 80, height: 4, background: 'var(--bg-4)', borderRadius: 99, overflow: 'hidden' }}>
                            <div style={{ width: `${pct}%`, height: '100%', background: barColor, borderRadius: 99 }} />
                          </div>
                        </div>
                      </div>
                      <span style={{ fontSize: '0.85rem', color: 'var(--text-2)' }}>{fmt(c.lastMonth)}</span>
                      <div>
                        <span style={{ fontSize: '0.875rem', fontWeight: 600, color: isOver ? RED : 'var(--text-1)' }}>{fmt(c.predicted)}</span>
                        <span style={{ display: 'block', fontSize: '0.7rem', marginTop: 1, color: c.change > 0 ? RED : GREEN }}>
                          <i className={`fa-solid ${c.change > 0 ? 'fa-arrow-trend-up' : 'fa-arrow-trend-down'}`} style={{ marginRight: 3 }} />
                          {Math.abs(c.change)}%
                        </span>
                      </div>
                      <span style={{ fontSize: '0.85rem', color: 'var(--text-2)' }}>{c.limit > 0 ? fmt(c.limit) : '—'}</span>
                      <span style={{
                        display: 'inline-flex', alignItems: 'center', gap: 5,
                        padding: '3px 10px', borderRadius: 'var(--r-pill)',
                        fontSize: '0.72rem', fontWeight: 600,
                        background: statusBg, color: statusColor,
                      }}>
                        <i className={`fa-solid ${isOver ? 'fa-triangle-exclamation' : isNear ? 'fa-circle-exclamation' : 'fa-circle-check'}`} style={{ fontSize: '0.6rem' }} />
                        {statusLabel}
                      </span>
                    </div>
                  )
                })}
              </div>

              {/* ── ACCURACY CHART + HOW IT WORKS ── */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.25rem' }}>

                {/* Accuracy chart */}
                {accuracy.length > 0 && (
                  <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 'var(--r-md)', padding: '1.5rem' }}>
                    <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '1rem', fontWeight: 700, color: 'var(--text-1)', marginBottom: '0.3rem' }}>Prediction Accuracy</h3>
                    <p style={{ fontSize: '0.78rem', color: 'var(--text-3)', marginBottom: '1.25rem' }}>How close predictions were to actual spending</p>
                    <ResponsiveContainer width="100%" height={180}>
                      <LineChart data={accuracy}>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                        <XAxis dataKey="month" tick={{ fill: 'var(--text-3)', fontSize: 11 }} axisLine={false} tickLine={false} />
                        <YAxis domain={[60, 100]} tick={{ fill: 'var(--text-3)', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} />
                        <Tooltip formatter={(v) => [`${v}%`, 'Accuracy']} contentStyle={{ background: 'var(--card)', border: '1px solid var(--border-md)', borderRadius: 8, fontSize: 12 }} />
                        <ReferenceLine y={90} stroke={GREEN} strokeDasharray="4 4" label={{ value: 'Target 90%', fill: GREEN, fontSize: 10 }} />
                        <Line type="monotone" dataKey="accuracy" name="Accuracy" stroke={BLUE} strokeWidth={2.5} dot={{ fill: BLUE, r: 4 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                )}

                {/* How it works */}
                <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 'var(--r-md)', padding: '1.5rem' }}>
                  <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '1rem', fontWeight: 700, color: 'var(--text-1)', marginBottom: '0.3rem' }}>How the Prediction Works</h3>
                  <p style={{ fontSize: '0.78rem', color: 'var(--text-3)', marginBottom: '1.25rem' }}>Technical overview</p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                    {[
                      { step: '01', icon: 'fa-database',   color: BLUE,     title: 'Data Collection',      desc: 'Transaction history is grouped by category and month.' },
                      { step: '02', icon: 'fa-gear',       color: AMBER,    title: 'Feature Engineering',  desc: 'Month index and spending totals are computed per category.' },
                      { step: '03', icon: 'fa-brain',      color: '#a855f7',title: 'Linear Regression',    desc: 'A regression line is fitted through past spending values to find the trend.' },
                      { step: '04', icon: 'fa-chart-line', color: GREEN,    title: 'Forecast Output',      desc: 'Next month value is predicted with confidence interval bounds.' },
                    ].map(s => (
                      <div key={s.step} style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                        <div style={{
                          width: 34, height: 34, borderRadius: 9, flexShrink: 0,
                          background: `${s.color}18`, border: `1px solid ${s.color}30`,
                          display: 'flex', alignItems: 'center', justifyContent: 'center', color: s.color,
                        }}>
                          <i className={`fa-solid ${s.icon}`} style={{ fontSize: '0.82rem' }} />
                        </div>
                        <div>
                          <p style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-1)', marginBottom: 2 }}>
                            <span style={{ color: s.color, marginRight: 6, fontFamily: 'var(--font-head)' }}>{s.step}</span>
                            {s.title}
                          </p>
                          <p style={{ fontSize: '0.75rem', color: 'var(--text-2)', lineHeight: 1.6 }}>{s.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </>
          )}
        </div>
      </main>

      <style>{`
        @media (max-width: 900px) {
          main { margin-left: 0 !important; }
          header { left: 0 !important; }
        }
      `}</style>
    </div>
  )
}
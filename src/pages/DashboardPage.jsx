import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  AreaChart, Area, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend,
} from 'recharts'
import { useTheme } from '../context/ThemeContext'
import { useAuth } from '../context/AuthContext'

// ─────────────────────────────────────────
//  FinControl — DashboardPage.jsx
//  Connected to real backend API
//  Colors: green #00c97a | blue #3b82f6 | black
//  Built for degree defense — Cameroon 🇨🇲
// ─────────────────────────────────────────

const GREEN = '#00c97a'
const BLUE  = '#3b82f6'
const RED   = '#ff5c5c'
const AMBER = '#f59e0b'

const CAT_COLORS = {
  Food: AMBER, Transport: BLUE, Utilities: '#a855f7',
  Entertainment: '#ec4899', Health: RED, Savings: GREEN,
  Income: GREEN, Other: '#64748b', Shopping: '#06b6d4',
  Education: '#f97316', Transfer: '#94a3b8',
}

function fmt(n) { return 'XAF ' + Math.abs(Number(n || 0)).toLocaleString() }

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
  const navigate   = useNavigate()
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
      position: 'fixed', top: 0, left: sideOpen ? 0 : -250,
      width: 250, height: '100vh', zIndex: 50,
      background: 'var(--bg-2)', borderRight: '1px solid var(--border)',
      display: 'flex', flexDirection: 'column',
      transition: 'left var(--tr)', overflowY: 'auto',
    }}>
      <div style={{ height: 64, display: 'flex', alignItems: 'center', padding: '0 1.25rem', borderBottom: '1px solid var(--border)', flexShrink: 0 }}>
        <Logo />
      </div>
      <nav style={{ flex: 1, padding: '1rem 0.75rem', display: 'flex', flexDirection: 'column', gap: 4 }}>
        <p style={{ fontSize: '0.65rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-3)', padding: '0 0.5rem', marginBottom: '0.5rem' }}>Main Menu</p>
        {links.map(link => {
          const isActive = link.to === '/dashboard'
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
          cursor: 'pointer', color: 'var(--text-2)', fontSize: '0.875rem', fontWeight: 500,
          transition: 'all var(--tr-fast)',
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
  const { logout } = useAuth()
  const navigate = useNavigate()
  const [dropOpen, setDropOpen] = useState(false)

  return (
    <header style={{
      position: 'fixed', top: 0, left: 250, right: 0, zIndex: 40, height: 64,
      background: 'var(--bg-2)', borderBottom: '1px solid var(--border)',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 1.75rem',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <button onClick={onMenuToggle} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-2)', fontSize: '1.1rem' }} className="sidebar-toggle">
          <i className="fa-solid fa-bars" />
        </button>
        <div>
          <h1 style={{ fontFamily: 'var(--font-head)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-1)', lineHeight: 1 }}>Dashboard</h1>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-3)', marginTop: 2 }}>Welcome back, {user?.firstName || 'User'}</p>
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <button className="fc-theme-btn" onClick={toggleTheme}>
          <i className={`fa-solid ${isDark ? 'fa-sun' : 'fa-moon'}`} />
        </button>
        <div style={{ position: 'relative' }}>
          <button onClick={() => setDropOpen(!dropOpen)} style={{
            display: 'flex', alignItems: 'center', gap: 8,
            background: 'var(--bg-3)', border: '1px solid var(--border)',
            borderRadius: 'var(--r-pill)', padding: '0.35rem 0.75rem 0.35rem 0.35rem', cursor: 'pointer',
          }}>
            <div style={{
              width: 30, height: 30, borderRadius: '50%',
              background: `linear-gradient(135deg,${GREEN},${BLUE})`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#fff', fontFamily: 'var(--font-head)', fontSize: '0.75rem', fontWeight: 700,
            }}>{user?.firstName?.[0]}{user?.lastName?.[0]}</div>
            <span style={{ fontSize: '0.82rem', fontWeight: 500, color: 'var(--text-1)' }}>{user?.firstName}</span>
            <i className="fa-solid fa-chevron-down" style={{ fontSize: '0.65rem', color: 'var(--text-3)' }} />
          </button>
          {dropOpen && (
            <div style={{
              position: 'absolute', top: '110%', right: 0,
              background: 'var(--card)', border: '1px solid var(--border-md)',
              borderRadius: 'var(--r-md)', padding: '0.5rem',
              minWidth: 180, boxShadow: 'var(--shadow-md)', zIndex: 50,
            }}>
              <Link to="/settings" onClick={() => setDropOpen(false)} style={{
                display: 'flex', alignItems: 'center', gap: 10, padding: '0.6rem 0.75rem',
                borderRadius: 'var(--r-xs)', fontSize: '0.85rem', color: 'var(--text-2)', textDecoration: 'none',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'var(--fc-green-soft)'; e.currentTarget.style.color = GREEN }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-2)' }}
              >
                <i className="fa-solid fa-gear" style={{ width: 16 }} /> Settings
              </Link>
              <div style={{ height: 1, background: 'var(--border)', margin: '0.4rem 0' }} />
              <button onClick={() => { logout(); navigate('/login') }} style={{
                display: 'flex', alignItems: 'center', gap: 10, width: '100%',
                padding: '0.6rem 0.75rem', borderRadius: 'var(--r-xs)',
                background: 'none', border: 'none', cursor: 'pointer',
                fontSize: '0.85rem', color: RED,
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--fc-red-soft)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <i className="fa-solid fa-right-from-bracket" style={{ width: 16 }} /> Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

// ── Custom Tooltip ────────────────────────
function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div style={{ background: 'var(--card)', border: '1px solid var(--border-md)', borderRadius: 'var(--r-sm)', padding: '0.75rem 1rem', boxShadow: 'var(--shadow-md)', fontSize: '0.8rem' }}>
      <p style={{ color: 'var(--text-2)', marginBottom: 6, fontWeight: 600 }}>{label}</p>
      {payload.map(p => (
        <p key={p.name} style={{ color: p.color, marginBottom: 2 }}>
          {p.name}: XAF {Number(p.value || 0).toLocaleString()}
        </p>
      ))}
    </div>
  )
}

// ─────────────────────────────────────────
//  MAIN DASHBOARD PAGE
// ─────────────────────────────────────────
export default function DashboardPage() {
  const { user } = useAuth()
  const [sideOpen, setSideOpen] = useState(true)
  const [data, setData]         = useState(null)
  const [loading, setLoading]   = useState(true)

  const token = localStorage.getItem('fc-token')

  // ── Load all dashboard data ───────────
  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true)
        const res    = await fetch('http://localhost:5000/api/dashboard', {
          headers: { Authorization: `Bearer ${token}` },
        })
        const result = await res.json()
        setData(result)
      } catch (err) {
        console.error('Failed to load dashboard:', err)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const kpis = data?.kpis || { balance: 0, income: 0, expenses: 0, savingsRate: 0 }
  const monthlyChart       = data?.monthlyChart       || []
  const categoryChart      = data?.categoryChart      || []
  const recentTransactions = data?.recentTransactions || []
  const budgetAlerts       = data?.budgetAlerts       || []

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', fontFamily: 'var(--font-body)' }}>
      <Sidebar sideOpen={sideOpen} />
      <Topbar onMenuToggle={() => setSideOpen(!sideOpen)} user={user} />

      <main style={{ marginLeft: sideOpen ? 250 : 0, paddingTop: 64, transition: 'margin-left var(--tr)', minHeight: '100vh' }}>
        <div style={{ padding: '2rem' }}>

          {loading ? (
            <div style={{ textAlign: 'center', padding: '5rem', color: 'var(--text-3)' }}>
              <i className="fa-solid fa-spinner fa-spin" style={{ fontSize: '2.5rem', color: GREEN, display: 'block', marginBottom: '1rem' }} />
              <p style={{ fontSize: '1rem' }}>Loading your dashboard...</p>
            </div>
          ) : (
            <>
              {/* ── KPI CARDS ── */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.25rem', marginBottom: '1.75rem' }}>
                {[
                  { icon: 'fa-wallet',            bg: `linear-gradient(135deg,${GREEN},#00a863)`,  label: 'Total Balance',  value: fmt(kpis.balance),      sub: 'Current month', up: kpis.balance >= 0 },
                  { icon: 'fa-arrow-down-to-line', bg: `linear-gradient(135deg,${BLUE},#2563eb)`,  label: 'Total Income',   value: fmt(kpis.income),       sub: 'This month', up: true },
                  { icon: 'fa-arrow-up-from-line', bg: `linear-gradient(135deg,${AMBER},#d97706)`, label: 'Total Expenses', value: fmt(kpis.expenses),     sub: 'This month', up: false },
                  { icon: 'fa-piggy-bank',         bg: `linear-gradient(135deg,#a855f7,#7c3aed)`, label: 'Savings Rate',   value: `${kpis.savingsRate}%`,  sub: 'Of income saved', up: kpis.savingsRate >= 20 },
                ].map((k, i) => (
                  <div key={i} style={{
                    background: 'var(--card)', border: '1px solid var(--border)',
                    borderRadius: 'var(--r-md)', padding: '1.4rem',
                    display: 'flex', flexDirection: 'column', gap: 12,
                    transition: 'all var(--tr)', cursor: 'default',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--border-md)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = 'translateY(0)' }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-2)', fontWeight: 500 }}>{k.label}</span>
                      <div style={{ width: 38, height: 38, borderRadius: 10, background: k.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <i className={`fa-solid ${k.icon}`} style={{ color: '#fff', fontSize: '0.95rem' }} />
                      </div>
                    </div>
                    <div>
                      <div style={{ fontFamily: 'var(--font-head)', fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-1)', marginBottom: 4 }}>{k.value}</div>
                      <div style={{ fontSize: '0.75rem', color: k.up ? GREEN : RED, display: 'flex', alignItems: 'center', gap: 5 }}>
                        <i className={`fa-solid ${k.up ? 'fa-arrow-trend-up' : 'fa-arrow-trend-down'}`} />
                        {k.sub}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* ── CHARTS ROW ── */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.25rem', marginBottom: '1.75rem' }}>

                {/* Income vs Expenses */}
                <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 'var(--r-md)', padding: '1.5rem' }}>
                  <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '1rem', fontWeight: 700, color: 'var(--text-1)', marginBottom: 2 }}>Income vs Expenses</h3>
                  <p style={{ fontSize: '0.78rem', color: 'var(--text-3)', marginBottom: '1.25rem' }}>Last 6 months — XAF</p>
                  {monthlyChart.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-3)', fontSize: '0.85rem' }}>
                      <i className="fa-solid fa-chart-line" style={{ fontSize: '2rem', display: 'block', marginBottom: '0.75rem', opacity: 0.3 }} />
                      Add transactions to see your chart
                    </div>
                  ) : (
                    <ResponsiveContainer width="100%" height={220}>
                      <AreaChart data={monthlyChart}>
                        <defs>
                          <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%"  stopColor={GREEN} stopOpacity={0.25} />
                            <stop offset="95%" stopColor={GREEN} stopOpacity={0} />
                          </linearGradient>
                          <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%"  stopColor={BLUE} stopOpacity={0.2} />
                            <stop offset="95%" stopColor={BLUE} stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                        <XAxis dataKey="month" tick={{ fill: 'var(--text-3)', fontSize: 11 }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fill: 'var(--text-3)', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => `${v/1000}K`} />
                        <Tooltip content={<ChartTooltip />} />
                        <Legend wrapperStyle={{ fontSize: 12, color: 'var(--text-2)' }} />
                        <Area type="monotone" dataKey="income"   name="Income"   stroke={GREEN} strokeWidth={2} fill="url(#incomeGrad)" />
                        <Area type="monotone" dataKey="expenses" name="Expenses" stroke={BLUE}  strokeWidth={2} fill="url(#expenseGrad)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  )}
                </div>

                {/* Spending by category */}
                <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 'var(--r-md)', padding: '1.5rem' }}>
                  <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '1rem', fontWeight: 700, color: 'var(--text-1)', marginBottom: 2 }}>Spending by Category</h3>
                  <p style={{ fontSize: '0.78rem', color: 'var(--text-3)', marginBottom: '1.25rem' }}>Current month breakdown</p>
                  {categoryChart.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-3)', fontSize: '0.85rem' }}>
                      <i className="fa-solid fa-chart-pie" style={{ fontSize: '2rem', display: 'block', marginBottom: '0.75rem', opacity: 0.3 }} />
                      Add expenses to see your breakdown
                    </div>
                  ) : (
                    <>
                      <ResponsiveContainer width="100%" height={180}>
                        <PieChart>
                          <Pie data={categoryChart} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                            {categoryChart.map((entry, i) => (
                              <Cell key={i} fill={CAT_COLORS[entry.name] || '#64748b'} />
                            ))}
                          </Pie>
                          <Tooltip formatter={(v) => [`XAF ${v.toLocaleString()}`, '']} contentStyle={{ background: 'var(--card)', border: '1px solid var(--border-md)', borderRadius: 8, fontSize: 12 }} />
                        </PieChart>
                      </ResponsiveContainer>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, marginTop: '0.5rem' }}>
                        {categoryChart.map(c => {
                          const total = categoryChart.reduce((s, x) => s + x.value, 0)
                          return (
                            <div key={c.name} style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                              <div style={{ width: 8, height: 8, borderRadius: '50%', background: CAT_COLORS[c.name] || '#64748b', flexShrink: 0 }} />
                              <span style={{ fontSize: '0.75rem', color: 'var(--text-2)' }}>{c.name}</span>
                              <span style={{ fontSize: '0.72rem', color: 'var(--text-3)', marginLeft: 'auto' }}>
                                {Math.round((c.value / total) * 100)}%
                              </span>
                            </div>
                          )
                        })}
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* ── BOTTOM ROW ── */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.25rem' }}>

                {/* Recent transactions */}
                <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 'var(--r-md)', padding: '1.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                    <div>
                      <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '1rem', fontWeight: 700, color: 'var(--text-1)', marginBottom: 2 }}>Recent Transactions</h3>
                      <p style={{ fontSize: '0.78rem', color: 'var(--text-3)' }}>Last 5 entries</p>
                    </div>
                    <Link to="/transactions" style={{ fontSize: '0.8rem', color: GREEN, textDecoration: 'none', fontWeight: 500, display: 'flex', alignItems: 'center', gap: 5 }}>
                      View all <i className="fa-solid fa-arrow-right" style={{ fontSize: '0.7rem' }} />
                    </Link>
                  </div>

                  {recentTransactions.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-3)', fontSize: '0.85rem' }}>
                      <i className="fa-solid fa-inbox" style={{ fontSize: '2rem', display: 'block', marginBottom: '0.75rem', opacity: 0.3 }} />
                      No transactions yet
                    </div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                      {recentTransactions.map(tx => (
                        <div key={tx._id} style={{
                          display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12,
                          padding: '0.65rem 0', borderBottom: '1px solid var(--border)',
                        }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                            <div style={{
                              width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                              background: tx.type === 'income' ? 'rgba(0,201,122,0.1)' : 'rgba(59,130,246,0.1)',
                              display: 'flex', alignItems: 'center', justifyContent: 'center',
                            }}>
                              <i className={`fa-solid ${tx.type === 'income' ? 'fa-arrow-down-to-line' : 'fa-arrow-up-from-line'}`}
                                style={{ fontSize: '0.85rem', color: tx.type === 'income' ? GREEN : BLUE }} />
                            </div>
                            <div>
                              <p style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-1)', marginBottom: 1 }}>{tx.description}</p>
                              <p style={{ fontSize: '0.72rem', color: 'var(--text-3)' }}>
                                {tx.category} · {new Date(tx.date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })}
                              </p>
                            </div>
                          </div>
                          <span style={{ fontFamily: 'var(--font-head)', fontSize: '0.88rem', fontWeight: 700, color: tx.type === 'income' ? GREEN : RED, whiteSpace: 'nowrap' }}>
                            {tx.type === 'income' ? '+' : '-'}{fmt(tx.amount)}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Budget alerts */}
                <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 'var(--r-md)', padding: '1.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                    <div>
                      <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '1rem', fontWeight: 700, color: 'var(--text-1)', marginBottom: 2 }}>Budget Overview</h3>
                      <p style={{ fontSize: '0.78rem', color: 'var(--text-3)' }}>This month — category limits</p>
                    </div>
                    <Link to="/budget" style={{ fontSize: '0.8rem', color: GREEN, textDecoration: 'none', fontWeight: 500, display: 'flex', alignItems: 'center', gap: 5 }}>
                      Manage <i className="fa-solid fa-arrow-right" style={{ fontSize: '0.7rem' }} />
                    </Link>
                  </div>

                  {budgetAlerts.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-3)', fontSize: '0.85rem' }}>
                      <i className="fa-solid fa-chart-pie" style={{ fontSize: '2rem', display: 'block', marginBottom: '0.75rem', opacity: 0.3 }} />
                      <p style={{ marginBottom: '1rem' }}>No budgets set yet</p>
                      <Link to="/budget" style={{ color: GREEN, fontWeight: 500, textDecoration: 'none', fontSize: '0.82rem' }}>
                        Set up budgets →
                      </Link>
                    </div>
                  ) : (
                    <>
                      {budgetAlerts.some(b => b.pct >= 100) && (
                        <div style={{
                          background: 'rgba(255,92,92,0.08)', border: '1px solid rgba(255,92,92,0.2)',
                          borderRadius: 'var(--r-sm)', padding: '0.7rem 1rem', marginBottom: '1.25rem',
                          display: 'flex', alignItems: 'center', gap: 10, fontSize: '0.82rem', color: RED,
                        }}>
                          <i className="fa-solid fa-triangle-exclamation" />
                          Some categories are over budget this month.
                        </div>
                      )}

                      {budgetAlerts.map(b => {
                        const color = b.pct >= 100 ? RED : b.pct >= 80 ? AMBER : GREEN
                        return (
                          <div key={b.category} style={{ marginBottom: '1rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                <div style={{ width: 8, height: 8, borderRadius: '50%', background: color }} />
                                <span style={{ fontSize: '0.85rem', color: 'var(--text-1)', fontWeight: 500 }}>{b.category}</span>
                              </div>
                              <span style={{ fontSize: '0.78rem', color, fontWeight: 600 }}>{b.pct}%</span>
                            </div>
                            <div style={{ height: 6, background: 'var(--bg-4)', borderRadius: 99, overflow: 'hidden' }}>
                              <div style={{ height: '100%', width: `${Math.min(b.pct, 100)}%`, background: color, borderRadius: 99, transition: 'width 0.8s ease' }} />
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4, fontSize: '0.72rem', color: 'var(--text-3)' }}>
                              <span>XAF {Number(b.spent).toLocaleString()} spent</span>
                              <span>Limit: XAF {Number(b.limit).toLocaleString()}</span>
                            </div>
                          </div>
                        )
                      })}
                    </>
                  )}

                  <Link to="/predictions" style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                    marginTop: '1rem', padding: '0.65rem',
                    background: 'var(--fc-green-soft)', border: '1px solid var(--fc-green-border)',
                    borderRadius: 'var(--r-sm)', fontSize: '0.82rem', color: GREEN,
                    fontWeight: 500, textDecoration: 'none', transition: 'all var(--tr)',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,201,122,0.15)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'var(--fc-green-soft)'}
                  >
                    <i className="fa-solid fa-brain" /> View AI Budget Predictions
                  </Link>
                </div>

              </div>
            </>
          )}
        </div>
      </main>

      <style>{`
        @media (max-width: 900px) {
          main { margin-left: 0 !important; }
          .sidebar-toggle { display: flex !important; }
          header { left: 0 !important; }
        }
      `}</style>
    </div>
  )
}
import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { useTheme } from '../context/ThemeContext'
import { useAuth } from '../context/AuthContext'

// ─────────────────────────────────────────
//  FinControl — BudgetPage.jsx
//  Connected to real backend API
//  Colors: green #00c97a | blue #3b82f6 | black
//  Built for degree defense — Cameroon 🇨🇲
// ─────────────────────────────────────────

const GREEN = '#00c97a'
const BLUE  = '#3b82f6'
const RED   = '#ff5c5c'
const AMBER = '#f59e0b'

const CATEGORY_ICONS = {
  Food:          'fa-utensils',
  Transport:     'fa-car',
  Utilities:     'fa-bolt',
  Health:        'fa-heart-pulse',
  Entertainment: 'fa-film',
  Savings:       'fa-piggy-bank',
  Shopping:      'fa-bag-shopping',
  Education:     'fa-graduation-cap',
  Other:         'fa-tag',
}

const CATEGORY_COLORS = {
  Food:          AMBER,
  Transport:     BLUE,
  Utilities:     '#a855f7',
  Health:        RED,
  Entertainment: '#ec4899',
  Savings:       GREEN,
  Shopping:      '#06b6d4',
  Education:     '#f97316',
  Other:         '#94a3b8',
}

function fmt(n) { return 'XAF ' + Number(n).toLocaleString() }

function getStatus(pct) {
  if (pct >= 100) return { color: RED,   label: 'Over budget',  bg: 'var(--fc-red-soft)' }
  if (pct >= 80)  return { color: AMBER, label: 'Near limit',   bg: 'var(--fc-amber-soft)' }
  return               { color: GREEN,  label: 'On track',     bg: 'var(--fc-green-soft)' }
}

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
          const isActive = link.to === '/budget'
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
        <button onClick={onMenuToggle} className="sidebar-toggle" style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-2)', fontSize: '1.1rem', display: 'none' }}>
          <i className="fa-solid fa-bars" />
        </button>
        <div>
          <h1 style={{ fontFamily: 'var(--font-head)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-1)', lineHeight: 1 }}>Budget Manager</h1>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-3)', marginTop: 2 }}>Set limits and track spending by category</p>
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <button className="fc-theme-btn" onClick={toggleTheme}>
          <i className={`fa-solid ${isDark ? 'fa-sun' : 'fa-moon'}`} />
        </button>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          background: 'var(--bg-3)', border: '1px solid var(--border)',
          borderRadius: 'var(--r-pill)', padding: '0.35rem 0.75rem 0.35rem 0.35rem',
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

// ── Budget Modal ──────────────────────────
function BudgetModal({ budget, onClose, onSave, existingCategories }) {
  const isEdit = !!budget?._id
  const availableCategories = Object.keys(CATEGORY_ICONS).filter(
    c => isEdit ? true : !existingCategories.includes(c)
  )
  const [form, setForm] = useState({
    category: budget?.category || availableCategories[0] || 'Other',
    limit:    budget ? budget.limit : '',
  })
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.limit || isNaN(form.limit) || Number(form.limit) <= 0) e.limit = 'Enter a valid limit amount'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSave = async () => {
    if (!validate()) return
    setSaving(true)
    await onSave({ ...budget, ...form, limit: Number(form.limit) })
    setSaving(false)
  }

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 200,
      background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem',
    }} onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{
        background: 'var(--card)', border: '1px solid var(--border-md)',
        borderRadius: 'var(--r-lg)', padding: '2rem',
        width: '100%', maxWidth: 420, boxShadow: 'var(--shadow-lg)',
        animation: 'fc-modal-in 0.3s cubic-bezier(0.34,1.56,0.64,1) both',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 38, height: 38, borderRadius: 10,
              background: isEdit ? 'rgba(59,130,246,0.1)' : 'var(--fc-green-soft)',
              border: `1px solid ${isEdit ? 'rgba(59,130,246,0.25)' : 'var(--fc-green-border)'}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: isEdit ? BLUE : GREEN,
            }}>
              <i className={`fa-solid ${isEdit ? 'fa-pen' : 'fa-plus'}`} />
            </div>
            <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-1)' }}>
              {isEdit ? 'Edit Budget' : 'Add Budget Category'}
            </h3>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-2)', fontSize: '1.1rem' }}>
            <i className="fa-solid fa-xmark" />
          </button>
        </div>

        {!isEdit && (
          <div style={{ marginBottom: '1.25rem' }}>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 500, color: 'var(--text-2)', marginBottom: '0.5rem' }}>Category</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {availableCategories.map(cat => (
                <button key={cat} onClick={() => setForm(f => ({ ...f, category: cat }))} style={{
                  padding: '0.4rem 0.85rem', borderRadius: 'var(--r-pill)', cursor: 'pointer',
                  border: `1px solid ${form.category === cat ? CATEGORY_COLORS[cat] : 'var(--border-md)'}`,
                  background: form.category === cat ? `${CATEGORY_COLORS[cat]}18` : 'transparent',
                  color: form.category === cat ? CATEGORY_COLORS[cat] : 'var(--text-2)',
                  fontSize: '0.78rem', fontWeight: 500, transition: 'all var(--tr-fast)',
                  display: 'flex', alignItems: 'center', gap: 5,
                }}>
                  <i className={`fa-solid ${CATEGORY_ICONS[cat]}`} style={{ fontSize: '0.7rem' }} />
                  {cat}
                </button>
              ))}
            </div>
          </div>
        )}

        {isEdit && (
          <div style={{ marginBottom: '1.25rem', padding: '0.8rem 1rem', background: 'var(--bg-3)', border: '1px solid var(--border)', borderRadius: 'var(--r-sm)', display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 34, height: 34, borderRadius: 9, background: `${CATEGORY_COLORS[form.category]}18`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <i className={`fa-solid ${CATEGORY_ICONS[form.category]}`} style={{ color: CATEGORY_COLORS[form.category], fontSize: '0.9rem' }} />
            </div>
            <span style={{ fontWeight: 600, color: 'var(--text-1)', fontSize: '0.9rem' }}>{form.category}</span>
          </div>
        )}

        <div style={{ marginBottom: '1.25rem' }}>
          <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 500, color: 'var(--text-2)', marginBottom: '0.4rem' }}>
            Monthly Limit (XAF)
          </label>
          <div style={{ position: 'relative' }}>
            <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', fontSize: '0.8rem', color: 'var(--text-3)', fontWeight: 600 }}>XAF</span>
            <input
              type="number" value={form.limit} min="0"
              onChange={e => setForm(f => ({ ...f, limit: e.target.value }))}
              placeholder="e.g. 130000"
              style={{
                width: '100%', padding: '0.72rem 1rem 0.72rem 3rem',
                borderRadius: 'var(--r-sm)',
                border: `1px solid ${errors.limit ? RED : 'var(--border-md)'}`,
                background: 'var(--input-bg)', color: 'var(--text-1)',
                fontFamily: 'var(--font-body)', fontSize: '0.9rem', outline: 'none',
              }}
            />
          </div>
          {errors.limit && <p style={{ fontSize: '0.75rem', color: RED, marginTop: 3 }}><i className="fa-solid fa-circle-exclamation" /> {errors.limit}</p>}
          {form.limit && !errors.limit && (
            <p style={{ fontSize: '0.75rem', color: 'var(--text-3)', marginTop: 4 }}>
              <i className="fa-solid fa-circle-info" style={{ marginRight: 4 }} />
              Daily allowance: {fmt(Math.round(Number(form.limit) / 30))}
            </p>
          )}
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
          <button onClick={onClose} style={{
            flex: 1, padding: '0.75rem', borderRadius: 'var(--r-pill)',
            border: '1px solid var(--border-md)', background: 'transparent', cursor: 'pointer',
            fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: 'var(--text-2)',
          }}>Cancel</button>
          <button onClick={handleSave} disabled={saving} style={{
            flex: 2, padding: '0.75rem', borderRadius: 'var(--r-pill)',
            border: 'none', background: GREEN, cursor: 'pointer',
            fontFamily: 'var(--font-body)', fontSize: '0.9rem', fontWeight: 600, color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            opacity: saving ? 0.7 : 1,
          }}>
            {saving ? (
              <><i className="fa-solid fa-spinner fa-spin" /> Saving...</>
            ) : (
              <><i className={`fa-solid ${isEdit ? 'fa-floppy-disk' : 'fa-plus'}`} />
              {isEdit ? 'Save Changes' : 'Add Budget'}</>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

// ── Delete confirm ────────────────────────
function DeleteModal({ budget, onClose, onConfirm }) {
  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 200,
      background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem',
    }} onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{
        background: 'var(--card)', border: '1px solid var(--border-md)',
        borderRadius: 'var(--r-lg)', padding: '2rem', width: '100%', maxWidth: 360,
        textAlign: 'center', boxShadow: 'var(--shadow-lg)',
        animation: 'fc-modal-in 0.3s cubic-bezier(0.34,1.56,0.64,1) both',
      }}>
        <div style={{
          width: 52, height: 52, borderRadius: '50%', background: 'var(--fc-red-soft)',
          border: '1px solid rgba(255,92,92,0.25)', display: 'flex', alignItems: 'center',
          justifyContent: 'center', margin: '0 auto 1.25rem', color: RED, fontSize: '1.3rem',
        }}>
          <i className="fa-solid fa-trash" />
        </div>
        <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-1)', marginBottom: '0.5rem' }}>Remove Budget</h3>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-2)', marginBottom: '1.5rem', lineHeight: 1.6 }}>
          Remove the <strong style={{ color: 'var(--text-1)' }}>{budget?.category}</strong> budget? This will not delete your transactions.
        </p>
        <div style={{ display: 'flex', gap: 10 }}>
          <button onClick={onClose} style={{ flex: 1, padding: '0.75rem', borderRadius: 'var(--r-pill)', border: '1px solid var(--border-md)', background: 'transparent', cursor: 'pointer', fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: 'var(--text-2)' }}>Cancel</button>
          <button onClick={onConfirm} style={{ flex: 1, padding: '0.75rem', borderRadius: 'var(--r-pill)', border: 'none', background: RED, cursor: 'pointer', fontFamily: 'var(--font-body)', fontSize: '0.9rem', fontWeight: 600, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7 }}>
            <i className="fa-solid fa-trash" /> Remove
          </button>
        </div>
      </div>
    </div>
  )
}

// ── Budget card ───────────────────────────
function BudgetCard({ budget, onEdit, onDelete }) {
  const pct       = Math.min(Math.round((budget.spent / budget.limit) * 100), 100)
  const over      = budget.spent > budget.limit
  const status    = getStatus(pct)
  const remaining = budget.limit - budget.spent

  return (
    <div style={{
      background: 'var(--card)',
      border: `1px solid ${pct >= 100 ? 'rgba(255,92,92,0.25)' : pct >= 80 ? 'rgba(245,158,11,0.25)' : 'var(--border)'}`,
      borderRadius: 'var(--r-md)', padding: '1.5rem',
      transition: 'transform var(--tr), box-shadow var(--tr)',
      position: 'relative', overflow: 'hidden',
    }}
    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)' }}
    onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}
    >
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: status.color, borderRadius: '99px 99px 0 0' }} />
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1.1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 42, height: 42, borderRadius: 11,
            background: `${CATEGORY_COLORS[budget.category]}18`,
            border: `1px solid ${CATEGORY_COLORS[budget.category]}30`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <i className={`fa-solid ${CATEGORY_ICONS[budget.category]}`} style={{ color: CATEGORY_COLORS[budget.category], fontSize: '1rem' }} />
          </div>
          <div>
            <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-1)', marginBottom: 2 }}>{budget.category}</h3>
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: 4,
              fontSize: '0.68rem', fontWeight: 600, padding: '2px 8px',
              borderRadius: 'var(--r-pill)', background: status.bg, color: status.color,
            }}>
              <i className={`fa-solid ${pct >= 100 ? 'fa-triangle-exclamation' : pct >= 80 ? 'fa-circle-exclamation' : 'fa-circle-check'}`} style={{ fontSize: '0.6rem' }} />
              {status.label}
            </span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          <button onClick={() => onEdit(budget)} style={{
            width: 28, height: 28, borderRadius: 7, border: '1px solid var(--border-md)',
            background: 'var(--bg-3)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: BLUE,
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(59,130,246,0.1)'; e.currentTarget.style.borderColor = 'rgba(59,130,246,0.3)' }}
          onMouseLeave={e => { e.currentTarget.style.background = 'var(--bg-3)'; e.currentTarget.style.borderColor = 'var(--border-md)' }}
          title="Edit">
            <i className="fa-solid fa-pen" style={{ fontSize: '0.68rem' }} />
          </button>
          <button onClick={() => onDelete(budget)} style={{
            width: 28, height: 28, borderRadius: 7, border: '1px solid var(--border-md)',
            background: 'var(--bg-3)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: RED,
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'var(--fc-red-soft)'; e.currentTarget.style.borderColor = 'rgba(255,92,92,0.3)' }}
          onMouseLeave={e => { e.currentTarget.style.background = 'var(--bg-3)'; e.currentTarget.style.borderColor = 'var(--border-md)' }}
          title="Remove">
            <i className="fa-solid fa-trash" style={{ fontSize: '0.68rem' }} />
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
        <div>
          <p style={{ fontSize: '0.7rem', color: 'var(--text-3)', marginBottom: 2 }}>Spent</p>
          <p style={{ fontFamily: 'var(--font-head)', fontSize: '1.05rem', fontWeight: 700, color: over ? RED : 'var(--text-1)' }}>{fmt(budget.spent)}</p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <p style={{ fontSize: '0.7rem', color: 'var(--text-3)', marginBottom: 2 }}>Limit</p>
          <p style={{ fontFamily: 'var(--font-head)', fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-1)' }}>{fmt(budget.limit)}</p>
        </div>
      </div>

      <div style={{ marginBottom: '0.75rem' }}>
        <div style={{ height: 8, background: 'var(--bg-4)', borderRadius: 99, overflow: 'hidden' }}>
          <div style={{ height: '100%', width: `${pct}%`, borderRadius: 99, background: status.color, transition: 'width 0.8s ease' }} />
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: '0.72rem', color: over ? RED : 'var(--text-3)' }}>
          {over
            ? <><i className="fa-solid fa-triangle-exclamation" style={{ marginRight: 4 }} />Over by {fmt(Math.abs(remaining))}</>
            : <><i className="fa-solid fa-circle-info" style={{ marginRight: 4 }} />{fmt(remaining)} remaining</>
          }
        </span>
        <span style={{ fontFamily: 'var(--font-head)', fontSize: '1rem', fontWeight: 800, color: status.color }}>{pct}%</span>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────
//  MAIN BUDGET PAGE
// ─────────────────────────────────────────
export default function BudgetPage() {
  const { user } = useAuth()
  const [sideOpen, setSideOpen]         = useState(true)
  const [budgets, setBudgets]           = useState([])
  const [loading, setLoading]           = useState(true)
  const [addModal, setAddModal]         = useState(false)
  const [editBudget, setEditBudget]     = useState(null)
  const [deleteBudget, setDeleteBudget] = useState(null)

  const token = localStorage.getItem('fc-token')

  // Current month YYYY-MM
  const now   = new Date()
  const month = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`

  // ── Load budgets ──────────────────────
  const loadBudgets = async () => {
    try {
      setLoading(true)
      const res  = await fetch(`http://localhost:5000/api/budgets?month=${month}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await res.json()
      setBudgets(Array.isArray(data) ? data : [])
    } catch (err) {
      console.error('Failed to load budgets:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadBudgets() }, [])

  // ── Summary ───────────────────────────
  const totalLimit  = budgets.reduce((s, b) => s + b.limit, 0)
  const totalSpent  = budgets.reduce((s, b) => s + b.spent, 0)
  const totalPct    = totalLimit > 0 ? Math.round((totalSpent / totalLimit) * 100) : 0
  const overBudget  = budgets.filter(b => b.spent > b.limit).length
  const nearLimit   = budgets.filter(b => { const p = (b.spent / b.limit) * 100; return p >= 80 && p < 100 }).length

  const existingCategories = budgets.map(b => b.category)

  // ── Chart data ────────────────────────
  const chartData = budgets.map(b => ({
    name:  b.category,
    Spent: b.spent,
    Limit: b.limit,
    color: CATEGORY_COLORS[b.category],
  }))

  // ── Save (create or update) ───────────
  const handleSave = async (b) => {
    try {
      if (b._id) {
        const res     = await fetch(`http://localhost:5000/api/budgets/${b._id}`, {
          method:  'PUT',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
          body:    JSON.stringify({ limit: b.limit }),
        })
        const updated = await res.json()
        setBudgets(prev => prev.map(x => x._id === b._id ? updated : x))
      } else {
        const res     = await fetch('http://localhost:5000/api/budgets', {
          method:  'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
          body:    JSON.stringify({ category: b.category, limit: b.limit, month }),
        })
        const created = await res.json()
        setBudgets(prev => [...prev, created])
      }
      setAddModal(false)
      setEditBudget(null)
    } catch (err) {
      console.error('Failed to save budget:', err)
    }
  }

  // ── Delete ────────────────────────────
  const handleDelete = async () => {
    try {
      await fetch(`http://localhost:5000/api/budgets/${deleteBudget._id}`, {
        method:  'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      })
      setBudgets(prev => prev.filter(b => b._id !== deleteBudget._id))
      setDeleteBudget(null)
    } catch (err) {
      console.error('Failed to delete budget:', err)
    }
  }

  const statusColor = totalPct >= 100 ? RED : totalPct >= 80 ? AMBER : GREEN

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', fontFamily: 'var(--font-body)' }}>
      <Sidebar sideOpen={sideOpen} />
      <Topbar onMenuToggle={() => setSideOpen(!sideOpen)} user={user} />

      <main style={{ marginLeft: sideOpen ? 250 : 0, paddingTop: 64, transition: 'margin-left var(--tr)' }}>
        <div style={{ padding: '2rem' }}>

          {/* ── PAGE HEADER ── */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: '1.75rem' }}>
            <div>
              <h2 style={{ fontFamily: 'var(--font-head)', fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-1)', marginBottom: 3 }}>Budget Manager</h2>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-3)' }}>{budgets.length} categories tracked this month</p>
            </div>
            <button onClick={() => setAddModal(true)} style={{
              padding: '0.55rem 1.25rem', borderRadius: 'var(--r-pill)',
              border: 'none', background: GREEN, cursor: 'pointer',
              fontFamily: 'var(--font-body)', fontSize: '0.875rem', fontWeight: 600,
              color: '#fff', display: 'flex', alignItems: 'center', gap: 8,
            }}>
              <i className="fa-solid fa-plus" /> Add Category
            </button>
          </div>

          {/* ── LOADING ── */}
          {loading ? (
            <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-3)' }}>
              <i className="fa-solid fa-spinner fa-spin" style={{ fontSize: '2rem', color: GREEN, display: 'block', marginBottom: '1rem' }} />
              <p>Loading budgets...</p>
            </div>
          ) : (
            <>
              {/* ── OVERVIEW CARD ── */}
              {budgets.length > 0 && (
                <div style={{
                  background: 'var(--card)', border: '1px solid var(--border)',
                  borderRadius: 'var(--r-md)', padding: '1.5rem', marginBottom: '1.75rem',
                }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                    <div>
                      <p style={{ fontSize: '0.78rem', color: 'var(--text-3)', marginBottom: 4 }}>Total monthly budget used</p>
                      <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
                        <span style={{ fontFamily: 'var(--font-head)', fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-1)' }}>{fmt(totalSpent)}</span>
                        <span style={{ fontSize: '0.9rem', color: 'var(--text-3)' }}>of {fmt(totalLimit)}</span>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
                      {[
                        { icon: 'fa-triangle-exclamation', color: RED,   label: 'Over budget', value: overBudget },
                        { icon: 'fa-circle-exclamation',   color: AMBER, label: 'Near limit',  value: nearLimit },
                        { icon: 'fa-circle-check',         color: GREEN, label: 'On track',    value: budgets.length - overBudget - nearLimit },
                      ].map(s => (
                        <div key={s.label} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <div style={{ width: 36, height: 36, borderRadius: 9, background: `${s.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <i className={`fa-solid ${s.icon}`} style={{ color: s.color, fontSize: '0.9rem' }} />
                          </div>
                          <div>
                            <p style={{ fontFamily: 'var(--font-head)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-1)', lineHeight: 1 }}>{s.value}</p>
                            <p style={{ fontSize: '0.72rem', color: 'var(--text-3)' }}>{s.label}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: 'var(--text-3)', marginBottom: 6 }}>
                      <span>Overall budget usage</span>
                      <span style={{ color: statusColor, fontWeight: 600 }}>{totalPct}%</span>
                    </div>
                    <div style={{ height: 10, background: 'var(--bg-4)', borderRadius: 99, overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${Math.min(totalPct, 100)}%`, background: statusColor, borderRadius: 99, transition: 'width 0.8s ease' }} />
                    </div>
                  </div>
                </div>
              )}

              {/* ── BAR CHART ── */}
              {budgets.length > 0 && (
                <div style={{
                  background: 'var(--card)', border: '1px solid var(--border)',
                  borderRadius: 'var(--r-md)', padding: '1.5rem', marginBottom: '1.75rem',
                }}>
                  <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '1rem', fontWeight: 700, color: 'var(--text-1)', marginBottom: '0.4rem' }}>Spent vs Limit by Category</h3>
                  <p style={{ fontSize: '0.78rem', color: 'var(--text-3)', marginBottom: '1.25rem' }}>Visual comparison for the current month</p>
                  <ResponsiveContainer width="100%" height={220}>
                    <BarChart data={chartData} barGap={4} barCategoryGap="30%">
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                      <XAxis dataKey="name" tick={{ fill: 'var(--text-3)', fontSize: 11 }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fill: 'var(--text-3)', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => `${v/1000}K`} />
                      <Tooltip formatter={(v) => [`XAF ${v.toLocaleString()}`, '']} contentStyle={{ background: 'var(--card)', border: '1px solid var(--border-md)', borderRadius: 8, fontSize: 12 }} />
                      <Bar dataKey="Limit" fill="var(--bg-4)" radius={[4,4,0,0]} />
                      <Bar dataKey="Spent" radius={[4,4,0,0]}>
                        {chartData.map((entry, i) => (
                          <Cell key={i} fill={getStatus(Math.round((entry.Spent / entry.Limit) * 100)).color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}

              {/* ── OVER BUDGET ALERT ── */}
              {overBudget > 0 && (
                <div style={{
                  background: 'var(--fc-red-soft)', border: '1px solid rgba(255,92,92,0.25)',
                  borderRadius: 'var(--r-sm)', padding: '0.85rem 1.1rem',
                  marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: 10,
                  fontSize: '0.85rem', color: RED,
                }}>
                  <i className="fa-solid fa-triangle-exclamation" />
                  <strong>{overBudget} {overBudget === 1 ? 'category is' : 'categories are'} over budget.</strong>
                  &nbsp;Consider adjusting your limits or reducing spending.
                </div>
              )}

              {/* ── BUDGET CARDS GRID ── */}
              {budgets.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '4rem 2rem', color: 'var(--text-3)' }}>
                  <i className="fa-solid fa-chart-pie" style={{ fontSize: '3rem', marginBottom: '1rem', display: 'block', color: GREEN, opacity: 0.3 }} />
                  <p style={{ fontSize: '1rem', marginBottom: '0.5rem', color: 'var(--text-2)' }}>No budgets set yet</p>
                  <p style={{ fontSize: '0.85rem', marginBottom: '1.5rem' }}>Add a category to start tracking your spending limits</p>
                  <button onClick={() => setAddModal(true)} style={{
                    padding: '0.65rem 1.5rem', borderRadius: 'var(--r-pill)', border: 'none',
                    background: GREEN, cursor: 'pointer', color: '#fff',
                    fontFamily: 'var(--font-body)', fontWeight: 600,
                  }}>
                    <i className="fa-solid fa-plus" style={{ marginRight: 7 }} /> Add First Budget
                  </button>
                </div>
              ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.25rem' }}>
                  {budgets.map(b => (
                    <BudgetCard key={b._id} budget={b} onEdit={setEditBudget} onDelete={setDeleteBudget} />
                  ))}
                  <button onClick={() => setAddModal(true)} style={{
                    background: 'transparent', border: '1px dashed var(--border-md)',
                    borderRadius: 'var(--r-md)', padding: '1.5rem',
                    cursor: 'pointer', display: 'flex', flexDirection: 'column',
                    alignItems: 'center', justifyContent: 'center', gap: 10,
                    color: 'var(--text-3)', transition: 'all var(--tr)', minHeight: 180,
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = GREEN; e.currentTarget.style.color = GREEN; e.currentTarget.style.background = 'var(--fc-green-soft)' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border-md)'; e.currentTarget.style.color = 'var(--text-3)'; e.currentTarget.style.background = 'transparent' }}
                  >
                    <div style={{ width: 44, height: 44, borderRadius: '50%', border: '2px dashed currentColor', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem' }}>
                      <i className="fa-solid fa-plus" />
                    </div>
                    <span style={{ fontSize: '0.85rem', fontWeight: 500 }}>Add New Category</span>
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </main>

      {addModal     && <BudgetModal onClose={() => setAddModal(false)} onSave={handleSave} existingCategories={existingCategories} />}
      {editBudget   && <BudgetModal budget={editBudget} onClose={() => setEditBudget(null)} onSave={handleSave} existingCategories={existingCategories} />}
      {deleteBudget && <DeleteModal budget={deleteBudget} onClose={() => setDeleteBudget(null)} onConfirm={handleDelete} />}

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
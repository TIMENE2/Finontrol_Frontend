import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'
import { useAuth } from '../context/AuthContext'

// ─────────────────────────────────────────
//  FinControl — GoalsPage.jsx
//  Connected to real backend API
//  Colors: green #00c97a | blue #3b82f6 | black
//  Built for degree defense — Cameroon 🇨🇲
// ─────────────────────────────────────────

const GREEN  = '#00c97a'
const BLUE   = '#3b82f6'
const RED    = '#ff5c5c'
const AMBER  = '#f59e0b'
const PURPLE = '#a855f7'

const GOAL_ICONS = [
  'fa-house', 'fa-car', 'fa-plane',
  'fa-graduation-cap', 'fa-ring', 'fa-piggy-bank',
  'fa-laptop', 'fa-heart-pulse', 'fa-briefcase',
  'fa-star', 'fa-bullseye', 'fa-wallet',
]

const GOAL_COLORS = [GREEN, BLUE, AMBER, RED, PURPLE, '#06b6d4', '#f97316', '#ec4899']

function fmt(n)     { return 'XAF ' + Number(n).toLocaleString() }
function fmtDate(d) { return new Date(d).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) }

function daysLeft(deadline) {
  return Math.ceil((new Date(deadline) - new Date()) / (1000 * 60 * 60 * 24))
}

function monthsLeft(deadline) {
  const d = new Date(deadline), n = new Date()
  return Math.max(0, (d.getFullYear() - n.getFullYear()) * 12 + (d.getMonth() - n.getMonth()))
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
          const isActive = link.to === '/goals'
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
          <h1 style={{ fontFamily: 'var(--font-head)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-1)', lineHeight: 1 }}>Savings Goals</h1>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-3)', marginTop: 2 }}>Track and achieve your financial goals</p>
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

// ── Progress Ring ─────────────────────────
function ProgressRing({ pct, color, size = 60, stroke = 5 }) {
  const radius = (size - stroke) / 2
  const circ   = 2 * Math.PI * radius
  const offset = circ - (Math.min(pct, 100) / 100) * circ
  return (
    <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
      <circle cx={size/2} cy={size/2} r={radius} fill="none" stroke="var(--bg-4)" strokeWidth={stroke} />
      <circle cx={size/2} cy={size/2} r={radius} fill="none" stroke={color} strokeWidth={stroke}
        strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"
        style={{ transition: 'stroke-dashoffset 1s ease' }} />
    </svg>
  )
}

// ── Goal Modal ────────────────────────────
function GoalModal({ goal, onClose, onSave }) {
  const isEdit = !!goal?._id
  const [form, setForm] = useState({
    name:     goal?.name     || '',
    icon:     goal?.icon     || 'fa-bullseye',
    color:    goal?.color    || GREEN,
    target:   goal?.target   || '',
    saved:    goal?.saved    || '',
    deadline: goal?.deadline ? new Date(goal.deadline).toISOString().split('T')[0] : '',
    notes:    goal?.notes    || '',
  })
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const validate = () => {
    const e = {}
    if (!form.name.trim())                        e.name     = 'Goal name is required'
    if (!form.target || Number(form.target) <= 0) e.target   = 'Enter a valid target amount'
    if (!form.deadline)                           e.deadline = 'Deadline is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSave = async () => {
    if (!validate()) return
    setSaving(true)
    await onSave({
      _id:      goal?._id,
      name:     form.name,
      icon:     form.icon,
      color:    form.color,
      target:   Number(form.target),
      saved:    Number(form.saved) || 0,
      deadline: form.deadline,
      notes:    form.notes,
    })
    setSaving(false)
  }

  const inputStyle = (err) => ({
    width: '100%', padding: '0.7rem 1rem', borderRadius: 'var(--r-sm)',
    border: `1px solid ${err ? RED : 'var(--border-md)'}`,
    background: 'var(--input-bg)', color: 'var(--text-1)',
    fontFamily: 'var(--font-body)', fontSize: '0.88rem', outline: 'none',
  })

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 200,
      background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem',
    }} onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{
        background: 'var(--card)', border: '1px solid var(--border-md)',
        borderRadius: 'var(--r-lg)', padding: '2rem',
        width: '100%', maxWidth: 480, maxHeight: '90vh', overflowY: 'auto',
        boxShadow: 'var(--shadow-lg)',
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
              {isEdit ? 'Edit Goal' : 'Create New Goal'}
            </h3>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-2)', fontSize: '1.1rem' }}>
            <i className="fa-solid fa-xmark" />
          </button>
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 500, color: 'var(--text-2)', marginBottom: '0.4rem' }}>Goal Name</label>
          <input value={form.name} onChange={e => set('name', e.target.value)}
            placeholder="e.g. Buy a Car, Emergency Fund..." style={inputStyle(errors.name)} />
          {errors.name && <p style={{ fontSize: '0.75rem', color: RED, marginTop: 3 }}><i className="fa-solid fa-circle-exclamation" /> {errors.name}</p>}
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 500, color: 'var(--text-2)', marginBottom: '0.5rem' }}>Icon</label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {GOAL_ICONS.map(icon => (
              <button key={icon} onClick={() => set('icon', icon)} style={{
                width: 38, height: 38, borderRadius: 9,
                border: `1px solid ${form.icon === icon ? form.color : 'var(--border-md)'}`,
                background: form.icon === icon ? `${form.color}18` : 'var(--bg-3)',
                cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: form.icon === icon ? form.color : 'var(--text-2)',
                transition: 'all var(--tr-fast)',
              }}>
                <i className={`fa-solid ${icon}`} style={{ fontSize: '0.85rem' }} />
              </button>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: '1.25rem' }}>
          <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 500, color: 'var(--text-2)', marginBottom: '0.5rem' }}>Color</label>
          <div style={{ display: 'flex', gap: 8 }}>
            {GOAL_COLORS.map(color => (
              <button key={color} onClick={() => set('color', color)} style={{
                width: 28, height: 28, borderRadius: '50%', background: color,
                border: `2px solid ${form.color === color ? 'var(--text-1)' : 'transparent'}`,
                cursor: 'pointer', transition: 'all var(--tr-fast)',
                transform: form.color === color ? 'scale(1.2)' : 'scale(1)',
              }} />
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: '1rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 500, color: 'var(--text-2)', marginBottom: '0.4rem' }}>Target Amount (XAF)</label>
            <input type="number" value={form.target} onChange={e => set('target', e.target.value)}
              placeholder="5000000" min="0" style={inputStyle(errors.target)} />
            {errors.target && <p style={{ fontSize: '0.75rem', color: RED, marginTop: 3 }}><i className="fa-solid fa-circle-exclamation" /> {errors.target}</p>}
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 500, color: 'var(--text-2)', marginBottom: '0.4rem' }}>Already Saved (XAF)</label>
            <input type="number" value={form.saved} onChange={e => set('saved', e.target.value)}
              placeholder="0" min="0" style={inputStyle(false)} />
          </div>
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 500, color: 'var(--text-2)', marginBottom: '0.4rem' }}>Target Deadline</label>
          <input type="date" value={form.deadline} onChange={e => set('deadline', e.target.value)} style={inputStyle(errors.deadline)} />
          {errors.deadline && <p style={{ fontSize: '0.75rem', color: RED, marginTop: 3 }}><i className="fa-solid fa-circle-exclamation" /> {errors.deadline}</p>}
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 500, color: 'var(--text-2)', marginBottom: '0.4rem' }}>Notes (optional)</label>
          <textarea value={form.notes} onChange={e => set('notes', e.target.value)}
            placeholder="Any notes about this goal..." rows={2}
            style={{ ...inputStyle(false), resize: 'vertical' }} />
        </div>

        {form.target && form.deadline && (
          <div style={{
            background: 'var(--bg-3)', border: '1px solid var(--border)',
            borderRadius: 'var(--r-sm)', padding: '0.85rem 1rem', marginBottom: '1.5rem',
          }}>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-3)', marginBottom: 4 }}>
              <i className="fa-solid fa-calculator" style={{ color: GREEN, marginRight: 6 }} />
              Monthly savings needed
            </p>
            <p style={{ fontFamily: 'var(--font-head)', fontSize: '1rem', fontWeight: 700, color: GREEN }}>
              {fmt(Math.max(0, Math.ceil((Number(form.target) - Number(form.saved || 0)) / Math.max(1, monthsLeft(form.deadline)))))}
              <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 400, color: 'var(--text-3)', marginLeft: 6 }}>
                / month for {Math.max(0, monthsLeft(form.deadline))} months
              </span>
            </p>
          </div>
        )}

        <div style={{ display: 'flex', gap: 10 }}>
          <button onClick={onClose} style={{
            flex: 1, padding: '0.75rem', borderRadius: 'var(--r-pill)',
            border: '1px solid var(--border-md)', background: 'transparent',
            cursor: 'pointer', fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: 'var(--text-2)',
          }}>Cancel</button>
          <button onClick={handleSave} disabled={saving} style={{
            flex: 2, padding: '0.75rem', borderRadius: 'var(--r-pill)',
            border: 'none', background: GREEN, cursor: 'pointer',
            fontFamily: 'var(--font-body)', fontSize: '0.9rem', fontWeight: 600, color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            opacity: saving ? 0.7 : 1,
          }}>
            {saving ? <><i className="fa-solid fa-spinner fa-spin" /> Saving...</> : <><i className={`fa-solid ${isEdit ? 'fa-floppy-disk' : 'fa-plus'}`} />{isEdit ? 'Save Changes' : 'Create Goal'}</>}
          </button>
        </div>
      </div>
    </div>
  )
}

// ── Contribute Modal ──────────────────────
function ContributeModal({ goal, onClose, onSave }) {
  const [amount, setAmount] = useState('')
  const [error, setError]   = useState('')
  const [saving, setSaving] = useState(false)
  const remaining = goal.target - goal.saved

  const handleSave = async () => {
    const n = Number(amount)
    if (!n || n <= 0)     { setError('Enter a valid amount'); return }
    if (n > remaining)    { setError(`Maximum is ${fmt(remaining)}`); return }
    setSaving(true)
    await onSave(goal._id, n)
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
        width: '100%', maxWidth: 380, boxShadow: 'var(--shadow-lg)',
        animation: 'fc-modal-in 0.3s cubic-bezier(0.34,1.56,0.64,1) both',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 38, height: 38, borderRadius: 10, background: 'var(--fc-green-soft)', border: '1px solid var(--fc-green-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: GREEN }}>
              <i className="fa-solid fa-plus" />
            </div>
            <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-1)' }}>Add Contribution</h3>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-2)', fontSize: '1.1rem' }}>
            <i className="fa-solid fa-xmark" />
          </button>
        </div>

        <div style={{ background: 'var(--bg-3)', border: '1px solid var(--border)', borderRadius: 'var(--r-sm)', padding: '0.85rem 1rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 36, height: 36, borderRadius: 9, background: `${goal.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <i className={`fa-solid ${goal.icon}`} style={{ color: goal.color, fontSize: '0.9rem' }} />
          </div>
          <div>
            <p style={{ fontWeight: 600, color: 'var(--text-1)', fontSize: '0.9rem' }}>{goal.name}</p>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-3)' }}>{fmt(remaining)} remaining to target</p>
          </div>
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 500, color: 'var(--text-2)', marginBottom: '0.4rem' }}>Amount to add (XAF)</label>
          <div style={{ position: 'relative' }}>
            <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', fontSize: '0.78rem', color: 'var(--text-3)', fontWeight: 600 }}>XAF</span>
            <input type="number" value={amount} onChange={e => { setAmount(e.target.value); setError('') }}
              placeholder="e.g. 50000" min="0"
              style={{ width: '100%', padding: '0.7rem 1rem 0.7rem 3rem', borderRadius: 'var(--r-sm)', border: `1px solid ${error ? RED : 'var(--border-md)'}`, background: 'var(--input-bg)', color: 'var(--text-1)', fontFamily: 'var(--font-body)', fontSize: '0.9rem', outline: 'none' }} />
          </div>
          {error && <p style={{ fontSize: '0.75rem', color: RED, marginTop: 3 }}><i className="fa-solid fa-circle-exclamation" /> {error}</p>}
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: '1.5rem' }}>
          {[25000, 50000, 100000, 200000].filter(a => a <= remaining).map(a => (
            <button key={a} onClick={() => { setAmount(a); setError('') }} style={{
              padding: '0.35rem 0.85rem', borderRadius: 'var(--r-pill)',
              border: `1px solid ${Number(amount) === a ? GREEN : 'var(--border-md)'}`,
              background: Number(amount) === a ? 'var(--fc-green-soft)' : 'var(--bg-3)',
              color: Number(amount) === a ? GREEN : 'var(--text-2)',
              fontSize: '0.75rem', fontWeight: 500, cursor: 'pointer',
            }}>{fmt(a)}</button>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
          <button onClick={onClose} style={{ flex: 1, padding: '0.75rem', borderRadius: 'var(--r-pill)', border: '1px solid var(--border-md)', background: 'transparent', cursor: 'pointer', fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: 'var(--text-2)' }}>Cancel</button>
          <button onClick={handleSave} disabled={saving} style={{
            flex: 2, padding: '0.75rem', borderRadius: 'var(--r-pill)',
            border: 'none', background: GREEN, cursor: 'pointer',
            fontFamily: 'var(--font-body)', fontSize: '0.9rem', fontWeight: 600, color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            opacity: saving ? 0.7 : 1,
          }}>
            {saving ? <><i className="fa-solid fa-spinner fa-spin" /> Saving...</> : <><i className="fa-solid fa-plus" /> Add Contribution</>}
          </button>
        </div>
      </div>
    </div>
  )
}

// ── Delete Modal ──────────────────────────
function DeleteModal({ goal, onClose, onConfirm }) {
  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 200,
      background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem',
    }} onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{
        background: 'var(--card)', border: '1px solid var(--border-md)',
        borderRadius: 'var(--r-lg)', padding: '2rem',
        width: '100%', maxWidth: 360, textAlign: 'center',
        boxShadow: 'var(--shadow-lg)',
        animation: 'fc-modal-in 0.3s cubic-bezier(0.34,1.56,0.64,1) both',
      }}>
        <div style={{ width: 52, height: 52, borderRadius: '50%', background: 'var(--fc-red-soft)', border: '1px solid rgba(255,92,92,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem', color: RED, fontSize: '1.3rem' }}>
          <i className="fa-solid fa-trash" />
        </div>
        <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-1)', marginBottom: '0.5rem' }}>Delete Goal</h3>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-2)', marginBottom: '1.5rem', lineHeight: 1.6 }}>
          Delete <strong style={{ color: 'var(--text-1)' }}>{goal?.name}</strong>? This action cannot be undone.
        </p>
        <div style={{ display: 'flex', gap: 10 }}>
          <button onClick={onClose} style={{ flex: 1, padding: '0.75rem', borderRadius: 'var(--r-pill)', border: '1px solid var(--border-md)', background: 'transparent', cursor: 'pointer', fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: 'var(--text-2)' }}>Cancel</button>
          <button onClick={onConfirm} style={{ flex: 1, padding: '0.75rem', borderRadius: 'var(--r-pill)', border: 'none', background: RED, cursor: 'pointer', fontFamily: 'var(--font-body)', fontSize: '0.9rem', fontWeight: 600, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7 }}>
            <i className="fa-solid fa-trash" /> Delete
          </button>
        </div>
      </div>
    </div>
  )
}

// ── Goal Card ─────────────────────────────
function GoalCard({ goal, onEdit, onDelete, onContribute }) {
  const pct       = Math.min(Math.round((goal.saved / goal.target) * 100), 100)
  const completed = goal.saved >= goal.target
  const days      = daysLeft(goal.deadline)
  const months    = monthsLeft(goal.deadline)
  const overdue   = days < 0
  const monthly   = months > 0 ? Math.ceil((goal.target - goal.saved) / months) : 0

  return (
    <div style={{
      background: 'var(--card)', border: `1px solid ${completed ? 'rgba(0,201,122,0.3)' : 'var(--border)'}`,
      borderRadius: 'var(--r-lg)', padding: '1.5rem',
      position: 'relative', overflow: 'hidden', transition: 'all var(--tr)',
    }}
    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)' }}
    onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}
    >
      {completed && (
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg,${GREEN},${BLUE})` }} />
      )}

      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ position: 'relative', width: 60, height: 60, flexShrink: 0 }}>
            <ProgressRing pct={pct} color={completed ? GREEN : goal.color} size={60} stroke={5} />
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <i className={`fa-solid ${completed ? 'fa-check' : goal.icon}`} style={{ color: completed ? GREEN : goal.color, fontSize: '1rem' }} />
            </div>
          </div>
          <div>
            <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-1)', marginBottom: 3 }}>{goal.name}</h3>
            {completed ? (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, background: 'var(--fc-green-soft)', border: '1px solid var(--fc-green-border)', borderRadius: 'var(--r-pill)', padding: '2px 8px', fontSize: '0.68rem', fontWeight: 600, color: GREEN }}>
                <i className="fa-solid fa-circle-check" style={{ fontSize: '0.6rem' }} /> Completed
              </span>
            ) : overdue ? (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, background: 'var(--fc-red-soft)', border: '1px solid rgba(255,92,92,0.25)', borderRadius: 'var(--r-pill)', padding: '2px 8px', fontSize: '0.68rem', fontWeight: 600, color: RED }}>
                <i className="fa-solid fa-clock" style={{ fontSize: '0.6rem' }} /> Overdue
              </span>
            ) : (
              <span style={{ fontSize: '0.72rem', color: 'var(--text-3)' }}>
                <i className="fa-solid fa-calendar" style={{ marginRight: 4 }} />{days} days left
              </span>
            )}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          <button onClick={() => onEdit(goal)} style={{ width: 28, height: 28, borderRadius: 7, border: '1px solid var(--border-md)', background: 'var(--bg-3)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: BLUE }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(59,130,246,0.1)'; e.currentTarget.style.borderColor = 'rgba(59,130,246,0.3)' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'var(--bg-3)'; e.currentTarget.style.borderColor = 'var(--border-md)' }}>
            <i className="fa-solid fa-pen" style={{ fontSize: '0.68rem' }} />
          </button>
          <button onClick={() => onDelete(goal)} style={{ width: 28, height: 28, borderRadius: 7, border: '1px solid var(--border-md)', background: 'var(--bg-3)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: RED }}
            onMouseEnter={e => { e.currentTarget.style.background = 'var(--fc-red-soft)'; e.currentTarget.style.borderColor = 'rgba(255,92,92,0.3)' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'var(--bg-3)'; e.currentTarget.style.borderColor = 'var(--border-md)' }}>
            <i className="fa-solid fa-trash" style={{ fontSize: '0.68rem' }} />
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
        <div>
          <p style={{ fontSize: '0.7rem', color: 'var(--text-3)', marginBottom: 2 }}>Saved</p>
          <p style={{ fontFamily: 'var(--font-head)', fontSize: '1rem', fontWeight: 700, color: 'var(--text-1)' }}>{fmt(goal.saved)}</p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <p style={{ fontSize: '0.7rem', color: 'var(--text-3)', marginBottom: 2 }}>Target</p>
          <p style={{ fontFamily: 'var(--font-head)', fontSize: '1rem', fontWeight: 700, color: 'var(--text-1)' }}>{fmt(goal.target)}</p>
        </div>
      </div>

      <div style={{ marginBottom: '0.75rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-3)', marginBottom: 5 }}>
          <span>{pct}% complete</span>
          <span>{fmt(goal.target - goal.saved)} to go</span>
        </div>
        <div style={{ height: 7, background: 'var(--bg-4)', borderRadius: 99, overflow: 'hidden' }}>
          <div style={{ width: `${pct}%`, height: '100%', background: completed ? `linear-gradient(90deg,${GREEN},${BLUE})` : goal.color, borderRadius: 99, transition: 'width 0.8s ease' }} />
        </div>
      </div>

      <div style={{ display: 'flex', gap: 5, marginBottom: '1rem' }}>
        {[25, 50, 75, 100].map(m => (
          <div key={m} style={{
            flex: 1, padding: '3px 0', borderRadius: 'var(--r-pill)',
            background: pct >= m ? `${goal.color}18` : 'var(--bg-4)',
            border: `1px solid ${pct >= m ? goal.color + '30' : 'transparent'}`,
            textAlign: 'center', fontSize: '0.65rem', fontWeight: 600,
            color: pct >= m ? goal.color : 'var(--text-3)',
          }}>{m}%</div>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', fontSize: '0.75rem', color: 'var(--text-3)' }}>
        <span><i className="fa-solid fa-calendar-day" style={{ marginRight: 4 }} />Deadline: {fmtDate(goal.deadline)}</span>
        {!completed && monthly > 0 && (
          <span style={{ color: goal.color, fontWeight: 500 }}>
            <i className="fa-solid fa-arrow-trend-up" style={{ marginRight: 4 }} />{fmt(monthly)}/mo needed
          </span>
        )}
      </div>

      {goal.notes && (
        <p style={{ fontSize: '0.75rem', color: 'var(--text-3)', fontStyle: 'italic', marginBottom: '1rem', padding: '0.5rem 0.75rem', background: 'var(--bg-3)', borderRadius: 'var(--r-xs)', borderLeft: `3px solid ${goal.color}` }}>
          {goal.notes}
        </p>
      )}

      {!completed && (
        <button onClick={() => onContribute(goal)} style={{
          width: '100%', padding: '0.65rem', borderRadius: 'var(--r-sm)',
          border: `1px solid ${goal.color}30`, background: `${goal.color}10`,
          cursor: 'pointer', fontFamily: 'var(--font-body)', fontSize: '0.82rem', fontWeight: 600,
          color: goal.color, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
          transition: 'all var(--tr)',
        }}
        onMouseEnter={e => e.currentTarget.style.background = `${goal.color}20`}
        onMouseLeave={e => e.currentTarget.style.background = `${goal.color}10`}
        >
          <i className="fa-solid fa-plus" /> Add Contribution
        </button>
      )}
    </div>
  )
}

// ─────────────────────────────────────────
//  MAIN GOALS PAGE
// ─────────────────────────────────────────
export default function GoalsPage() {
  const { user } = useAuth()
  const [sideOpen, setSideOpen]         = useState(true)
  const [goals, setGoals]               = useState([])
  const [loading, setLoading]           = useState(true)
  const [addModal, setAddModal]         = useState(false)
  const [editGoal, setEditGoal]         = useState(null)
  const [deleteGoal, setDeleteGoal]     = useState(null)
  const [contributeGoal, setContributeGoal] = useState(null)
  const [filter, setFilter]             = useState('all')

  const token = localStorage.getItem('fc-token')

  // ── Load goals ────────────────────────
  const loadGoals = async () => {
    try {
      setLoading(true)
      const res  = await fetch('http://localhost:5000/api/goals', {
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await res.json()
      setGoals(Array.isArray(data) ? data : [])
    } catch (err) {
      console.error('Failed to load goals:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadGoals() }, [])

  // ── Summary ───────────────────────────
  const totalSaved  = goals.reduce((s, g) => s + g.saved, 0)
  const totalTarget = goals.reduce((s, g) => s + g.target, 0)
  const completed   = goals.filter(g => g.saved >= g.target).length
  const inProgress  = goals.filter(g => g.saved < g.target).length

  const filtered = goals.filter(g => {
    if (filter === 'completed') return g.saved >= g.target
    if (filter === 'active')    return g.saved < g.target
    return true
  })

  // ── Save (create or update) ───────────
  const handleSave = async (g) => {
    try {
      if (g._id) {
        const res     = await fetch(`http://localhost:5000/api/goals/${g._id}`, {
          method:  'PUT',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
          body:    JSON.stringify(g),
        })
        const updated = await res.json()
        setGoals(prev => prev.map(x => x._id === g._id ? updated : x))
      } else {
        const res     = await fetch('http://localhost:5000/api/goals', {
          method:  'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
          body:    JSON.stringify(g),
        })
        const created = await res.json()
        setGoals(prev => [created, ...prev])
      }
      setAddModal(false)
      setEditGoal(null)
    } catch (err) {
      console.error('Failed to save goal:', err)
    }
  }

  // ── Delete ────────────────────────────
  const handleDelete = async () => {
    try {
      await fetch(`http://localhost:5000/api/goals/${deleteGoal._id}`, {
        method:  'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      })
      setGoals(prev => prev.filter(g => g._id !== deleteGoal._id))
      setDeleteGoal(null)
    } catch (err) {
      console.error('Failed to delete goal:', err)
    }
  }

  // ── Contribute ────────────────────────
  const handleContribute = async (id, amount) => {
    try {
      const res     = await fetch(`http://localhost:5000/api/goals/${id}/contribute`, {
        method:  'PATCH',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body:    JSON.stringify({ amount }),
      })
      const updated = await res.json()
      setGoals(prev => prev.map(g => g._id === id ? updated : g))
      setContributeGoal(null)
    } catch (err) {
      console.error('Failed to contribute:', err)
    }
  }

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', fontFamily: 'var(--font-body)' }}>
      <Sidebar sideOpen={sideOpen} />
      <Topbar onMenuToggle={() => setSideOpen(!sideOpen)} user={user} />

      <main style={{ marginLeft: sideOpen ? 250 : 0, paddingTop: 64, transition: 'margin-left var(--tr)' }}>
        <div style={{ padding: '2rem' }}>

          {/* ── PAGE HEADER ── */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: '1.75rem' }}>
            <div>
              <h2 style={{ fontFamily: 'var(--font-head)', fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-1)', marginBottom: 3 }}>Savings Goals</h2>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-3)' }}>{goals.length} goals — {completed} completed, {inProgress} in progress</p>
            </div>
            <button onClick={() => setAddModal(true)} style={{
              padding: '0.55rem 1.25rem', borderRadius: 'var(--r-pill)',
              border: 'none', background: GREEN, cursor: 'pointer',
              fontFamily: 'var(--font-body)', fontSize: '0.875rem', fontWeight: 600,
              color: '#fff', display: 'flex', alignItems: 'center', gap: 8,
            }}>
              <i className="fa-solid fa-plus" /> New Goal
            </button>
          </div>

          {loading ? (
            <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-3)' }}>
              <i className="fa-solid fa-spinner fa-spin" style={{ fontSize: '2rem', color: GREEN, display: 'block', marginBottom: '1rem' }} />
              <p>Loading goals...</p>
            </div>
          ) : (
            <>
              {/* ── SUMMARY CARDS ── */}
              {goals.length > 0 && (
                <>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1.25rem', marginBottom: '1.75rem' }}>
                    {[
                      { icon: 'fa-piggy-bank',   bg: `linear-gradient(135deg,${GREEN},#00a863)`,  label: 'Total Saved',     value: fmt(totalSaved) },
                      { icon: 'fa-bullseye',     bg: `linear-gradient(135deg,${BLUE},#2563eb)`,   label: 'Total Target',    value: fmt(totalTarget) },
                      { icon: 'fa-circle-check', bg: `linear-gradient(135deg,${GREEN},${BLUE})`,  label: 'Completed',       value: completed },
                      { icon: 'fa-chart-line',   bg: `linear-gradient(135deg,${AMBER},#d97706)`,  label: 'In Progress',     value: inProgress },
                    ].map((k, i) => (
                      <div key={i} style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 'var(--r-md)', padding: '1.25rem', display: 'flex', alignItems: 'center', gap: 12 }}>
                        <div style={{ width: 40, height: 40, borderRadius: 10, background: k.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          <i className={`fa-solid ${k.icon}`} style={{ color: '#fff', fontSize: '0.95rem' }} />
                        </div>
                        <div>
                          <p style={{ fontSize: '0.72rem', color: 'var(--text-3)', marginBottom: 2 }}>{k.label}</p>
                          <p style={{ fontFamily: 'var(--font-head)', fontSize: '1rem', fontWeight: 700, color: 'var(--text-1)' }}>{k.value}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Overall progress */}
                  <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 'var(--r-md)', padding: '1.25rem', marginBottom: '1.75rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: '0.85rem' }}>
                      <span style={{ color: 'var(--text-2)', fontWeight: 500 }}>
                        <i className="fa-solid fa-chart-simple" style={{ color: GREEN, marginRight: 6 }} />Overall savings progress
                      </span>
                      <span style={{ fontFamily: 'var(--font-head)', fontWeight: 700, color: GREEN }}>
                        {totalTarget > 0 ? Math.round((totalSaved / totalTarget) * 100) : 0}%
                      </span>
                    </div>
                    <div style={{ height: 8, background: 'var(--bg-4)', borderRadius: 99, overflow: 'hidden' }}>
                      <div style={{ width: `${totalTarget > 0 ? Math.min((totalSaved / totalTarget) * 100, 100) : 0}%`, height: '100%', background: `linear-gradient(90deg,${GREEN},${BLUE})`, borderRadius: 99, transition: 'width 0.8s ease' }} />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6, fontSize: '0.72rem', color: 'var(--text-3)' }}>
                      <span>{fmt(totalSaved)} saved</span>
                      <span>{fmt(totalTarget - totalSaved)} remaining</span>
                    </div>
                  </div>
                </>
              )}

              {/* ── FILTER TABS ── */}
              {goals.length > 0 && (
                <div style={{ display: 'flex', gap: 6, marginBottom: '1.5rem' }}>
                  {[
                    { id: 'all',       label: `All (${goals.length})` },
                    { id: 'active',    label: `In Progress (${inProgress})` },
                    { id: 'completed', label: `Completed (${completed})` },
                  ].map(f => (
                    <button key={f.id} onClick={() => setFilter(f.id)} style={{
                      padding: '0.45rem 1rem', borderRadius: 'var(--r-pill)',
                      border: `1px solid ${filter === f.id ? GREEN : 'var(--border-md)'}`,
                      background: filter === f.id ? 'var(--fc-green-soft)' : 'var(--bg-3)',
                      color: filter === f.id ? GREEN : 'var(--text-2)',
                      fontSize: '0.8rem', fontWeight: 500, cursor: 'pointer',
                      transition: 'all var(--tr-fast)',
                    }}>{f.label}</button>
                  ))}
                </div>
              )}

              {/* ── GOALS GRID ── */}
              {filtered.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '4rem 2rem', color: 'var(--text-3)' }}>
                  <i className="fa-solid fa-bullseye" style={{ fontSize: '3rem', marginBottom: '1rem', display: 'block', color: GREEN, opacity: 0.3 }} />
                  <p style={{ fontSize: '1rem', marginBottom: '0.5rem', color: 'var(--text-2)' }}>No goals yet</p>
                  <p style={{ fontSize: '0.85rem', marginBottom: '1.5rem' }}>Create your first savings goal to get started</p>
                  <button onClick={() => setAddModal(true)} style={{
                    padding: '0.65rem 1.5rem', borderRadius: 'var(--r-pill)', border: 'none',
                    background: GREEN, cursor: 'pointer', color: '#fff',
                    fontFamily: 'var(--font-body)', fontWeight: 600,
                  }}>
                    <i className="fa-solid fa-plus" style={{ marginRight: 7 }} /> Create First Goal
                  </button>
                </div>
              ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.25rem' }}>
                  {filtered.map(g => (
                    <GoalCard key={g._id} goal={g}
                      onEdit={setEditGoal}
                      onDelete={setDeleteGoal}
                      onContribute={setContributeGoal}
                    />
                  ))}
                  <button onClick={() => setAddModal(true)} style={{
                    background: 'transparent', border: '1px dashed var(--border-md)',
                    borderRadius: 'var(--r-lg)', cursor: 'pointer',
                    display: 'flex', flexDirection: 'column',
                    alignItems: 'center', justifyContent: 'center',
                    gap: 10, color: 'var(--text-3)', minHeight: 220,
                    transition: 'all var(--tr)',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = GREEN; e.currentTarget.style.color = GREEN; e.currentTarget.style.background = 'var(--fc-green-soft)' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border-md)'; e.currentTarget.style.color = 'var(--text-3)'; e.currentTarget.style.background = 'transparent' }}
                  >
                    <div style={{ width: 44, height: 44, borderRadius: '50%', border: '2px dashed currentColor', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <i className="fa-solid fa-plus" style={{ fontSize: '1.1rem' }} />
                    </div>
                    <span style={{ fontSize: '0.85rem', fontWeight: 500 }}>New Goal</span>
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </main>

      {addModal       && <GoalModal onClose={() => setAddModal(false)} onSave={handleSave} />}
      {editGoal       && <GoalModal goal={editGoal} onClose={() => setEditGoal(null)} onSave={handleSave} />}
      {deleteGoal     && <DeleteModal goal={deleteGoal} onClose={() => setDeleteGoal(null)} onConfirm={handleDelete} />}
      {contributeGoal && <ContributeModal goal={contributeGoal} onClose={() => setContributeGoal(null)} onSave={handleContribute} />}

      <style>{`
        @media (max-width: 900px) {
          main { margin-left: 0 !important; }
          header { left: 0 !important; }
        }
      `}</style>
    </div>
  )
}
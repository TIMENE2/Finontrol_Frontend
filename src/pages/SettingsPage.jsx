import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'
import { useAuth } from '../context/AuthContext'

// ─────────────────────────────────────────
//  FinControl — SettingsPage.jsx
//  Connected to real backend API
//  Colors: green #00c97a | blue #3b82f6 | black
//  Built for degree defense — Cameroon 🇨🇲
// ─────────────────────────────────────────

const GREEN  = '#00c97a'
const BLUE   = '#3b82f6'
const RED    = '#ff5c5c'
const AMBER  = '#f59e0b'

const CURRENCIES = [
  { code: 'XAF', name: 'Central African Franc', flag: '🇨🇲' },
  { code: 'USD', name: 'US Dollar',             flag: '🇺🇸' },
  { code: 'EUR', name: 'Euro',                  flag: '🇪🇺' },
  { code: 'GBP', name: 'British Pound',         flag: '🇬🇧' },
  { code: 'NGN', name: 'Nigerian Naira',        flag: '🇳🇬' },
  { code: 'GHS', name: 'Ghanaian Cedi',         flag: '🇬🇭' },
]

const LANGUAGES = ['English', 'Français', 'Pidgin English']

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
          const isActive = link.to === '/settings'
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
          <h1 style={{ fontFamily: 'var(--font-head)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-1)', lineHeight: 1 }}>Settings</h1>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-3)', marginTop: 2 }}>Manage your account and preferences</p>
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

// ── Settings Card ─────────────────────────
function SettingsCard({ icon, iconColor, title, subtitle, children }) {
  return (
    <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 'var(--r-md)', overflow: 'hidden', marginBottom: '1.5rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border)', background: 'var(--bg-2)' }}>
        <div style={{ width: 38, height: 38, borderRadius: 10, flexShrink: 0, background: `${iconColor}18`, border: `1px solid ${iconColor}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: iconColor }}>
          <i className={`fa-solid ${icon}`} />
        </div>
        <div>
          <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-1)' }}>{title}</h3>
          {subtitle && <p style={{ fontSize: '0.75rem', color: 'var(--text-3)', marginTop: 1 }}>{subtitle}</p>}
        </div>
      </div>
      <div style={{ padding: '1.5rem' }}>{children}</div>
    </div>
  )
}

// ── Input Field ───────────────────────────
function Field({ label, icon, type = 'text', value, onChange, placeholder, readOnly, hint }) {
  const [show, setShow] = useState(false)
  const isPassword = type === 'password'
  return (
    <div style={{ marginBottom: '1.1rem' }}>
      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 500, color: 'var(--text-2)', marginBottom: '0.4rem' }}>{label}</label>
      <div style={{ position: 'relative' }}>
        {icon && <i className={`fa-solid ${icon}`} style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-3)', fontSize: '0.85rem', pointerEvents: 'none' }} />}
        <input
          type={isPassword ? (show ? 'text' : 'password') : type}
          value={value} onChange={onChange}
          placeholder={placeholder} readOnly={readOnly}
          style={{
            width: '100%',
            padding: `0.72rem ${isPassword ? '2.5rem' : '1rem'} 0.72rem ${icon ? '2.4rem' : '1rem'}`,
            borderRadius: 'var(--r-sm)', border: '1px solid var(--border-md)',
            background: readOnly ? 'var(--bg-3)' : 'var(--input-bg)',
            color: 'var(--text-1)', fontFamily: 'var(--font-body)',
            fontSize: '0.9rem', outline: 'none',
            transition: 'border-color var(--tr), box-shadow var(--tr)',
            cursor: readOnly ? 'not-allowed' : 'text',
          }}
          onFocus={e => { if (!readOnly) { e.target.style.borderColor = GREEN; e.target.style.boxShadow = '0 0 0 3px var(--fc-green-glow)' }}}
          onBlur={e => { e.target.style.borderColor = 'var(--border-md)'; e.target.style.boxShadow = 'none' }}
        />
        {isPassword && (
          <button type="button" onClick={() => setShow(!show)} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-3)' }}>
            <i className={`fa-solid ${show ? 'fa-eye-slash' : 'fa-eye'}`} style={{ fontSize: '0.85rem' }} />
          </button>
        )}
      </div>
      {hint && <p style={{ fontSize: '0.72rem', color: 'var(--text-3)', marginTop: 4 }}>{hint}</p>}
    </div>
  )
}

// ── Toggle Switch ─────────────────────────
function Toggle({ checked, onChange, label, desc }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.85rem 0', borderBottom: '1px solid var(--border)' }}>
      <div>
        <p style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-1)', marginBottom: 2 }}>{label}</p>
        {desc && <p style={{ fontSize: '0.75rem', color: 'var(--text-3)' }}>{desc}</p>}
      </div>
      <button onClick={() => onChange(!checked)} style={{
        width: 44, height: 24, borderRadius: 99,
        background: checked ? GREEN : 'var(--bg-4)',
        border: 'none', cursor: 'pointer', position: 'relative',
        transition: 'background var(--tr)', flexShrink: 0,
      }}>
        <div style={{
          position: 'absolute', top: 2,
          left: checked ? 'calc(100% - 22px)' : 2,
          width: 20, height: 20, borderRadius: '50%',
          background: '#fff', boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
          transition: 'left var(--tr)',
        }} />
      </button>
    </div>
  )
}

// ── Toast ─────────────────────────────────
function Toast({ msg, type, onClose }) {
  if (!msg) return null
  const color = type === 'success' ? GREEN : type === 'error' ? RED : AMBER
  const icon  = type === 'success' ? 'fa-circle-check' : type === 'error' ? 'fa-circle-xmark' : 'fa-circle-exclamation'
  return (
    <div style={{
      position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 999,
      background: 'var(--card)', border: `1px solid ${color}30`,
      borderRadius: 'var(--r-md)', padding: '1rem 1.25rem',
      display: 'flex', alignItems: 'center', gap: 12,
      boxShadow: 'var(--shadow-md)', minWidth: 280,
      animation: 'fc-modal-in 0.3s ease both',
    }}>
      <div style={{ width: 32, height: 32, borderRadius: '50%', background: `${color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', color, flexShrink: 0 }}>
        <i className={`fa-solid ${icon}`} />
      </div>
      <p style={{ fontSize: '0.85rem', color: 'var(--text-1)', flex: 1 }}>{msg}</p>
      <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-3)', fontSize: '0.9rem' }}>
        <i className="fa-solid fa-xmark" />
      </button>
    </div>
  )
}

// ── Delete Account Modal ──────────────────
function DeleteAccountModal({ onClose, onConfirm }) {
  const [confirm, setConfirm] = useState('')
  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 200,
      background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem',
    }} onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{
        background: 'var(--card)', border: '1px solid rgba(255,92,92,0.3)',
        borderRadius: 'var(--r-lg)', padding: '2rem',
        width: '100%', maxWidth: 400, boxShadow: 'var(--shadow-lg)',
        animation: 'fc-modal-in 0.3s cubic-bezier(0.34,1.56,0.64,1) both',
      }}>
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'var(--fc-red-soft)', border: '1px solid rgba(255,92,92,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem', color: RED, fontSize: '1.4rem' }}>
            <i className="fa-solid fa-triangle-exclamation" />
          </div>
          <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-1)', marginBottom: '0.5rem' }}>Delete Account</h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-2)', lineHeight: 1.6 }}>
            This will permanently delete your account, all transactions, budgets, and goals. This cannot be undone.
          </p>
        </div>
        <div style={{ marginBottom: '1.5rem' }}>
          <label style={{ display: 'block', fontSize: '0.82rem', color: 'var(--text-2)', marginBottom: '0.5rem' }}>
            Type <strong style={{ color: RED }}>DELETE</strong> to confirm
          </label>
          <input value={confirm} onChange={e => setConfirm(e.target.value)} placeholder="DELETE"
            style={{
              width: '100%', padding: '0.7rem 1rem', borderRadius: 'var(--r-sm)',
              border: `1px solid ${confirm === 'DELETE' ? RED : 'var(--border-md)'}`,
              background: 'var(--input-bg)', color: 'var(--text-1)',
              fontFamily: 'var(--font-body)', fontSize: '0.9rem', outline: 'none',
            }} />
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button onClick={onClose} style={{ flex: 1, padding: '0.75rem', borderRadius: 'var(--r-pill)', border: '1px solid var(--border-md)', background: 'transparent', cursor: 'pointer', fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: 'var(--text-2)' }}>Cancel</button>
          <button onClick={onConfirm} disabled={confirm !== 'DELETE'} style={{
            flex: 1, padding: '0.75rem', borderRadius: 'var(--r-pill)', border: 'none',
            background: confirm === 'DELETE' ? RED : 'var(--bg-4)',
            cursor: confirm === 'DELETE' ? 'pointer' : 'not-allowed',
            fontFamily: 'var(--font-body)', fontSize: '0.9rem', fontWeight: 600,
            color: confirm === 'DELETE' ? '#fff' : 'var(--text-3)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
          }}>
            <i className="fa-solid fa-trash" /> Delete Account
          </button>
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────
//  MAIN SETTINGS PAGE
// ─────────────────────────────────────────
export default function SettingsPage() {
  const { user, updateUser, logout } = useAuth()
  const { isDark, toggleTheme }      = useTheme()
  const navigate                     = useNavigate()
  const [sideOpen, setSideOpen]      = useState(true)
  const [activeTab, setActiveTab]    = useState('profile')
  const [deleteModal, setDeleteModal] = useState(false)
  const [toast, setToast]            = useState({ msg: '', type: 'success' })

  const token = localStorage.getItem('fc-token')

  // Profile state
  const [profile, setProfile] = useState({
    firstName: user?.firstName || '',
    lastName:  user?.lastName  || '',
    email:     user?.email     || '',
    phone:     user?.phone     || '',
    city:      user?.city      || 'Yaoundé',
  })

  // Preferences
  const [currency, setCurrency] = useState(user?.currency || 'XAF')
  const [language, setLanguage] = useState(user?.language || 'English')

  // Password
  const [pwd, setPwd]         = useState({ current: '', newPwd: '', confirm: '' })
  const [pwdError, setPwdError] = useState('')

  // Notifications
  const [notifs, setNotifs] = useState({
    budgetAlerts:   user?.notifications?.budgetAlerts   ?? true,
    weeklyReport:   user?.notifications?.weeklyReport   ?? true,
    goalMilestones: user?.notifications?.goalMilestones ?? true,
    emailUpdates:   user?.notifications?.emailUpdates   ?? false,
    predictions:    user?.notifications?.predictions    ?? true,
  })

  // Loading states
  const [profileSaving, setProfileSaving] = useState(false)
  const [pwdSaving, setPwdSaving]         = useState(false)
  const [prefSaving, setPrefSaving]       = useState(false)
  const [notifSaving, setNotifSaving]     = useState(false)

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type })
    setTimeout(() => setToast({ msg: '', type: 'success' }), 3500)
  }

  // ── Save profile ──────────────────────
  const saveProfile = async () => {
    if (!profile.firstName.trim() || !profile.lastName.trim()) {
      showToast('First and last name are required', 'error'); return
    }
    setProfileSaving(true)
    try {
      const res    = await fetch('http://localhost:5000/api/auth/profile', {
        method:  'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body:    JSON.stringify(profile),
      })
      const result = await res.json()
      if (!res.ok) throw new Error(result.message)
      updateUser({ ...user, ...result.user })
      showToast('Profile updated successfully')
    } catch (err) {
      showToast(err.message || 'Failed to update profile', 'error')
    } finally {
      setProfileSaving(false)
    }
  }

  // ── Change password ───────────────────
  const changePassword = async () => {
    if (!pwd.current)               { setPwdError('Current password is required'); return }
    if (pwd.newPwd.length < 8)      { setPwdError('New password must be at least 8 characters'); return }
    if (pwd.newPwd !== pwd.confirm) { setPwdError('Passwords do not match'); return }
    setPwdError('')
    setPwdSaving(true)
    try {
      const res    = await fetch('http://localhost:5000/api/auth/password', {
        method:  'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body:    JSON.stringify({ currentPassword: pwd.current, newPassword: pwd.newPwd }),
      })
      const result = await res.json()
      if (!res.ok) throw new Error(result.message)
      setPwd({ current: '', newPwd: '', confirm: '' })
      showToast('Password changed successfully')
    } catch (err) {
      setPwdError(err.message || 'Failed to change password')
    } finally {
      setPwdSaving(false)
    }
  }

  // ── Save preferences ──────────────────
  const savePreferences = async () => {
    setPrefSaving(true)
    try {
      const res    = await fetch('http://localhost:5000/api/settings/preferences', {
        method:  'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body:    JSON.stringify({ currency, language, theme: isDark ? 'dark' : 'light' }),
      })
      const result = await res.json()
      if (!res.ok) throw new Error(result.message)
      updateUser({ ...user, currency, language })
      showToast('Preferences saved successfully')
    } catch (err) {
      showToast(err.message || 'Failed to save preferences', 'error')
    } finally {
      setPrefSaving(false)
    }
  }

  // ── Save notifications ────────────────
  const saveNotifications = async () => {
    setNotifSaving(true)
    try {
      const res    = await fetch('http://localhost:5000/api/settings/notifications', {
        method:  'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body:    JSON.stringify(notifs),
      })
      const result = await res.json()
      if (!res.ok) throw new Error(result.message)
      updateUser({ ...user, notifications: notifs })
      showToast('Notification preferences saved')
    } catch (err) {
      showToast(err.message || 'Failed to save notifications', 'error')
    } finally {
      setNotifSaving(false)
    }
  }

  // ── Delete account ────────────────────
  const deleteAccount = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/auth/account', {
        method:  'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      })
      if (!res.ok) throw new Error('Failed to delete account')
      setDeleteModal(false)
      logout()
      navigate('/')
    } catch (err) {
      showToast(err.message || 'Failed to delete account', 'error')
      setDeleteModal(false)
    }
  }

  const tabs = [
    { id: 'profile',       icon: 'fa-user',                label: 'Profile' },
    { id: 'preferences',   icon: 'fa-sliders',             label: 'Preferences' },
    { id: 'security',      icon: 'fa-lock',                label: 'Security' },
    { id: 'notifications', icon: 'fa-bell',                label: 'Notifications' },
    { id: 'danger',        icon: 'fa-triangle-exclamation',label: 'Danger Zone' },
  ]

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', fontFamily: 'var(--font-body)' }}>
      <Sidebar sideOpen={sideOpen} />
      <Topbar onMenuToggle={() => setSideOpen(!sideOpen)} user={user} />

      <main style={{ marginLeft: sideOpen ? 250 : 0, paddingTop: 64, transition: 'margin-left var(--tr)' }}>
        <div style={{ padding: '2rem' }}>

          <div style={{ marginBottom: '1.75rem' }}>
            <h2 style={{ fontFamily: 'var(--font-head)', fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-1)', marginBottom: 3 }}>Account Settings</h2>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-3)' }}>Manage your profile, security, and preferences</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: '1.5rem', alignItems: 'start' }} className="settings-grid">

            {/* ── LEFT TAB NAV ── */}
            <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 'var(--r-md)', padding: '0.75rem', position: 'sticky', top: '80px' }}>
              {/* Avatar */}
              <div style={{ textAlign: 'center', padding: '1.25rem 0.5rem 1rem', borderBottom: '1px solid var(--border)', marginBottom: '0.75rem' }}>
                <div style={{
                  width: 64, height: 64, borderRadius: '50%', margin: '0 auto 0.75rem',
                  background: `linear-gradient(135deg,${GREEN},${BLUE})`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: 'var(--font-head)', fontSize: '1.4rem', fontWeight: 800, color: '#fff',
                }}>
                  {profile.firstName[0]}{profile.lastName[0]}
                </div>
                <p style={{ fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-1)', marginBottom: 2 }}>
                  {profile.firstName} {profile.lastName}
                </p>
                <p style={{ fontSize: '0.72rem', color: 'var(--text-3)' }}>{profile.email}</p>
              </div>

              {tabs.map(tab => (
                <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  width: '100%', padding: '0.65rem 0.85rem',
                  borderRadius: 'var(--r-sm)', border: 'none', marginBottom: 2,
                  background: activeTab === tab.id ? (tab.id === 'danger' ? 'var(--fc-red-soft)' : 'var(--fc-green-soft)') : 'transparent',
                  color: activeTab === tab.id ? (tab.id === 'danger' ? RED : GREEN) : 'var(--text-2)',
                  cursor: 'pointer', fontFamily: 'var(--font-body)', fontSize: '0.85rem', fontWeight: 500,
                  transition: 'all var(--tr-fast)', textAlign: 'left',
                }}
                onMouseEnter={e => { if (activeTab !== tab.id) e.currentTarget.style.background = 'var(--bg-3)' }}
                onMouseLeave={e => { if (activeTab !== tab.id) e.currentTarget.style.background = 'transparent' }}
                >
                  <i className={`fa-solid ${tab.icon}`} style={{ width: 16, textAlign: 'center', fontSize: '0.85rem' }} />
                  {tab.label}
                </button>
              ))}
            </div>

            {/* ── RIGHT CONTENT ── */}
            <div>

              {/* PROFILE */}
              {activeTab === 'profile' && (
                <SettingsCard icon="fa-user" iconColor={GREEN} title="Personal Information" subtitle="Update your name, email, and contact details">
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                    <Field label="First Name" icon="fa-user" value={profile.firstName} onChange={e => setProfile(p => ({ ...p, firstName: e.target.value }))} placeholder="Jean-Baptiste" />
                    <Field label="Last Name"  icon="fa-user" value={profile.lastName}  onChange={e => setProfile(p => ({ ...p, lastName: e.target.value }))}  placeholder="Essono" />
                  </div>
                  <Field label="Email Address" icon="fa-envelope" type="email" value={profile.email} onChange={e => setProfile(p => ({ ...p, email: e.target.value }))} placeholder="you@example.com" />
                  <Field label="Phone Number" icon="fa-phone" type="tel" value={profile.phone} onChange={e => setProfile(p => ({ ...p, phone: e.target.value }))} placeholder="+237 6XX XXX XXX" />
                  <Field label="City" icon="fa-location-dot" value={profile.city} onChange={e => setProfile(p => ({ ...p, city: e.target.value }))} placeholder="Yaoundé" />
                  <button onClick={saveProfile} disabled={profileSaving} style={{
                    padding: '0.75rem 2rem', borderRadius: 'var(--r-pill)',
                    border: 'none', background: GREEN, cursor: profileSaving ? 'not-allowed' : 'pointer',
                    fontFamily: 'var(--font-body)', fontSize: '0.9rem', fontWeight: 600, color: '#fff',
                    display: 'inline-flex', alignItems: 'center', gap: 8, opacity: profileSaving ? 0.7 : 1,
                  }}>
                    {profileSaving ? <><i className="fa-solid fa-spinner fa-spin" /> Saving...</> : <><i className="fa-solid fa-floppy-disk" /> Save Changes</>}
                  </button>
                </SettingsCard>
              )}

              {/* PREFERENCES */}
              {activeTab === 'preferences' && (
                <>
                  <SettingsCard icon="fa-coins" iconColor={BLUE} title="Currency & Language" subtitle="Set your preferred currency and display language">
                    <div style={{ marginBottom: '1.25rem' }}>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 500, color: 'var(--text-2)', marginBottom: '0.5rem' }}>Currency</label>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                        {CURRENCIES.map(c => (
                          <button key={c.code} onClick={() => setCurrency(c.code)} style={{
                            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                            padding: '0.75rem 1rem', borderRadius: 'var(--r-sm)',
                            border: `1px solid ${currency === c.code ? GREEN : 'var(--border-md)'}`,
                            background: currency === c.code ? 'var(--fc-green-soft)' : 'var(--bg-3)',
                            cursor: 'pointer', transition: 'all var(--tr-fast)',
                          }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                              <span style={{ fontSize: '1.1rem' }}>{c.flag}</span>
                              <span style={{ fontFamily: 'var(--font-head)', fontSize: '0.85rem', fontWeight: 700, color: currency === c.code ? GREEN : 'var(--text-1)', minWidth: 36 }}>{c.code}</span>
                              <span style={{ fontSize: '0.82rem', color: 'var(--text-2)' }}>{c.name}</span>
                            </div>
                            {currency === c.code && <i className="fa-solid fa-circle-check" style={{ color: GREEN, fontSize: '0.85rem' }} />}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div style={{ marginBottom: '1.25rem' }}>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 500, color: 'var(--text-2)', marginBottom: '0.5rem' }}>Language</label>
                      <select value={language} onChange={e => setLanguage(e.target.value)} style={{
                        width: '100%', padding: '0.72rem 1rem', borderRadius: 'var(--r-sm)',
                        border: '1px solid var(--border-md)', background: 'var(--input-bg)',
                        color: 'var(--text-1)', fontFamily: 'var(--font-body)', fontSize: '0.9rem',
                        outline: 'none', cursor: 'pointer',
                      }}>
                        {LANGUAGES.map(l => <option key={l}>{l}</option>)}
                      </select>
                    </div>
                    <button onClick={savePreferences} disabled={prefSaving} style={{
                      padding: '0.75rem 2rem', borderRadius: 'var(--r-pill)',
                      border: 'none', background: BLUE, cursor: prefSaving ? 'not-allowed' : 'pointer',
                      fontFamily: 'var(--font-body)', fontSize: '0.9rem', fontWeight: 600, color: '#fff',
                      display: 'inline-flex', alignItems: 'center', gap: 8, opacity: prefSaving ? 0.7 : 1,
                    }}>
                      {prefSaving ? <><i className="fa-solid fa-spinner fa-spin" /> Saving...</> : <><i className="fa-solid fa-floppy-disk" /> Save Preferences</>}
                    </button>
                  </SettingsCard>

                  <SettingsCard icon="fa-palette" iconColor={GREEN} title="Appearance" subtitle="Choose your theme preference">
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                      {[
                        { id: 'dark',  icon: 'fa-moon',  label: 'Dark Mode',  desc: 'Easy on the eyes at night' },
                        { id: 'light', icon: 'fa-sun',   label: 'Light Mode', desc: 'Clean and bright interface' },
                      ].map(t => (
                        <button key={t.id} onClick={() => { if ((t.id === 'dark') !== isDark) toggleTheme() }} style={{
                          padding: '1.25rem', borderRadius: 'var(--r-md)',
                          border: `1px solid ${(isDark && t.id === 'dark') || (!isDark && t.id === 'light') ? GREEN : 'var(--border-md)'}`,
                          background: (isDark && t.id === 'dark') || (!isDark && t.id === 'light') ? 'var(--fc-green-soft)' : 'var(--bg-3)',
                          cursor: 'pointer', transition: 'all var(--tr)',
                        }}>
                          <i className={`fa-solid ${t.icon}`} style={{ fontSize: '1.5rem', color: (isDark && t.id === 'dark') || (!isDark && t.id === 'light') ? GREEN : 'var(--text-2)', display: 'block', marginBottom: 8 }} />
                          <p style={{ fontWeight: 600, color: 'var(--text-1)', fontSize: '0.875rem', marginBottom: 3 }}>{t.label}</p>
                          <p style={{ fontSize: '0.72rem', color: 'var(--text-3)' }}>{t.desc}</p>
                          {((isDark && t.id === 'dark') || (!isDark && t.id === 'light')) && (
                            <div style={{ marginTop: 8, display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: '0.68rem', color: GREEN, background: 'var(--fc-green-soft)', padding: '2px 8px', borderRadius: 'var(--r-pill)' }}>
                              <i className="fa-solid fa-circle-check" style={{ fontSize: '0.6rem' }} /> Active
                            </div>
                          )}
                        </button>
                      ))}
                    </div>
                  </SettingsCard>
                </>
              )}

              {/* SECURITY */}
              {activeTab === 'security' && (
                <SettingsCard icon="fa-lock" iconColor={BLUE} title="Change Password" subtitle="Use a strong password to keep your account secure">
                  <div style={{ background: 'rgba(59,130,246,0.06)', border: '1px solid rgba(59,130,246,0.2)', borderRadius: 'var(--r-sm)', padding: '0.85rem 1rem', marginBottom: '1.25rem', fontSize: '0.82rem', color: BLUE, display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                    <i className="fa-solid fa-circle-info" style={{ marginTop: 1, flexShrink: 0 }} />
                    <span>Your password should be at least 8 characters and include uppercase letters, numbers, and special characters.</span>
                  </div>
                  <Field label="Current Password" icon="fa-lock" type="password" value={pwd.current} onChange={e => { setPwd(p => ({ ...p, current: e.target.value })); setPwdError('') }} placeholder="Enter current password" />
                  <Field label="New Password" icon="fa-lock" type="password" value={pwd.newPwd} onChange={e => { setPwd(p => ({ ...p, newPwd: e.target.value })); setPwdError('') }} placeholder="At least 8 characters" />
                  <Field label="Confirm New Password" icon="fa-lock" type="password" value={pwd.confirm} onChange={e => { setPwd(p => ({ ...p, confirm: e.target.value })); setPwdError('') }} placeholder="Repeat new password" />
                  {pwdError && (
                    <div style={{ background: 'var(--fc-red-soft)', border: '1px solid rgba(255,92,92,0.3)', borderRadius: 'var(--r-sm)', padding: '0.7rem 1rem', marginBottom: '1rem', fontSize: '0.82rem', color: RED, display: 'flex', alignItems: 'center', gap: 8 }}>
                      <i className="fa-solid fa-circle-exclamation" /> {pwdError}
                    </div>
                  )}
                  <button onClick={changePassword} disabled={pwdSaving} style={{
                    padding: '0.75rem 2rem', borderRadius: 'var(--r-pill)',
                    border: 'none', background: BLUE, cursor: pwdSaving ? 'not-allowed' : 'pointer',
                    fontFamily: 'var(--font-body)', fontSize: '0.9rem', fontWeight: 600, color: '#fff',
                    display: 'inline-flex', alignItems: 'center', gap: 8, opacity: pwdSaving ? 0.7 : 1,
                  }}>
                    {pwdSaving ? <><i className="fa-solid fa-spinner fa-spin" /> Updating...</> : <><i className="fa-solid fa-key" /> Update Password</>}
                  </button>
                </SettingsCard>
              )}

              {/* NOTIFICATIONS */}
              {activeTab === 'notifications' && (
                <SettingsCard icon="fa-bell" iconColor={AMBER} title="Notification Preferences" subtitle="Choose what alerts and updates you want to receive">
                  <Toggle checked={notifs.budgetAlerts}   onChange={v => setNotifs(n => ({ ...n, budgetAlerts: v }))}   label="Budget Alerts"        desc="Get notified when you approach or exceed a category limit" />
                  <Toggle checked={notifs.predictions}    onChange={v => setNotifs(n => ({ ...n, predictions: v }))}    label="AI Prediction Alerts" desc="Get warned when AI predicts overspending next month" />
                  <Toggle checked={notifs.goalMilestones} onChange={v => setNotifs(n => ({ ...n, goalMilestones: v }))} label="Goal Milestones"      desc="Get notified at 25%, 50%, 75%, and 100% of each goal" />
                  <Toggle checked={notifs.weeklyReport}   onChange={v => setNotifs(n => ({ ...n, weeklyReport: v }))}   label="Weekly Report"        desc="Receive a weekly summary of your financial activity" />
                  <Toggle checked={notifs.emailUpdates}   onChange={v => setNotifs(n => ({ ...n, emailUpdates: v }))}   label="Email Updates"        desc="Receive product updates and finance tips by email" />
                  <div style={{ marginTop: '1.25rem' }}>
                    <button onClick={saveNotifications} disabled={notifSaving} style={{
                      padding: '0.75rem 2rem', borderRadius: 'var(--r-pill)',
                      border: 'none', background: AMBER, cursor: notifSaving ? 'not-allowed' : 'pointer',
                      fontFamily: 'var(--font-body)', fontSize: '0.9rem', fontWeight: 600, color: '#fff',
                      display: 'inline-flex', alignItems: 'center', gap: 8, opacity: notifSaving ? 0.7 : 1,
                    }}>
                      {notifSaving ? <><i className="fa-solid fa-spinner fa-spin" /> Saving...</> : <><i className="fa-solid fa-floppy-disk" /> Save Preferences</>}
                    </button>
                  </div>
                </SettingsCard>
              )}

              {/* DANGER ZONE */}
              {activeTab === 'danger' && (
                <div style={{ background: 'var(--card)', border: '1px solid rgba(255,92,92,0.25)', borderRadius: 'var(--r-md)', overflow: 'hidden' }}>
                  <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid rgba(255,92,92,0.15)', background: 'rgba(255,92,92,0.04)', display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ width: 38, height: 38, borderRadius: 10, background: 'var(--fc-red-soft)', border: '1px solid rgba(255,92,92,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: RED }}>
                      <i className="fa-solid fa-triangle-exclamation" />
                    </div>
                    <div>
                      <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '0.95rem', fontWeight: 700, color: RED }}>Danger Zone</h3>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-3)', marginTop: 1 }}>These actions are permanent and cannot be undone</p>
                    </div>
                  </div>
                  <div style={{ padding: '1.5rem' }}>
                    {/* Sign out */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, padding: '1.25rem', background: 'var(--bg-3)', border: '1px solid var(--border)', borderRadius: 'var(--r-sm)', marginBottom: '1rem' }}>
                      <div>
                        <p style={{ fontWeight: 600, color: 'var(--text-1)', fontSize: '0.875rem', marginBottom: 3 }}>
                          <i className="fa-solid fa-right-from-bracket" style={{ color: AMBER, marginRight: 7 }} />Sign out of all devices
                        </p>
                        <p style={{ fontSize: '0.78rem', color: 'var(--text-3)' }}>This will end all active sessions on all your devices</p>
                      </div>
                      <button onClick={() => { logout(); navigate('/login') }} style={{
                        padding: '0.55rem 1.2rem', borderRadius: 'var(--r-pill)',
                        border: `1px solid ${AMBER}40`, background: `rgba(245,158,11,0.08)`,
                        cursor: 'pointer', fontFamily: 'var(--font-body)', fontSize: '0.85rem', fontWeight: 600, color: AMBER,
                        display: 'flex', alignItems: 'center', gap: 6,
                      }}>
                        <i className="fa-solid fa-right-from-bracket" style={{ fontSize: '0.8rem' }} /> Sign Out
                      </button>
                    </div>

                    {/* Delete account */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, padding: '1.25rem', background: 'var(--fc-red-soft)', border: '1px solid rgba(255,92,92,0.25)', borderRadius: 'var(--r-sm)' }}>
                      <div>
                        <p style={{ fontWeight: 600, color: RED, fontSize: '0.875rem', marginBottom: 3 }}>
                          <i className="fa-solid fa-trash" style={{ marginRight: 7 }} />Delete Account
                        </p>
                        <p style={{ fontSize: '0.78rem', color: 'var(--text-2)' }}>Permanently delete your account and all data. This cannot be undone.</p>
                      </div>
                      <button onClick={() => setDeleteModal(true)} style={{
                        padding: '0.55rem 1.2rem', borderRadius: 'var(--r-pill)',
                        border: 'none', background: RED, cursor: 'pointer',
                        fontFamily: 'var(--font-body)', fontSize: '0.85rem', fontWeight: 600, color: '#fff',
                        display: 'flex', alignItems: 'center', gap: 6,
                      }}>
                        <i className="fa-solid fa-trash" style={{ fontSize: '0.8rem' }} /> Delete Account
                      </button>
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      </main>

      {deleteModal && (
        <DeleteAccountModal
          onClose={() => setDeleteModal(false)}
          onConfirm={deleteAccount}
        />
      )}

      <Toast msg={toast.msg} type={toast.type} onClose={() => setToast({ msg: '', type: 'success' })} />

      <style>{`
        @media (max-width: 900px) {
          main { margin-left: 0 !important; }
          header { left: 0 !important; }
          .settings-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}
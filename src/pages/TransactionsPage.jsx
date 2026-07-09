import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'
import { useAuth } from '../context/AuthContext'

// ─────────────────────────────────────────
//  FinControl — TransactionsPage.jsx
//  Connected to real backend API
//  Colors: green #00c97a | blue #3b82f6 | black
//  Built for degree defense — Cameroon 🇨🇲
// ─────────────────────────────────────────

const GREEN = '#00c97a'
const BLUE  = '#3b82f6'
const RED   = '#ff5c5c'
const AMBER = '#f59e0b'

const CATEGORIES = ['All', 'Income', 'Food', 'Transport', 'Utilities', 'Health', 'Entertainment', 'Transfer', 'Savings', 'Other']

const CATEGORY_ICONS = {
  Income:        'fa-arrow-down-to-line',
  Food:          'fa-utensils',
  Transport:     'fa-car',
  Utilities:     'fa-bolt',
  Health:        'fa-heart-pulse',
  Entertainment: 'fa-film',
  Transfer:      'fa-right-left',
  Savings:       'fa-piggy-bank',
  Other:         'fa-tag',
}

const CATEGORY_COLORS = {
  Income:        GREEN,
  Food:          AMBER,
  Transport:     BLUE,
  Utilities:     '#a855f7',
  Health:        RED,
  Entertainment: '#ec4899',
  Transfer:      '#64748b',
  Savings:       '#06b6d4',
  Other:         '#94a3b8',
}

function fmt(n) { return 'XAF ' + Math.abs(Number(n)).toLocaleString() }

function fmtDate(d) {
  return new Date(d).toLocaleDateString('en-GB', {
    day: '2-digit', month: 'short', year: 'numeric',
  })
}

// ── Logo ──────────────────────────────────
function Logo() {
  return (
    <Link to="/" style={{
      display: 'flex', alignItems: 'center', gap: 10,
      fontFamily: 'var(--font-head)', fontSize: '1.2rem',
      fontWeight: 800, color: 'var(--text-1)', textDecoration: 'none',
    }}>
      <div style={{
        width: 34, height: 34, borderRadius: 9, background: GREEN,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
          stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2L2 7l10 5 10-5-10-5z"/>
          <path d="M2 17l10 5 10-5"/>
          <path d="M2 12l10 5 10-5"/>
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
      position: 'fixed', top: 0, left: sideOpen ? 0 : -250,
      width: 250, height: '100vh', zIndex: 50,
      background: 'var(--bg-2)', borderRight: '1px solid var(--border)',
      display: 'flex', flexDirection: 'column',
      transition: 'left var(--tr)', overflowY: 'auto',
    }}>
      <div style={{
        height: 64, display: 'flex', alignItems: 'center',
        padding: '0 1.25rem', borderBottom: '1px solid var(--border)', flexShrink: 0,
      }}>
        <Logo />
      </div>
      <nav style={{ flex: 1, padding: '1rem 0.75rem', display: 'flex', flexDirection: 'column', gap: 4 }}>
        <p style={{
          fontSize: '0.65rem', fontWeight: 600, letterSpacing: '0.1em',
          textTransform: 'uppercase', color: 'var(--text-3)',
          padding: '0 0.5rem', marginBottom: '0.5rem',
        }}>Main Menu</p>
        {links.map(link => {
          const isActive = link.to === '/transactions'
          return (
            <Link key={link.to} to={link.to} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '0.7rem 1rem', borderRadius: 'var(--r-sm)',
              fontSize: '0.875rem', fontWeight: 500,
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
          display: 'flex', alignItems: 'center', gap: 10,
          width: '100%', padding: '0.7rem 1rem', borderRadius: 'var(--r-sm)',
          background: 'none', border: '1px solid transparent', cursor: 'pointer',
          color: 'var(--text-2)', fontSize: '0.875rem', fontWeight: 500,
          transition: 'all var(--tr-fast)',
        }}
        onMouseEnter={e => { e.currentTarget.style.background = 'var(--fc-red-soft)'; e.currentTarget.style.color = RED }}
        onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-2)' }}
        >
          <i className="fa-solid fa-right-from-bracket" style={{ width: 18, textAlign: 'center' }} />
          Sign out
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
      position: 'fixed', top: 0, left: 250, right: 0, zIndex: 40,
      height: 64, background: 'var(--bg-2)',
      borderBottom: '1px solid var(--border)',
      display: 'flex', alignItems: 'center',
      justifyContent: 'space-between', padding: '0 1.75rem',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <button onClick={onMenuToggle} className="sidebar-toggle" style={{
          background: 'none', border: 'none', cursor: 'pointer',
          color: 'var(--text-2)', fontSize: '1.1rem', display: 'none',
        }}>
          <i className="fa-solid fa-bars" />
        </button>
        <div>
          <h1 style={{ fontFamily: 'var(--font-head)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-1)', lineHeight: 1 }}>
            Transactions
          </h1>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-3)', marginTop: 2 }}>Manage your income and expenses</p>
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
          }}>
            {user?.firstName?.[0]}{user?.lastName?.[0]}
          </div>
          <span style={{ fontSize: '0.82rem', fontWeight: 500, color: 'var(--text-1)' }}>{user?.firstName}</span>
        </div>
      </div>
    </header>
  )
}

// ── Add / Edit Modal ──────────────────────
function TransactionModal({ tx, onClose, onSave }) {
  const isEdit = !!tx?._id
  const [form, setForm] = useState({
    desc:     tx?.description || tx?.desc || '',
    amount:   tx ? Math.abs(tx.amount) : '',
    type:     tx?.type     || 'expense',
    category: tx?.category || 'Food',
    date:     tx?.date ? new Date(tx.date).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
  })
  const [errors, setErrors] = useState({})

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const validate = () => {
    const e = {}
    if (!form.desc.trim())                                      e.desc   = 'Description is required'
    if (!form.amount || isNaN(form.amount) || Number(form.amount) <= 0) e.amount = 'Enter a valid amount'
    if (!form.date)                                             e.date   = 'Date is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSave = () => {
    if (!validate()) return
    onSave({
      _id:         tx?._id,
      description: form.desc,
      amount:      form.type === 'income' ? Math.abs(Number(form.amount)) : -Math.abs(Number(form.amount)),
      type:        form.type,
      category:    form.category,
      date:        form.date,
    })
  }

  const inputStyle = (err) => ({
    width: '100%', padding: '0.7rem 1rem',
    borderRadius: 'var(--r-sm)',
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
        width: '100%', maxWidth: 460,
        boxShadow: 'var(--shadow-lg)',
        animation: 'fc-modal-in 0.3s cubic-bezier(0.34,1.56,0.64,1) both',
      }}>
        {/* Header */}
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
              {isEdit ? 'Edit Transaction' : 'Add Transaction'}
            </h3>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-2)', fontSize: '1.1rem' }}>
            <i className="fa-solid fa-xmark" />
          </button>
        </div>

        {/* Type toggle */}
        <div style={{
          display: 'flex', background: 'var(--bg-3)',
          border: '1px solid var(--border)', borderRadius: 'var(--r-sm)',
          padding: 4, marginBottom: '1.25rem', gap: 4,
        }}>
          {['income', 'expense'].map(t => (
            <button key={t} onClick={() => set('type', t)} style={{
              flex: 1, padding: '0.55rem', borderRadius: 'var(--r-xs)',
              border: 'none', cursor: 'pointer',
              fontFamily: 'var(--font-body)', fontSize: '0.875rem', fontWeight: 500,
              background: form.type === t ? (t === 'income' ? GREEN : RED) : 'transparent',
              color: form.type === t ? '#fff' : 'var(--text-2)',
              transition: 'all var(--tr)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
            }}>
              <i className={`fa-solid ${t === 'income' ? 'fa-arrow-down-to-line' : 'fa-arrow-up-from-line'}`} style={{ fontSize: '0.8rem' }} />
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        {/* Description */}
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 500, color: 'var(--text-2)', marginBottom: '0.4rem' }}>Description</label>
          <input value={form.desc} onChange={e => set('desc', e.target.value)}
            placeholder="e.g. Salary, Marché Central..." style={inputStyle(errors.desc)} />
          {errors.desc && <p style={{ fontSize: '0.75rem', color: RED, marginTop: 3 }}><i className="fa-solid fa-circle-exclamation" /> {errors.desc}</p>}
        </div>

        {/* Amount + Date */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: '1rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 500, color: 'var(--text-2)', marginBottom: '0.4rem' }}>Amount (XAF)</label>
            <input type="number" value={form.amount} onChange={e => set('amount', e.target.value)}
              placeholder="0" min="0" style={inputStyle(errors.amount)} />
            {errors.amount && <p style={{ fontSize: '0.75rem', color: RED, marginTop: 3 }}><i className="fa-solid fa-circle-exclamation" /> {errors.amount}</p>}
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 500, color: 'var(--text-2)', marginBottom: '0.4rem' }}>Date</label>
            <input type="date" value={form.date} onChange={e => set('date', e.target.value)} style={inputStyle(errors.date)} />
            {errors.date && <p style={{ fontSize: '0.75rem', color: RED, marginTop: 3 }}><i className="fa-solid fa-circle-exclamation" /> {errors.date}</p>}
          </div>
        </div>

        {/* Category */}
        <div style={{ marginBottom: '1.5rem' }}>
          <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 500, color: 'var(--text-2)', marginBottom: '0.4rem' }}>Category</label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {CATEGORIES.filter(c => c !== 'All').map(cat => (
              <button key={cat} onClick={() => set('category', cat)} style={{
                padding: '0.35rem 0.85rem', borderRadius: 'var(--r-pill)',
                border: `1px solid ${form.category === cat ? (CATEGORY_COLORS[cat] || GREEN) : 'var(--border-md)'}`,
                background: form.category === cat ? `${CATEGORY_COLORS[cat] || GREEN}18` : 'transparent',
                color: form.category === cat ? (CATEGORY_COLORS[cat] || GREEN) : 'var(--text-2)',
                fontSize: '0.78rem', fontWeight: 500, cursor: 'pointer',
                transition: 'all var(--tr-fast)',
              }}>
                <i className={`fa-solid ${CATEGORY_ICONS[cat] || 'fa-tag'}`} style={{ marginRight: 5, fontSize: '0.7rem' }} />
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: 10 }}>
          <button onClick={onClose} style={{
            flex: 1, padding: '0.75rem', borderRadius: 'var(--r-pill)',
            border: '1px solid var(--border-md)', background: 'transparent',
            cursor: 'pointer', fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: 'var(--text-2)',
          }}>Cancel</button>
          <button onClick={handleSave} style={{
            flex: 2, padding: '0.75rem', borderRadius: 'var(--r-pill)',
            border: 'none', background: GREEN, cursor: 'pointer',
            fontFamily: 'var(--font-body)', fontSize: '0.9rem', fontWeight: 600, color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          }}>
            <i className={`fa-solid ${isEdit ? 'fa-floppy-disk' : 'fa-plus'}`} />
            {isEdit ? 'Save Changes' : 'Add Transaction'}
          </button>
        </div>
      </div>
    </div>
  )
}

// ── Delete Modal ──────────────────────────
function DeleteModal({ tx, onClose, onConfirm }) {
  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 200,
      background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem',
    }} onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{
        background: 'var(--card)', border: '1px solid var(--border-md)',
        borderRadius: 'var(--r-lg)', padding: '2rem',
        width: '100%', maxWidth: 380, textAlign: 'center',
        boxShadow: 'var(--shadow-lg)',
        animation: 'fc-modal-in 0.3s cubic-bezier(0.34,1.56,0.64,1) both',
      }}>
        <div style={{
          width: 52, height: 52, borderRadius: '50%',
          background: 'var(--fc-red-soft)', border: '1px solid rgba(255,92,92,0.25)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 1.25rem', color: RED, fontSize: '1.3rem',
        }}>
          <i className="fa-solid fa-trash" />
        </div>
        <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-1)', marginBottom: '0.5rem' }}>
          Delete Transaction
        </h3>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-2)', marginBottom: '0.5rem', lineHeight: 1.6 }}>
          Are you sure you want to delete:
        </p>
        <p style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-1)', marginBottom: '1.5rem' }}>
          "{tx?.description || tx?.desc}"
        </p>
        <div style={{ display: 'flex', gap: 10 }}>
          <button onClick={onClose} style={{
            flex: 1, padding: '0.75rem', borderRadius: 'var(--r-pill)',
            border: '1px solid var(--border-md)', background: 'transparent',
            cursor: 'pointer', fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: 'var(--text-2)',
          }}>Cancel</button>
          <button onClick={onConfirm} style={{
            flex: 1, padding: '0.75rem', borderRadius: 'var(--r-pill)',
            border: 'none', background: RED, cursor: 'pointer',
            fontFamily: 'var(--font-body)', fontSize: '0.9rem', fontWeight: 600, color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
          }}>
            <i className="fa-solid fa-trash" /> Delete
          </button>
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────
//  MAIN PAGE
// ─────────────────────────────────────────
export default function TransactionsPage() {
  const { user } = useAuth()
  const [sideOpen, setSideOpen]   = useState(true)
  const [transactions, setTransactions] = useState([])
  const [loading, setLoading]     = useState(true)
  const [totalCount, setTotalCount] = useState(0)

  // Filters
  const [search, setSearch]   = useState('')
  const [filterType, setType] = useState('all')
  const [filterCat, setCat]   = useState('All')
  const [sortBy, setSort]     = useState('date-desc')
  const [page, setPage]       = useState(1)
  const PER_PAGE = 8

  // Modals
  const [addModal, setAddModal] = useState(false)
  const [editTx, setEditTx]     = useState(null)
  const [deleteTx, setDeleteTx] = useState(null)

  const token = localStorage.getItem('fc-token')

  // ── Load transactions from API ─────────
  const loadTransactions = async () => {
    try {
      setLoading(true)
      const params = new URLSearchParams()
      if (filterType !== 'all') params.append('type', filterType)
      if (filterCat !== 'All')  params.append('category', filterCat)
      if (search)               params.append('search', search)
      params.append('sort',  sortBy)
      params.append('page',  page)
      params.append('limit', PER_PAGE)

      const res  = await fetch(`http://localhost:5000/api/transactions?${params}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await res.json()
      setTransactions(data.transactions || [])
      setTotalCount(data.total || 0)
    } catch (err) {
      console.error('Failed to load transactions:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadTransactions()
  }, [filterType, filterCat, search, sortBy, page])

  // ── Summary stats ──────────────────────
  const totalIncome   = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0)
  const totalExpenses = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + Math.abs(t.amount), 0)
  const balance       = totalIncome - totalExpenses
  const totalPages    = Math.ceil(totalCount / PER_PAGE)

  // ── Save (create or update) ────────────
  const handleSave = async (tx) => {
    try {
      if (tx._id) {
        const res     = await fetch(`http://localhost:5000/api/transactions/${tx._id}`, {
          method:  'PUT',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
          body:    JSON.stringify(tx),
        })
        const updated = await res.json()
        setTransactions(prev => prev.map(t => t._id === tx._id ? updated : t))
      } else {
        const res     = await fetch('http://localhost:5000/api/transactions', {
          method:  'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
          body:    JSON.stringify(tx),
        })
        const created = await res.json()
        setTransactions(prev => [created, ...prev])
        setTotalCount(prev => prev + 1)
      }
      setAddModal(false)
      setEditTx(null)
    } catch (err) {
      console.error('Failed to save transaction:', err)
    }
  }

  // ── Delete ─────────────────────────────
  const handleDelete = async () => {
    try {
      await fetch(`http://localhost:5000/api/transactions/${deleteTx._id}`, {
        method:  'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      })
      setTransactions(prev => prev.filter(t => t._id !== deleteTx._id))
      setTotalCount(prev => prev - 1)
      setDeleteTx(null)
    } catch (err) {
      console.error('Failed to delete transaction:', err)
    }
  }

  // ── CSV Export ─────────────────────────
  const exportCSV = async () => {
    try {
      const res  = await fetch('http://localhost:5000/api/transactions/export', {
        headers: { Authorization: `Bearer ${token}` },
      })
      const blob = await res.blob()
      const url  = URL.createObjectURL(blob)
      const a    = document.createElement('a')
      a.href = url
      a.download = `fincontrol-transactions-${new Date().toISOString().split('T')[0]}.csv`
      a.click()
      URL.revokeObjectURL(url)
    } catch (err) {
      console.error('Export failed:', err)
    }
  }

  const btnStyle = (active, color = GREEN) => ({
    padding: '0.45rem 1rem', borderRadius: 'var(--r-pill)',
    border: `1px solid ${active ? color : 'var(--border-md)'}`,
    background: active ? `${color}18` : 'transparent',
    color: active ? color : 'var(--text-2)',
    fontSize: '0.8rem', fontWeight: 500, cursor: 'pointer',
    transition: 'all var(--tr-fast)', fontFamily: 'var(--font-body)',
  })

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', fontFamily: 'var(--font-body)' }}>
      <Sidebar sideOpen={sideOpen} />
      <Topbar onMenuToggle={() => setSideOpen(!sideOpen)} user={user} />

      <main style={{ marginLeft: sideOpen ? 250 : 0, paddingTop: 64, transition: 'margin-left var(--tr)' }}>
        <div style={{ padding: '2rem' }}>

          {/* ── PAGE HEADER ── */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: '1.75rem' }}>
            <div>
              <h2 style={{ fontFamily: 'var(--font-head)', fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-1)', marginBottom: 3 }}>
                All Transactions
              </h2>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-3)' }}>
                {totalCount} total transactions
              </p>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button onClick={exportCSV} style={{ ...btnStyle(false), display: 'flex', alignItems: 'center', gap: 7 }}>
                <i className="fa-solid fa-file-export" style={{ fontSize: '0.8rem' }} />
                Export CSV
              </button>
              <button onClick={() => setAddModal(true)} style={{
                padding: '0.55rem 1.25rem', borderRadius: 'var(--r-pill)',
                border: 'none', background: GREEN, cursor: 'pointer',
                fontFamily: 'var(--font-body)', fontSize: '0.875rem', fontWeight: 600,
                color: '#fff', display: 'flex', alignItems: 'center', gap: 8,
              }}>
                <i className="fa-solid fa-plus" /> Add Transaction
              </button>
            </div>
          </div>

          {/* ── SUMMARY CARDS ── */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '1rem', marginBottom: '1.75rem' }}>
            {[
              { label: 'Total Income',   value: fmt(totalIncome),   icon: 'fa-arrow-down-to-line', color: GREEN },
              { label: 'Total Expenses', value: fmt(totalExpenses), icon: 'fa-arrow-up-from-line', color: RED },
              { label: 'Net Balance',    value: fmt(balance),       icon: 'fa-scale-balanced',     color: balance >= 0 ? GREEN : RED },
              { label: 'Transactions',   value: totalCount,         icon: 'fa-list',               color: BLUE },
            ].map(s => (
              <div key={s.label} style={{
                background: 'var(--card)', border: '1px solid var(--border)',
                borderRadius: 'var(--r-md)', padding: '1.1rem 1.25rem',
                display: 'flex', alignItems: 'center', gap: 12,
              }}>
                <div style={{ width: 36, height: 36, borderRadius: 9, flexShrink: 0, background: `${s.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <i className={`fa-solid ${s.icon}`} style={{ color: s.color, fontSize: '0.9rem' }} />
                </div>
                <div>
                  <p style={{ fontSize: '0.72rem', color: 'var(--text-3)', marginBottom: 2 }}>{s.label}</p>
                  <p style={{ fontFamily: 'var(--font-head)', fontSize: '1rem', fontWeight: 700, color: s.color }}>{s.value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* ── FILTERS ── */}
          <div style={{
            background: 'var(--card)', border: '1px solid var(--border)',
            borderRadius: 'var(--r-md)', padding: '1.1rem 1.25rem',
            marginBottom: '1.25rem',
            display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center',
          }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 8,
              background: 'var(--bg-3)', border: '1px solid var(--border)',
              borderRadius: 'var(--r-pill)', padding: '0.45rem 1rem', flex: '1 1 200px',
            }}>
              <i className="fa-solid fa-magnifying-glass" style={{ color: 'var(--text-3)', fontSize: '0.8rem' }} />
              <input
                value={search}
                onChange={e => { setSearch(e.target.value); setPage(1) }}
                placeholder="Search transactions..."
                style={{ background: 'none', border: 'none', outline: 'none', fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'var(--text-1)', width: '100%' }}
              />
              {search && (
                <button onClick={() => setSearch('')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-3)', fontSize: '0.8rem' }}>
                  <i className="fa-solid fa-xmark" />
                </button>
              )}
            </div>

            <div style={{ display: 'flex', gap: 6 }}>
              {['all','income','expense'].map(t => (
                <button key={t} onClick={() => { setType(t); setPage(1) }}
                  style={btnStyle(filterType === t, t === 'income' ? GREEN : t === 'expense' ? RED : BLUE)}>
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </button>
              ))}
            </div>

            <select value={filterCat} onChange={e => { setCat(e.target.value); setPage(1) }} style={{
              padding: '0.45rem 1rem', borderRadius: 'var(--r-pill)',
              border: '1px solid var(--border-md)', background: 'var(--bg-3)',
              color: 'var(--text-1)', fontFamily: 'var(--font-body)', fontSize: '0.8rem', outline: 'none', cursor: 'pointer',
            }}>
              {CATEGORIES.map(c => <option key={c}>{c}</option>)}
            </select>

            <select value={sortBy} onChange={e => setSort(e.target.value)} style={{
              padding: '0.45rem 1rem', borderRadius: 'var(--r-pill)',
              border: '1px solid var(--border-md)', background: 'var(--bg-3)',
              color: 'var(--text-1)', fontFamily: 'var(--font-body)', fontSize: '0.8rem', outline: 'none', cursor: 'pointer',
            }}>
              <option value="date-desc">Newest first</option>
              <option value="date-asc">Oldest first</option>
              <option value="amount-desc">Highest amount</option>
              <option value="amount-asc">Lowest amount</option>
            </select>

            <span style={{ fontSize: '0.78rem', color: 'var(--text-3)', marginLeft: 'auto' }}>
              {totalCount} result{totalCount !== 1 ? 's' : ''}
            </span>
          </div>

          {/* ── TRANSACTIONS TABLE ── */}
          <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 'var(--r-md)', overflow: 'hidden' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr auto', padding: '0.85rem 1.25rem', borderBottom: '1px solid var(--border)', background: 'var(--bg-3)' }}>
              {['Description', 'Category', 'Date', 'Amount', 'Actions'].map(h => (
                <span key={h} style={{ fontSize: '0.72rem', fontWeight: 600, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.07em' }}>{h}</span>
              ))}
            </div>

            {loading ? (
              <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-3)' }}>
                <i className="fa-solid fa-spinner fa-spin" style={{ fontSize: '1.5rem', marginBottom: '0.75rem', display: 'block', color: GREEN }} />
                <p>Loading transactions...</p>
              </div>
            ) : transactions.length === 0 ? (
              <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-3)' }}>
                <i className="fa-solid fa-inbox" style={{ fontSize: '2rem', marginBottom: '0.75rem', display: 'block' }} />
                <p style={{ fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--text-2)' }}>No transactions yet</p>
                <p style={{ fontSize: '0.82rem', marginBottom: '1.25rem' }}>Click Add Transaction to record your first entry</p>
                <button onClick={() => setAddModal(true)} style={{
                  padding: '0.6rem 1.5rem', borderRadius: 'var(--r-pill)',
                  border: 'none', background: GREEN, cursor: 'pointer',
                  color: '#fff', fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.85rem',
                }}>
                  <i className="fa-solid fa-plus" style={{ marginRight: 7 }} /> Add Transaction
                </button>
              </div>
            ) : transactions.map((tx, i) => (
              <div key={tx._id} style={{
                display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr auto',
                padding: '0.9rem 1.25rem',
                borderBottom: i < transactions.length - 1 ? '1px solid var(--border)' : 'none',
                alignItems: 'center', transition: 'background var(--tr-fast)',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-3)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{
                    width: 34, height: 34, borderRadius: 9, flexShrink: 0,
                    background: `${CATEGORY_COLORS[tx.category] || GREEN}18`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <i className={`fa-solid ${CATEGORY_ICONS[tx.category] || 'fa-tag'}`}
                      style={{ fontSize: '0.82rem', color: CATEGORY_COLORS[tx.category] || GREEN }} />
                  </div>
                  <div>
                    <p style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-1)', marginBottom: 1 }}>{tx.description}</p>
                    <p style={{ fontSize: '0.72rem', color: 'var(--text-3)' }}>
                      <i className={`fa-solid ${tx.type === 'income' ? 'fa-arrow-down-to-line' : 'fa-arrow-up-from-line'}`} style={{ marginRight: 4 }} />
                      {tx.type}
                    </p>
                  </div>
                </div>

                <span style={{
                  display: 'inline-flex', alignItems: 'center', gap: 5,
                  padding: '0.22rem 0.7rem', borderRadius: 'var(--r-pill)',
                  fontSize: '0.72rem', fontWeight: 500,
                  background: `${CATEGORY_COLORS[tx.category] || GREEN}18`,
                  color: CATEGORY_COLORS[tx.category] || GREEN,
                }}>
                  {tx.category}
                </span>

                <span style={{ fontSize: '0.82rem', color: 'var(--text-2)' }}>{fmtDate(tx.date)}</span>

                <span style={{
                  fontFamily: 'var(--font-head)', fontSize: '0.9rem', fontWeight: 700,
                  color: tx.type === 'income' ? GREEN : RED,
                }}>
                  {tx.type === 'income' ? '+' : '-'}{fmt(tx.amount)}
                </span>

                <div style={{ display: 'flex', gap: 6 }}>
                  <button onClick={() => setEditTx(tx)} style={{
                    width: 30, height: 30, borderRadius: 7, border: '1px solid var(--border-md)',
                    background: 'var(--bg-3)', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', color: BLUE,
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'rgba(59,130,246,0.1)'; e.currentTarget.style.borderColor = 'rgba(59,130,246,0.3)' }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'var(--bg-3)'; e.currentTarget.style.borderColor = 'var(--border-md)' }}
                  title="Edit">
                    <i className="fa-solid fa-pen" style={{ fontSize: '0.72rem' }} />
                  </button>
                  <button onClick={() => setDeleteTx(tx)} style={{
                    width: 30, height: 30, borderRadius: 7, border: '1px solid var(--border-md)',
                    background: 'var(--bg-3)', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', color: RED,
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'var(--fc-red-soft)'; e.currentTarget.style.borderColor = 'rgba(255,92,92,0.3)' }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'var(--bg-3)'; e.currentTarget.style.borderColor = 'var(--border-md)' }}
                  title="Delete">
                    <i className="fa-solid fa-trash" style={{ fontSize: '0.72rem' }} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* ── PAGINATION ── */}
          {totalPages > 1 && (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '1.25rem', flexWrap: 'wrap', gap: 10 }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-3)' }}>
                Page {page} of {totalPages} — {totalCount} results
              </span>
              <div style={{ display: 'flex', gap: 6 }}>
                <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} style={{
                  padding: '0.45rem 1rem', borderRadius: 'var(--r-pill)',
                  border: '1px solid var(--border-md)', background: 'var(--bg-3)',
                  cursor: page === 1 ? 'not-allowed' : 'pointer',
                  color: page === 1 ? 'var(--text-3)' : 'var(--text-1)', fontSize: '0.82rem',
                }}>
                  <i className="fa-solid fa-chevron-left" style={{ marginRight: 5 }} /> Prev
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
                  <button key={n} onClick={() => setPage(n)} style={{
                    width: 34, height: 34, borderRadius: 'var(--r-pill)',
                    border: `1px solid ${page === n ? GREEN : 'var(--border-md)'}`,
                    background: page === n ? `${GREEN}18` : 'var(--bg-3)',
                    color: page === n ? GREEN : 'var(--text-2)',
                    fontSize: '0.82rem', cursor: 'pointer', fontWeight: page === n ? 600 : 400,
                  }}>{n}</button>
                ))}
                <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} style={{
                  padding: '0.45rem 1rem', borderRadius: 'var(--r-pill)',
                  border: '1px solid var(--border-md)', background: 'var(--bg-3)',
                  cursor: page === totalPages ? 'not-allowed' : 'pointer',
                  color: page === totalPages ? 'var(--text-3)' : 'var(--text-1)', fontSize: '0.82rem',
                }}>
                  Next <i className="fa-solid fa-chevron-right" style={{ marginLeft: 5 }} />
                </button>
              </div>
            </div>
          )}

        </div>
      </main>

      {addModal  && <TransactionModal onClose={() => setAddModal(false)} onSave={handleSave} />}
      {editTx    && <TransactionModal tx={editTx} onClose={() => setEditTx(null)} onSave={handleSave} />}
      {deleteTx  && <DeleteModal tx={deleteTx} onClose={() => setDeleteTx(null)} onConfirm={handleDelete} />}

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
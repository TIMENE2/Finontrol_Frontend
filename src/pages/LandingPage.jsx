import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'

// ─────────────────────────────────────────
//  FinControl — LandingPage.jsx
//  Colors: green #00c97a | blue #3b82f6 | black
//  Built for degree defense — Cameroon
// ─────────────────────────────────────────

const GREEN = '#00c97a'
const BLUE  = '#3b82f6'

// ── Logo ──────────────────────────────────
function Logo() {
  return (
    <Link to="/" style={{
      display: 'flex', alignItems: 'center', gap: 10,
      fontFamily: 'var(--font-head)', fontSize: '1.3rem',
      fontWeight: 800, color: 'var(--text-1)', textDecoration: 'none',
    }}>
      <div style={{
        width: 36, height: 36, borderRadius: 10, background: GREEN,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
          stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2L2 7l10 5 10-5-10-5z"/>
          <path d="M2 17l10 5 10-5"/>
          <path d="M2 12l10 5 10-5"/>
        </svg>
      </div>
      Fin<span style={{ color: GREEN }}>Control</span>
    </Link>
  )
}

// ── Scroll reveal hook ────────────────────
function useReveal() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect() } },
      { threshold: 0.1 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])
  return { ref, visible }
}

function Reveal({ children, delay = 0 }) {
  const { ref, visible } = useReveal()
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? 'translateY(0)' : 'translateY(24px)',
      transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
    }}>
      {children}
    </div>
  )
}

// ── Image box with placeholder ────────────
function ImgBox({ src, alt, style = {}, radius = '18px' }) {
  const [err, setErr] = useState(false)
  return (
    <div style={{
      borderRadius: radius, overflow: 'hidden',
      background: 'var(--bg-3)', border: '1px solid var(--border)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      position: 'relative', ...style,
    }}>
      {src && !err ? (
        <img src={src} alt={alt} onError={() => setErr(true)}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
      ) : (
        <div style={{
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          gap: 8, padding: '2rem', textAlign: 'center',
          color: 'var(--text-3)', fontSize: '0.78rem', lineHeight: 1.6,
        }}>
          <i className="fa-solid fa-image" style={{ fontSize: '2rem', color: GREEN, opacity: 0.35 }} />
          <p><strong style={{ color: GREEN, opacity: 0.6 }}>{alt}</strong><br />
            Add to <code style={{ fontSize: '0.7rem' }}>public/images/</code></p>
        </div>
      )}
    </div>
  )
}

// ── Navbar ────────────────────────────────
function Navbar() {
  const { isDark, toggleTheme } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      height: 68,
      background: 'var(--nav-bg)',
      backdropFilter: 'blur(18px)',
      borderBottom: '1px solid var(--border)',
      boxShadow: scrolled ? 'var(--shadow-sm)' : 'none',
      transition: 'all var(--tr)',
    }}>
      <div style={{
        maxWidth: 1200, margin: '0 auto', padding: '0 2rem',
        height: '100%', display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', gap: '1.5rem',
      }}>
        <Logo />

        {/* Desktop links */}
        <ul style={{
          display: 'flex', gap: '2rem', listStyle: 'none',
          margin: 0, padding: 0,
        }}>
          {['About', 'Services', 'Mission', 'FAQ'].map(item => (
            <li key={item} style={{ display: 'flex' }}>
              <a href={`#${item.toLowerCase()}`} style={{
                fontFamily: 'var(--font-body)', fontSize: '0.875rem',
                color: 'var(--text-2)', textDecoration: 'none',
                transition: 'color var(--tr)', fontWeight: 400,
              }}
                onMouseEnter={e => e.target.style.color = GREEN}
                onMouseLeave={e => e.target.style.color = 'var(--text-2)'}
              >{item}</a>
            </li>
          ))}
        </ul>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button onClick={toggleTheme} style={{
            width: 38, height: 38, borderRadius: '50%',
            border: '1px solid var(--border-md)', background: 'var(--bg-3)',
            cursor: 'pointer', display: 'flex', alignItems: 'center',
            justifyContent: 'center', color: 'var(--text-2)', fontSize: '0.9rem',
            transition: 'all var(--tr)',
          }}>
            <i className={`fa-solid ${isDark ? 'fa-sun' : 'fa-moon'}`} />
          </button>
          <Link to="/login" style={{
            padding: '0.5rem 1.2rem', borderRadius: '999px',
            border: '1px solid var(--border-md)', background: 'transparent',
            color: 'var(--text-1)', textDecoration: 'none',
            fontSize: '0.875rem', fontWeight: 500,
            transition: 'all var(--tr)',
          }}>Sign In</Link>
          <Link to="/register" style={{
            padding: '0.55rem 1.4rem', borderRadius: '999px',
            border: 'none', background: GREEN,
            color: '#fff', textDecoration: 'none',
            fontSize: '0.875rem', fontWeight: 600,
            transition: 'all var(--tr)',
            display: 'flex', alignItems: 'center', gap: 6,
          }}>
            <i className="fa-solid fa-rocket" style={{ fontSize: '0.75rem' }} />
            Get Started
          </Link>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 99, background: 'var(--bg)',
          display: 'flex', flexDirection: 'column', padding: '5rem 2rem 2rem', gap: '1.5rem',
        }}>
          <button onClick={() => setMenuOpen(false)} style={{
            position: 'absolute', top: '1.2rem', right: '1.5rem',
            background: 'none', border: 'none', fontSize: '1.5rem',
            color: 'var(--text-1)', cursor: 'pointer',
          }}>
            <i className="fa-solid fa-xmark" />
          </button>
          {['about', 'services', 'mission', 'faq'].map(item => (
            <a key={item} href={`#${item}`} onClick={() => setMenuOpen(false)} style={{
              fontFamily: 'var(--font-head)', fontSize: '1.4rem', fontWeight: 700,
              color: 'var(--text-1)', textDecoration: 'none', textTransform: 'capitalize',
              borderBottom: '1px solid var(--border)', paddingBottom: '1rem',
            }}>{item}</a>
          ))}
          <Link to="/login" onClick={() => setMenuOpen(false)} style={{
            padding: '0.8rem', borderRadius: '999px', border: '1px solid var(--border-md)',
            textAlign: 'center', color: 'var(--text-1)', textDecoration: 'none', fontWeight: 500,
          }}>Sign In</Link>
          <Link to="/register" onClick={() => setMenuOpen(false)} style={{
            padding: '0.8rem', borderRadius: '999px', background: GREEN,
            textAlign: 'center', color: '#fff', textDecoration: 'none', fontWeight: 600,
          }}>Get Started Free</Link>
        </div>
      )}
    </nav>
  )
}

// ── Hero ──────────────────────────────────
function Hero() {
  return (
    <section style={{
      minHeight: '100vh', paddingTop: 68,
      background: 'var(--bg)', position: 'relative', overflow: 'hidden',
      display: 'flex', alignItems: 'center',
    }}>
      {/* Grid background */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
        backgroundSize: '44px 44px', opacity: 0.4, pointerEvents: 'none',
      }} />
      {/* Green glow */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse 75% 55% at 68% 42%, rgba(0,201,122,0.13) 0%, transparent 68%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '4rem 2rem', width: '100%' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '4rem', alignItems: 'center',
        }}>
          {/* Left: text */}
          <Reveal>
            {/* Live badge */}
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'rgba(0,201,122,0.08)', border: '1px solid rgba(0,201,122,0.25)',
              borderRadius: '999px', padding: '0.35rem 0.9rem',
              fontSize: '0.75rem', fontWeight: 500, color: GREEN,
              marginBottom: '1.5rem',
            }}>
              <div style={{
                width: 6, height: 6, borderRadius: '50%', background: GREEN,
                animation: 'fc-blink 1.6s ease-in-out infinite',
              }} />
              Welcome to FinControl — Cameroon
              <i className="fa-solid fa-flag" style={{ fontSize: '0.7rem' }} />
            </div>

            <h1 style={{
              fontFamily: 'var(--font-head)',
              fontSize: 'clamp(2.4rem, 5vw, 3.8rem)',
              fontWeight: 800, lineHeight: 1.08,
              color: 'var(--text-1)', marginBottom: '1.2rem',
            }}>
              Best Finance<br />
              Solutions for<br />
              <span style={{ color: BLUE }}>Your Future</span>
            </h1>

            <p style={{
              fontSize: '1.05rem', lineHeight: 1.75,
              color: 'var(--text-2)', maxWidth: 460,
              marginBottom: '2rem', fontWeight: 300,
            }}>
              A smart personal finance manager that tracks your spending,
              predicts your budget, and helps you build wealth —
              built for Cameroonians.
            </p>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
              <Link to="/register" style={{
                padding: '0.8rem 2rem', borderRadius: '999px',
                background: GREEN, color: '#fff', textDecoration: 'none',
                fontWeight: 600, fontSize: '1rem',
                display: 'flex', alignItems: 'center', gap: 8,
                transition: 'all var(--tr)',
              }}>
                <i className="fa-solid fa-rocket" />
                Discover More
              </Link>
              <Link to="/login" style={{
                padding: '0.8rem 2rem', borderRadius: '999px',
                border: '1px solid var(--border-md)', background: 'transparent',
                color: 'var(--text-1)', textDecoration: 'none',
                fontWeight: 500, fontSize: '1rem',
                display: 'flex', alignItems: 'center', gap: 8,
              }}>
                <i className="fa-solid fa-arrow-right-to-bracket" />
                Sign In
              </Link>
            </div>

            {/* Stats */}
            <div style={{ display: 'flex', gap: '2.5rem', flexWrap: 'wrap' }}>
              {[
                { num: '35+',     label: 'Trusted Users' },
                { num: '98%',      label: 'Satisfaction' },
                { num: 'XAF 6.5M', label: 'Money Managed' },
              ].map(s => (
                <div key={s.num}>
                  <div style={{
                    fontFamily: 'var(--font-head)', fontSize: '1.5rem',
                    fontWeight: 800, color: 'var(--text-1)',
                  }}>{s.num}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-2)' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Right: image + floating cards */}
          <Reveal delay={150}>
            <div style={{ position: 'relative' }}>
              <ImgBox
                src="/images/hero.jpg"
                alt="FinControl Hero"
                style={{ width: '100%', aspectRatio: '4/3', borderRadius: '24px' }}
                radius="24px"
              />
              {/* Floating card 1 */}
              <div style={{
                position: 'absolute', bottom: '-1.5rem', left: '-1.5rem',
                background: 'var(--card)', border: '1px solid var(--border-md)',
                borderRadius: 14, padding: '1rem 1.2rem', minWidth: 185,
                boxShadow: 'var(--shadow-md)',
              }}>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-2)', marginBottom: 4 }}>Monthly Expenses</div>
                <div style={{ fontFamily: 'var(--font-head)', fontSize: '1.15rem', fontWeight: 700, color: GREEN, marginBottom: 10 }}>
                  XAF 75,OOO
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4, height: 36 }}>
                  {[40, 65, 50, 80, 60, 90, 70].map((h, i) => (
                    <div key={i} style={{
                      width: 8, height: `${h}%`, borderRadius: '4px 4px 0 0',
                      background: i === 5 ? GREEN : BLUE, opacity: i === 5 ? 1 : 0.45,
                    }} />
                  ))}
                </div>
              </div>
              {/* Floating card 2 */}
              <div style={{
                position: 'absolute', top: '-1rem', right: '-1rem',
                background: 'var(--card)', border: '1px solid var(--border-md)',
                borderRadius: 14, padding: '1rem 1.2rem', minWidth: 160,
                boxShadow: 'var(--shadow-md)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                  <i className="fa-solid fa-circle-check" style={{ color: GREEN, fontSize: '0.8rem' }} />
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-2)' }}>Savings Goal</span>
                </div>
                <div style={{ fontFamily: 'var(--font-head)', fontSize: '1rem', fontWeight: 700, color: 'var(--text-1)', marginBottom: 8 }}>
                  75% reached
                </div>
                <div style={{ height: 4, background: 'var(--border)', borderRadius: 99, overflow: 'hidden' }}>
                  <div style={{ width: '75%', height: '100%', background: GREEN, borderRadius: 99 }} />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

// ── Trust bar ─────────────────────────────
function TrustBar() {
  const items = [
    { icon: 'fa-shield-halved', text: 'Bank-level Security' },
    { icon: 'fa-bolt',          text: 'Real-time Predictions' },
    { icon: 'fa-mobile-screen', text: 'Mobile Friendly' },
    { icon: 'fa-coins',         text: 'XAF & Multi-currency' },
    { icon: 'fa-lock',          text: 'End-to-End Encrypted' },
  ]
  return (
    <div style={{
      background: 'var(--bg-2)',
      borderTop: '1px solid var(--border)',
      borderBottom: '1px solid var(--border)',
      padding: '1.2rem 0',
    }}>
      <div style={{
        maxWidth: 1200, margin: '0 auto', padding: '0 2rem',
        display: 'flex', flexWrap: 'wrap',
        alignItems: 'center', justifyContent: 'space-between', gap: '1rem',
      }}>
        {items.map(item => (
          <div key={item.text} style={{
            display: 'flex', alignItems: 'center', gap: 8,
            fontSize: '0.85rem', color: 'var(--text-2)',
          }}>
            <i className={`fa-solid ${item.icon}`} style={{ color: GREEN }} />
            {item.text}
          </div>
        ))}
      </div>
    </div>
  )
}

// ── About ─────────────────────────────────
function About() {
  const features = [
    { icon: 'fa-brain',     title: 'AI Budget Predictions',  desc: 'Our ML engine forecasts next month spending with up to 92% accuracy.' },
    { icon: 'fa-chart-bar', title: 'Visual Analytics',       desc: 'Beautiful charts that turn complex data into clear insights.' },
    { icon: 'fa-bullseye',  title: 'Smart Goal Tracking',    desc: 'Set savings targets and watch your goals become reality.' },
  ]
  return (
    <section id="about" style={{ padding: '5rem 0' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 2rem' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '5rem', alignItems: 'center',
        }}>
          {/* Images grid */}
          <Reveal>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <ImgBox src="/images/about-main.jpg" alt="About FinControl"
                style={{ gridRow: 'span 2', minHeight: 320 }} />
              <ImgBox src="/images/about-2.jpg" alt="Finance planning"
                style={{ aspectRatio: '1/1' }} />
              <ImgBox src="/images/about-3.jpg" alt="Team collaboration"
                style={{ aspectRatio: '1/1' }} />
            </div>
          </Reveal>

          {/* Text */}
          <Reveal delay={100}>
            <span style={{
              display: 'block', fontSize: '0.72rem', fontWeight: 600,
              letterSpacing: '0.12em', textTransform: 'uppercase',
              color: GREEN, marginBottom: '0.75rem',
            }}>About Us</span>
            <h2 style={{
              fontFamily: 'var(--font-head)',
              fontSize: 'clamp(1.8rem,4vw,2.6rem)',
              fontWeight: 800, color: 'var(--text-1)',
              marginBottom: '1rem', lineHeight: 1.1,
            }}>
              Our Path to Trust and{' '}
              <span style={{ color: GREEN }}>Financial Success</span>
            </h2>
            <p style={{
              fontSize: '1rem', color: 'var(--text-2)', lineHeight: 1.75,
              fontWeight: 300, marginBottom: '1.5rem',
            }}>
              At FinControl, we help Cameroonian families and businesses
              take control of their finances with technology that is
              powerful yet easy to use.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {features.map(f => (
                <div key={f.title} style={{
                  display: 'flex', gap: 14, alignItems: 'flex-start',
                  padding: '1rem', borderRadius: 'var(--r-sm)',
                  background: 'var(--bg-3)', border: '1px solid var(--border)',
                  transition: 'border-color var(--tr)',
                }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(0,201,122,0.3)'}
                  onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
                >
                  <div style={{
                    width: 40, height: 40, borderRadius: 10, flexShrink: 0,
                    background: 'rgba(0,201,122,0.08)', border: '1px solid rgba(0,201,122,0.2)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', color: GREEN,
                  }}>
                    <i className={`fa-solid ${f.icon}`} />
                  </div>
                  <div>
                    <h4 style={{ fontFamily: 'var(--font-head)', fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-1)', marginBottom: 3 }}>{f.title}</h4>
                    <p style={{ fontSize: '0.82rem', color: 'var(--text-2)', lineHeight: 1.6 }}>{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: '2rem' }}>
              <Link to="/register" style={{
                padding: '0.7rem 1.75rem', borderRadius: '999px',
                background: GREEN, color: '#fff', textDecoration: 'none',
                fontWeight: 600, fontSize: '0.9rem',
                display: 'inline-flex', alignItems: 'center', gap: 8,
              }}>
                Read More <i className="fa-solid fa-arrow-right" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

// ── Services ──────────────────────────────
function Services() {
  const services = [
    { icon: 'fa-wallet',      title: 'Personal Finance Planning', desc: 'Log income and expenses in seconds. Get a full picture of your financial health.' },
    { icon: 'fa-chart-line',  title: 'Budget Prediction',         desc: 'Our AI analyzes spending patterns and predicts next month budget.' },
    { icon: 'fa-piggy-bank',  title: 'Savings Goal Manager',      desc: 'Define goals, link contributions, and track progress with visual rings.' },
    { icon: 'fa-shield-halved', title: 'Wealth Preservation',     desc: 'Set hard limits per category and protect your savings from overspending.' },
  ]
  return (
    <section id="services" style={{ padding: '5rem 0', background: 'var(--section-alt)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 2rem' }}>
        <Reveal>
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <span style={{ display: 'block', fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: GREEN, marginBottom: '0.75rem' }}>What We Do</span>
            <h2 style={{ fontFamily: 'var(--font-head)', fontSize: 'clamp(1.8rem,4vw,2.6rem)', fontWeight: 800, color: 'var(--text-1)', marginBottom: '1rem', lineHeight: 1.1 }}>
              Specialized Financial Planning &{' '}
              <span style={{ color: GREEN }}>Advisory Services</span>
            </h2>
            <p style={{ fontSize: '1rem', color: 'var(--text-2)', lineHeight: 1.75, fontWeight: 300, maxWidth: 560, margin: '0 auto' }}>
              Everything you need to manage your money smarter.
            </p>
          </div>
        </Reveal>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 80}>
              <div style={{
                background: 'var(--card)', border: '1px solid var(--border)',
                borderRadius: 'var(--r-md)', padding: '1.75rem',
                position: 'relative', overflow: 'hidden',
                transition: 'all var(--tr)', cursor: 'pointer',
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(0,201,122,0.3)'; e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}
              >
                <div style={{
                  width: 52, height: 52, borderRadius: 14,
                  background: 'rgba(0,201,122,0.08)', border: '1px solid rgba(0,201,122,0.2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: GREEN, fontSize: '1.3rem', marginBottom: '1.25rem',
                }}>
                  <i className={`fa-solid ${s.icon}`} />
                </div>
                <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '1rem', fontWeight: 700, color: 'var(--text-1)', marginBottom: '0.6rem' }}>{s.title}</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-2)', lineHeight: 1.65 }}>{s.desc}</p>
                <div style={{
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                  width: 32, height: 32, borderRadius: '50%',
                  border: '1px solid var(--border)', marginTop: '1.25rem',
                  color: 'var(--text-2)', fontSize: '0.8rem', transition: 'all var(--tr)',
                }}>
                  <i className="fa-solid fa-arrow-right" />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Mission ───────────────────────────────
function Mission() {
  const points = [
    'Free educational resources on personal finance',
    'Automated alerts when you approach budget limits',
    'Monthly financial health score and report',
    'Community support and local XAF currency',
    'Bank-level security with end-to-end encryption',
  ]
  return (
    <section id="mission" style={{ padding: '5rem 0' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 2rem' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '5rem', alignItems: 'center',
        }}>
          <Reveal>
            <div style={{ position: 'relative' }}>
              <ImgBox src="/images/mission.jpg" alt="FinControl Mission"
                style={{ width: '100%', aspectRatio: '4/3', borderRadius: '24px' }}
                radius="24px" />
              <div style={{
                position: 'absolute', bottom: '-1.5rem', right: '-1rem',
                background: GREEN, borderRadius: 16, padding: '1.25rem 1.5rem', minWidth: 155,
              }}>
                <strong style={{ display: 'block', fontFamily: 'var(--font-head)', fontSize: '1.8rem', fontWeight: 800, color: '#fff' }}>5+</strong>
                <span style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.85)' }}>Months of expertise</span>
              </div>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <span style={{ display: 'block', fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: GREEN, marginBottom: '0.75rem' }}>Our Mission</span>
            <h2 style={{ fontFamily: 'var(--font-head)', fontSize: 'clamp(1.8rem,4vw,2.6rem)', fontWeight: 800, color: 'var(--text-1)', marginBottom: '1rem', lineHeight: 1.1 }}>
              Boosting Your{' '}
              <span style={{ color: GREEN }}>Financial Knowledge</span>
            </h2>
            <p style={{ fontSize: '1rem', color: 'var(--text-2)', lineHeight: 1.75, fontWeight: 300, marginBottom: '1.5rem' }}>
              We believe every Cameroonian deserves the tools and knowledge
              to build lasting financial security.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginBottom: '2rem' }}>
              {points.map(p => (
                <div key={p} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '0.9rem', color: 'var(--text-2)' }}>
                  <i className="fa-solid fa-circle-check" style={{ color: GREEN, flexShrink: 0 }} />
                  {p}
                </div>
              ))}
            </div>
            <Link to="/register" style={{
              padding: '0.7rem 1.75rem', borderRadius: '999px',
              background: GREEN, color: '#fff', textDecoration: 'none',
              fontWeight: 600, fontSize: '0.9rem',
              display: 'inline-flex', alignItems: 'center', gap: 8,
            }}>
              Get Started For Free <i className="fa-solid fa-arrow-right" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

// ── Stats ─────────────────────────────────
function Stats() {
  const stats = [
    { num: '35+',      label: 'Active Users' },
    { num: '98%',       label: 'Satisfaction Rate' },
    { num: 'XAF 6.5M', label: 'Money Managed' },
    { num: '92%',       label: 'Prediction Accuracy' },
  ]
  return (
    <section style={{ padding: '5rem 0', background: 'var(--section-alt)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '1.5rem' }}>
          {stats.map((s, i) => (
            <Reveal key={s.num} delay={i * 80}>
              <div style={{
                background: 'rgba(0,201,122,0.07)', border: '1px solid rgba(0,201,122,0.15)',
                borderRadius: 'var(--r-md)', padding: '2rem 1.5rem', textAlign: 'center',
              }}>
                <div style={{ fontFamily: 'var(--font-head)', fontSize: '2.2rem', fontWeight: 800, color: GREEN, marginBottom: '0.3rem' }}>{s.num}</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-2)' }}>{s.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Testimonials ──────────────────────────
function Testimonials() {
  const list = [
    { text: '"FinControl changed how I see my money. The budget prediction told me I would overspend on food two weeks before I did!"', name: 'Kouentchi Robert', role: 'Teacher, Yaoundé', initials: 'KR' },
    { text: '"As a small business owner, I now have a dashboard showing income, expenses, and predictions all in one place."', name: 'Njike Ayambi', role: 'Entrepreneur, Douala', initials: 'NA' },
    { text: '"I saved XAF 500,000 in 6 months using the goal tracker. Truly impressive for a local solution."', name: 'John Paul', role: 'Engineer, Buea', initials: 'JP' },
  ]
  return (
    <section id="testimonials" style={{ padding: '5rem 0' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 2rem' }}>
        <Reveal>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span style={{ display: 'block', fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: GREEN, marginBottom: '0.75rem' }}>Testimonials</span>
            <h2 style={{ fontFamily: 'var(--font-head)', fontSize: 'clamp(1.8rem,4vw,2.6rem)', fontWeight: 800, color: 'var(--text-1)', lineHeight: 1.1 }}>
              Trusted by Thousands{' '}
              <span style={{ color: GREEN }}>Across Cameroon</span>
            </h2>
          </div>
        </Reveal>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: '1.5rem' }}>
          {list.map((t, i) => (
            <Reveal key={t.name} delay={i * 80}>
              <div style={{
                background: 'var(--card)', border: '1px solid var(--border)',
                borderRadius: 'var(--r-md)', padding: '1.75rem',
                transition: 'all var(--tr)',
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(0,201,122,0.3)'; e.currentTarget.style.transform = 'translateY(-3px)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = 'translateY(0)' }}
              >
                <div style={{ color: GREEN, fontSize: '0.85rem', letterSpacing: 2, marginBottom: '1rem' }}>★★★★★</div>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-2)', lineHeight: 1.7, fontStyle: 'italic', marginBottom: '1.5rem' }}>{t.text}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: '50%',
                    background: `linear-gradient(135deg,${GREEN},${BLUE})`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#fff', fontFamily: 'var(--font-head)', fontSize: '0.9rem', fontWeight: 700,
                  }}>{t.initials}</div>
                  <div>
                    <div style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-1)' }}>{t.name}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-3)' }}>{t.role}</div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── FAQ ───────────────────────────────────
function FAQ() {
  const [open, setOpen] = useState(null)
  const faqs = [
    { q: 'Is FinControl free to use?', a: 'Yes! FinControl offers a free plan with core tracking and budgeting features. Premium plans unlock AI predictions and advanced reports.' },
    { q: 'Does it support XAF?', a: 'Absolutely. FinControl is built for Cameroonians and supports XAF as the default currency with multi-currency options.' },
    { q: 'How accurate are the predictions?', a: 'Our engine achieves up to 92% accuracy after 3 months of data using Linear Regression and Moving Average algorithms.' },
    { q: 'Is my data secure?', a: 'Yes. We use end-to-end encryption, JWT authentication, and bcrypt password hashing. Your data is never sold.' },
    { q: 'Can I import transactions?', a: 'Yes! You can import via CSV or Excel files supporting common bank export formats.' },
  ]
  return (
    <section id="faq" style={{ padding: '5rem 0', background: 'var(--section-alt)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '5rem', alignItems: 'start' }}>
          <div>
            <Reveal>
              <span style={{ display: 'block', fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: GREEN, marginBottom: '0.75rem' }}>FAQ</span>
              <h2 style={{ fontFamily: 'var(--font-head)', fontSize: 'clamp(1.8rem,4vw,2.6rem)', fontWeight: 800, color: 'var(--text-1)', marginBottom: '1rem', lineHeight: 1.1 }}>
                Frequently Asked{' '}
                <span style={{ color: GREEN }}>Questions</span>
              </h2>
              <p style={{ fontSize: '1rem', color: 'var(--text-2)', lineHeight: 1.75, fontWeight: 300, marginBottom: '2rem' }}>
                Have a question? We have answers.
              </p>
            </Reveal>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {faqs.map((f, i) => (
                <Reveal key={i} delay={i * 60}>
                  <div style={{
                    background: 'var(--card)',
                    border: `1px solid ${open === i ? 'rgba(0,201,122,0.3)' : 'var(--border)'}`,
                    borderRadius: 'var(--r-sm)', overflow: 'hidden',
                    transition: 'border-color var(--tr)',
                  }}>
                    <button onClick={() => setOpen(open === i ? null : i)} style={{
                      width: '100%', padding: '1.1rem 1.25rem',
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12,
                      background: 'none', border: 'none', cursor: 'pointer',
                      fontFamily: 'var(--font-body)', fontSize: '0.9rem',
                      fontWeight: 500, color: 'var(--text-1)', textAlign: 'left',
                    }}>
                      {f.q}
                      <i className="fa-solid fa-plus" style={{
                        color: GREEN, fontSize: '1rem', flexShrink: 0,
                        transform: open === i ? 'rotate(45deg)' : 'none',
                        transition: 'transform var(--tr)',
                      }} />
                    </button>
                    {open === i && (
                      <div style={{ padding: '0 1.25rem 1.1rem', fontSize: '0.85rem', color: 'var(--text-2)', lineHeight: 1.7 }}>
                        {f.a}
                      </div>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* CTA card */}
          <Reveal delay={100}>
            <div style={{
              background: 'rgba(0,201,122,0.08)', border: '1px solid rgba(0,201,122,0.2)',
              borderRadius: 'var(--r-lg)', padding: '2.5rem', textAlign: 'center',
            }}>
              <ImgBox src="/images/cta.jpg" alt="Ready to elevate your finances"
                style={{ width: '100%', aspectRatio: '16/9', borderRadius: 'var(--r-md)', marginBottom: '1.5rem' }}
                radius="var(--r-md)" />
              <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '1.4rem', fontWeight: 700, color: 'var(--text-1)', marginBottom: '0.75rem' }}>
                Ready to Elevate Your Financial Future?
              </h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-2)', marginBottom: '1.5rem', lineHeight: 1.65 }}>
                Join thousands of Cameroonians budgeting smarter, saving more, and stressing less.
              </p>
              <Link to="/register" style={{
                padding: '0.8rem 2rem', borderRadius: '999px',
                background: GREEN, color: '#fff', textDecoration: 'none',
                fontWeight: 600, fontSize: '0.95rem',
                display: 'inline-flex', alignItems: 'center', gap: 8,
              }}>
                <i className="fa-solid fa-rocket" />
                Start for Free Today
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

// ── Newsletter ────────────────────────────
function Newsletter() {
  const [email, setEmail] = useState('')
  const [sent, setSent]   = useState(false)
  return (
    <div style={{ background: GREEN, padding: '4rem 0' }}>
      <div style={{
        maxWidth: 1200, margin: '0 auto', padding: '0 2rem',
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', gap: '2rem', flexWrap: 'wrap',
      }}>
        <div>
          <h2 style={{ fontFamily: 'var(--font-head)', fontSize: 'clamp(1.4rem,3vw,1.9rem)', fontWeight: 800, color: '#fff', marginBottom: '0.4rem' }}>
            Join Our Weekly Newsletter
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.82)', fontSize: '0.95rem' }}>
            Finance tips, app updates, and savings challenges.
          </p>
        </div>
        {sent ? (
          <div style={{ background: 'rgba(255,255,255,0.15)', borderRadius: 'var(--r-sm)', padding: '0.9rem 1.5rem', color: '#fff', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: 8 }}>
            <i className="fa-solid fa-circle-check" /> Thank you for subscribing!
          </div>
        ) : (
          <form onSubmit={e => { e.preventDefault(); if (email) setSent(true) }} style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)}
              placeholder="Enter your email address" required
              style={{
                padding: '0.75rem 1.25rem', borderRadius: '999px',
                border: 'none', background: 'rgba(255,255,255,0.18)',
                color: '#fff', fontFamily: 'var(--font-body)', fontSize: '0.9rem',
                minWidth: 240, outline: 'none',
              }} />
            <button type="submit" style={{
              padding: '0.75rem 1.75rem', borderRadius: '999px',
              border: 'none', background: '#fff', cursor: 'pointer',
              fontFamily: 'var(--font-body)', fontSize: '0.9rem',
              fontWeight: 600, color: GREEN,
            }}>
              Subscribe <i className="fa-solid fa-arrow-right" />
            </button>
          </form>
        )}
      </div>
    </div>
  )
}

// ── Footer ────────────────────────────────
function Footer() {
  const cols = [
    { title: 'Product', links: ['Dashboard', 'Transactions', 'Budget Planner', 'Predictions', 'Goals'] },
    { title: 'Company', links: ['About Us', 'Our Mission', 'Blog', 'Careers', 'Contact'] },
    { title: 'Support', links: ['Help Center', 'Privacy Policy', 'Terms of Service', 'Security', 'FAQ'] },
  ]
  return (
    <footer style={{ background: 'var(--bg-2)', borderTop: '1px solid var(--border)', padding: '3.5rem 0 1.5rem' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '2.5rem', marginBottom: '3rem' }}>
          <div>
            <Logo />
            <p style={{ fontSize: '0.85rem', color: 'var(--text-2)', lineHeight: 1.7, maxWidth: 240, marginTop: '1rem' }}>
              Your intelligent personal finance manager — built for Cameroon, powered by AI.
            </p>
            <div style={{ display: 'flex', gap: 8, marginTop: '1.25rem' }}>
              {['fa-facebook-f', 'fa-twitter', 'fa-instagram', 'fa-linkedin-in'].map(icon => (
                <a key={icon} href="#" style={{
                  width: 34, height: 34, borderRadius: '50%',
                  border: '1px solid var(--border)', background: 'var(--bg-3)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--text-2)', fontSize: '0.8rem', textDecoration: 'none',
                  transition: 'all var(--tr)',
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = GREEN; e.currentTarget.style.color = GREEN }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-2)' }}
                >
                  <i className={`fa-brands ${icon}`} />
                </a>
              ))}
            </div>
          </div>
          {cols.map(col => (
            <div key={col.title}>
              <h4 style={{ fontFamily: 'var(--font-head)', fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-1)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '1rem' }}>
                {col.title}
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {col.links.map(link => (
                  <li key={link}>
                    <a href="#" style={{ fontSize: '0.85rem', color: 'var(--text-2)', textDecoration: 'none', transition: 'color var(--tr)' }}
                      onMouseEnter={e => e.target.style.color = GREEN}
                      onMouseLeave={e => e.target.style.color = 'var(--text-2)'}
                    >{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div style={{
          borderTop: '1px solid var(--border)', paddingTop: '1.5rem',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          flexWrap: 'wrap', gap: '1rem', fontSize: '0.8rem', color: 'var(--text-3)',
        }}>
          <span>
            <i className="fa-solid fa-copyright" style={{ marginRight: 4 }} />
            2026 FinControl. All rights reserved. Made with
            <i className="fa-solid fa-heart" style={{ color: GREEN, margin: '0 4px' }} />
            in Cameroon
          </span>
          <span style={{ display: 'flex', gap: '1rem' }}>
            {['Privacy', 'Terms', 'Cookies'].map(l => (
              <a key={l} href="#" style={{ color: GREEN, textDecoration: 'none' }}>{l}</a>
            ))}
          </span>
        </div>
      </div>
    </footer>
  )
}

// ── Main LandingPage export ───────────────
export default function LandingPage() {
  useEffect(() => { window.scrollTo(0, 0) }, [])
  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>
      <Navbar />
      <Hero />
      <TrustBar />
      <About />
      <Services />
      <Mission />
      <Stats />
      <Testimonials />
      <FAQ />
      <Newsletter />
      <Footer />
    </div>
  )
}
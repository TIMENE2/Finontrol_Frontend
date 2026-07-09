import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  BarChart, Bar, LineChart, Line, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell, PieChart, Pie, Legend,
} from 'recharts'
import { useTheme } from '../context/ThemeContext'
import { useAuth } from '../context/AuthContext'

const GREEN  = '#00c97a'
const BLUE   = '#3b82f6'
const RED    = '#ff5c5c'
const AMBER  = '#f59e0b'
const PURPLE = '#a855f7'

const MONTHS = [
  { value: `${new Date().getFullYear()}-${String(new Date().getMonth()+1).padStart(2,'0')}`, label: `${new Date().toLocaleString('en-US',{month:'long'})} ${new Date().getFullYear()}` },
  ...Array.from({length:5},(_,i)=>{
    const d = new Date(); d.setMonth(d.getMonth()-i-1)
    return { value:`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`, label:`${d.toLocaleString('en-US',{month:'long'})} ${d.getFullYear()}` }
  })
]

const CAT_COLORS = {
  Food:AMBER, Transport:BLUE, Utilities:PURPLE,
  Entertainment:'#ec4899', Health:RED, Savings:GREEN,
  Shopping:'#06b6d4', Education:'#f97316', Other:'#94a3b8',
}

function fmt(n){ return 'XAF '+Number(n||0).toLocaleString() }

function Logo(){
  return (
    <Link to="/" style={{display:'flex',alignItems:'center',gap:10,fontFamily:'var(--font-head)',fontSize:'1.2rem',fontWeight:800,color:'var(--text-1)',textDecoration:'none'}}>
      <div style={{width:34,height:34,borderRadius:9,background:GREEN,display:'flex',alignItems:'center',justifyContent:'center'}}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
        </svg>
      </div>
      Fin<span style={{color:GREEN}}>Control</span>
    </Link>
  )
}

function Sidebar({sideOpen}){
  const {logout}=useAuth(); const navigate=useNavigate()
  const links=[
    {icon:'fa-gauge-high',label:'Dashboard',to:'/dashboard'},
    {icon:'fa-arrow-right-arrow-left',label:'Transactions',to:'/transactions'},
    {icon:'fa-chart-pie',label:'Budget',to:'/budget'},
    {icon:'fa-chart-line',label:'Predictions',to:'/predictions'},
    {icon:'fa-bullseye',label:'Goals',to:'/goals'},
    {icon:'fa-file-chart-column',label:'Reports',to:'/reports'},
    {icon:'fa-gear',label:'Settings',to:'/settings'},
  ]
  return (
    <aside style={{position:'fixed',top:0,left:sideOpen?0:-250,width:250,height:'100vh',zIndex:50,background:'var(--bg-2)',borderRight:'1px solid var(--border)',display:'flex',flexDirection:'column',transition:'left var(--tr)',overflowY:'auto'}}>
      <div style={{height:64,display:'flex',alignItems:'center',padding:'0 1.25rem',borderBottom:'1px solid var(--border)',flexShrink:0}}><Logo/></div>
      <nav style={{flex:1,padding:'1rem 0.75rem',display:'flex',flexDirection:'column',gap:4}}>
        <p style={{fontSize:'0.65rem',fontWeight:600,letterSpacing:'0.1em',textTransform:'uppercase',color:'var(--text-3)',padding:'0 0.5rem',marginBottom:'0.5rem'}}>Main Menu</p>
        {links.map(link=>{
          const isActive=link.to==='/reports'
          return (
            <Link key={link.to} to={link.to} style={{display:'flex',alignItems:'center',gap:12,padding:'0.7rem 1rem',borderRadius:'var(--r-sm)',fontSize:'0.875rem',fontWeight:500,color:isActive?GREEN:'var(--text-2)',background:isActive?'var(--fc-green-soft)':'transparent',border:isActive?'1px solid var(--fc-green-border)':'1px solid transparent',textDecoration:'none',transition:'all var(--tr-fast)'}}
            onMouseEnter={e=>{if(!isActive){e.currentTarget.style.background='var(--bg-3)';e.currentTarget.style.color='var(--text-1)'}}}
            onMouseLeave={e=>{if(!isActive){e.currentTarget.style.background='transparent';e.currentTarget.style.color='var(--text-2)'}}}>
              <i className={`fa-solid ${link.icon}`} style={{width:18,textAlign:'center',fontSize:'0.95rem'}}/>{link.label}
              {isActive&&<div style={{marginLeft:'auto',width:6,height:6,borderRadius:'50%',background:GREEN}}/>}
            </Link>
          )
        })}
      </nav>
      <div style={{padding:'1rem 0.75rem',borderTop:'1px solid var(--border)',flexShrink:0}}>
        <button onClick={()=>{logout();navigate('/login')}} style={{display:'flex',alignItems:'center',gap:10,width:'100%',padding:'0.7rem 1rem',borderRadius:'var(--r-sm)',background:'none',border:'1px solid transparent',cursor:'pointer',color:'var(--text-2)',fontSize:'0.875rem',fontWeight:500,transition:'all var(--tr-fast)'}}
        onMouseEnter={e=>{e.currentTarget.style.background='var(--fc-red-soft)';e.currentTarget.style.color=RED}}
        onMouseLeave={e=>{e.currentTarget.style.background='transparent';e.currentTarget.style.color='var(--text-2)'}}>
          <i className="fa-solid fa-right-from-bracket" style={{width:18,textAlign:'center'}}/> Sign out
        </button>
      </div>
    </aside>
  )
}

function Topbar({onMenuToggle,user}){
  const {isDark,toggleTheme}=useTheme()
  return (
    <header style={{position:'fixed',top:0,left:250,right:0,zIndex:40,height:64,background:'var(--bg-2)',borderBottom:'1px solid var(--border)',display:'flex',alignItems:'center',justifyContent:'space-between',padding:'0 1.75rem'}}>
      <div style={{display:'flex',alignItems:'center',gap:14}}>
        <button onClick={onMenuToggle} style={{background:'none',border:'none',cursor:'pointer',color:'var(--text-2)',fontSize:'1.1rem'}}><i className="fa-solid fa-bars"/></button>
        <div>
          <h1 style={{fontFamily:'var(--font-head)',fontSize:'1.1rem',fontWeight:700,color:'var(--text-1)',lineHeight:1}}>Financial Reports</h1>
          <p style={{fontSize:'0.75rem',color:'var(--text-3)',marginTop:2}}>Detailed analysis of your financial activity</p>
        </div>
      </div>
      <div style={{display:'flex',alignItems:'center',gap:10}}>
        <button className="fc-theme-btn" onClick={toggleTheme}><i className={`fa-solid ${isDark?'fa-sun':'fa-moon'}`}/></button>
        <div style={{display:'flex',alignItems:'center',gap:8,background:'var(--bg-3)',border:'1px solid var(--border)',borderRadius:'var(--r-pill)',padding:'0.35rem 0.75rem 0.35rem 0.35rem'}}>
          <div style={{width:28,height:28,borderRadius:'50%',background:`linear-gradient(135deg,${GREEN},${BLUE})`,display:'flex',alignItems:'center',justifyContent:'center',color:'#fff',fontFamily:'var(--font-head)',fontSize:'0.7rem',fontWeight:700}}>{user?.firstName?.[0]}{user?.lastName?.[0]}</div>
          <span style={{fontSize:'0.82rem',fontWeight:500,color:'var(--text-1)'}}>{user?.firstName}</span>
        </div>
      </div>
    </header>
  )
}

function ChartTooltip({active,payload,label}){
  if(!active||!payload?.length) return null
  return (
    <div style={{background:'var(--card)',border:'1px solid var(--border-md)',borderRadius:'var(--r-sm)',padding:'0.75rem 1rem',boxShadow:'var(--shadow-md)',fontSize:'0.8rem'}}>
      <p style={{color:'var(--text-2)',marginBottom:6,fontWeight:600}}>{label}</p>
      {payload.map((p,i)=><p key={i} style={{color:p.color||p.fill,marginBottom:2}}>{p.name}: {typeof p.value==='number'&&p.value>999?fmt(p.value):p.value}</p>)}
    </div>
  )
}

export default function ReportsPage(){
  const {user}=useAuth()
  const [sideOpen,setSideOpen]   = useState(true)
  const [selectedMonth,setMonth] = useState(MONTHS[0].value)
  const [reportTab,setTab]       = useState('monthly')
  const [monthly,setMonthly]     = useState(null)
  const [yearly,setYearly]       = useState(null)
  const [netWorth,setNetWorth]   = useState(null)
  const [loading,setLoading]     = useState(false)

  const token = localStorage.getItem('fc-token')
  const year  = new Date().getFullYear()

  const loadMonthly = async (month) => {
    try {
      setLoading(true)
      const res  = await fetch(`http://localhost:5000/api/reports/monthly?month=${month}`,{headers:{Authorization:`Bearer ${token}`}})
      const data = await res.json()
      setMonthly(data)
    } catch(err){ console.error(err) } finally { setLoading(false) }
  }

  const loadYearly = async () => {
    try {
      setLoading(true)
      const res  = await fetch(`http://localhost:5000/api/reports/yearly?year=${year}`,{headers:{Authorization:`Bearer ${token}`}})
      const data = await res.json()
      setYearly(data)
    } catch(err){ console.error(err) } finally { setLoading(false) }
  }

  const loadNetWorth = async () => {
    try {
      setLoading(true)
      const res  = await fetch('http://localhost:5000/api/reports/networth',{headers:{Authorization:`Bearer ${token}`}})
      const data = await res.json()
      setNetWorth(data)
    } catch(err){ console.error(err) } finally { setLoading(false) }
  }

  useEffect(()=>{ loadMonthly(selectedMonth) },[selectedMonth])
  useEffect(()=>{ if(reportTab==='yearly') loadYearly() },[reportTab])
  useEffect(()=>{ if(reportTab==='networth') loadNetWorth() },[reportTab])

  const exportCSV = async () => {
    try {
      const res  = await fetch(`http://localhost:5000/api/reports/export?month=${selectedMonth}`,{headers:{Authorization:`Bearer ${token}`}})
      const blob = await res.blob()
      const url  = URL.createObjectURL(blob)
      const a    = document.createElement('a')
      a.href=url; a.download=`fincontrol-report-${selectedMonth}.csv`; a.click()
      URL.revokeObjectURL(url)
    } catch(err){ console.error(err) }
  }

  const selectedLabel = MONTHS.find(m=>m.value===selectedMonth)?.label

  return (
    <div style={{background:'var(--bg)',minHeight:'100vh',fontFamily:'var(--font-body)'}}>
      <Sidebar sideOpen={sideOpen}/>
      <Topbar onMenuToggle={()=>setSideOpen(!sideOpen)} user={user}/>

      <main style={{marginLeft:sideOpen?250:0,paddingTop:64,transition:'margin-left var(--tr)'}}>
        <div style={{padding:'2rem'}}>

          {/* PAGE HEADER */}
          <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',flexWrap:'wrap',gap:12,marginBottom:'1.75rem'}}>
            <div>
              <h2 style={{fontFamily:'var(--font-head)',fontSize:'1.4rem',fontWeight:800,color:'var(--text-1)',marginBottom:3}}>Financial Reports</h2>
              <p style={{fontSize:'0.82rem',color:'var(--text-3)'}}>Detailed breakdown of your spending and income</p>
            </div>
            <div style={{display:'flex',gap:10,flexWrap:'wrap'}}>
              <select value={selectedMonth} onChange={e=>setMonth(e.target.value)} style={{padding:'0.5rem 1rem',borderRadius:'var(--r-pill)',border:'1px solid var(--border-md)',background:'var(--bg-3)',color:'var(--text-1)',fontFamily:'var(--font-body)',fontSize:'0.85rem',outline:'none',cursor:'pointer'}}>
                {MONTHS.map(m=><option key={m.value} value={m.value}>{m.label}</option>)}
              </select>
              <button onClick={exportCSV} style={{padding:'0.5rem 1.2rem',borderRadius:'var(--r-pill)',border:'1px solid var(--border-md)',background:'var(--bg-3)',cursor:'pointer',fontFamily:'var(--font-body)',fontSize:'0.85rem',fontWeight:500,color:'var(--text-1)',display:'flex',alignItems:'center',gap:7,transition:'all var(--tr)'}}
              onMouseEnter={e=>{e.currentTarget.style.borderColor=GREEN;e.currentTarget.style.color=GREEN}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor='var(--border-md)';e.currentTarget.style.color='var(--text-1)'}}>
                <i className="fa-solid fa-file-export" style={{fontSize:'0.8rem'}}/> Export CSV
              </button>
            </div>
          </div>

          {/* TABS */}
          <div style={{display:'flex',gap:6,marginBottom:'1.75rem'}}>
            {[{id:'monthly',icon:'fa-calendar',label:'Monthly Report'},{id:'yearly',icon:'fa-chart-bar',label:'Yearly Overview'},{id:'networth',icon:'fa-wallet',label:'Net Worth'}].map(t=>(
              <button key={t.id} onClick={()=>setTab(t.id)} style={{padding:'0.5rem 1.1rem',borderRadius:'var(--r-pill)',border:`1px solid ${reportTab===t.id?GREEN:'var(--border-md)'}`,background:reportTab===t.id?'var(--fc-green-soft)':'var(--bg-3)',color:reportTab===t.id?GREEN:'var(--text-2)',fontSize:'0.82rem',fontWeight:500,cursor:'pointer',display:'flex',alignItems:'center',gap:6,transition:'all var(--tr-fast)'}}>
                <i className={`fa-solid ${t.icon}`} style={{fontSize:'0.75rem'}}/>{t.label}
              </button>
            ))}
          </div>

          {loading ? (
            <div style={{textAlign:'center',padding:'4rem',color:'var(--text-3)'}}>
              <i className="fa-solid fa-spinner fa-spin" style={{fontSize:'2rem',color:GREEN,display:'block',marginBottom:'1rem'}}/>
              <p>Loading report...</p>
            </div>
          ) : (
            <>
              {/* ══ MONTHLY ══ */}
              {reportTab==='monthly' && monthly && (
                <>
                  {/* KPI cards */}
                  <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(160px,1fr))',gap:'1.25rem',marginBottom:'1.75rem'}}>
                    {[
                      {icon:'fa-arrow-down-to-line',bg:`linear-gradient(135deg,${GREEN},#00a863)`,label:'Total Income',value:fmt(monthly.income)},
                      {icon:'fa-arrow-up-from-line',bg:`linear-gradient(135deg,${RED},#e04444)`,label:'Total Expenses',value:fmt(monthly.expenses)},
                      {icon:'fa-piggy-bank',bg:`linear-gradient(135deg,${BLUE},#2563eb)`,label:'Net Savings',value:fmt(monthly.savings)},
                      {icon:'fa-percent',bg:`linear-gradient(135deg,${AMBER},#d97706)`,label:'Savings Rate',value:`${monthly.savingsRate}%`},
                      {icon:'fa-list',bg:`linear-gradient(135deg,${PURPLE},#7c3aed)`,label:'Transactions',value:monthly.transactions},
                    ].map((k,i)=>(
                      <div key={i} style={{background:'var(--card)',border:'1px solid var(--border)',borderRadius:'var(--r-md)',padding:'1.25rem',display:'flex',alignItems:'center',gap:12,transition:'all var(--tr)'}}
                      onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-2px)';e.currentTarget.style.boxShadow='var(--shadow-md)'}}
                      onMouseLeave={e=>{e.currentTarget.style.transform='translateY(0)';e.currentTarget.style.boxShadow='none'}}>
                        <div style={{width:40,height:40,borderRadius:10,background:k.bg,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
                          <i className={`fa-solid ${k.icon}`} style={{color:'#fff',fontSize:'0.9rem'}}/>
                        </div>
                        <div>
                          <p style={{fontSize:'0.72rem',color:'var(--text-3)',marginBottom:2}}>{k.label}</p>
                          <p style={{fontFamily:'var(--font-head)',fontSize:'1rem',fontWeight:700,color:'var(--text-1)'}}>{k.value}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Daily spending chart */}
                  {monthly.dailySpending?.length > 0 && (
                    <div style={{background:'var(--card)',border:'1px solid var(--border)',borderRadius:'var(--r-md)',padding:'1.5rem',marginBottom:'1.5rem'}}>
                      <h3 style={{fontFamily:'var(--font-head)',fontSize:'1rem',fontWeight:700,color:'var(--text-1)',marginBottom:'0.4rem'}}>Daily Spending — {selectedLabel}</h3>
                      <p style={{fontSize:'0.78rem',color:'var(--text-3)',marginBottom:'1.25rem'}}>Spending pattern for each day of the month</p>
                      <ResponsiveContainer width="100%" height={200}>
                        <BarChart data={monthly.dailySpending} barSize={12}>
                          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false}/>
                          <XAxis dataKey="day" tick={{fill:'var(--text-3)',fontSize:10}} axisLine={false} tickLine={false} interval={4}/>
                          <YAxis tick={{fill:'var(--text-3)',fontSize:10}} axisLine={false} tickLine={false} tickFormatter={v=>`${v/1000}K`}/>
                          <Tooltip content={<ChartTooltip/>}/>
                          <Bar dataKey="amount" name="Spending" radius={[4,4,0,0]}>
                            {monthly.dailySpending.map((entry,i)=>(
                              <Cell key={i} fill={entry.amount>50000?RED:entry.amount>20000?AMBER:BLUE} opacity={0.85}/>
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  )}

                  {/* Category breakdown + Top expenses */}
                  <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))',gap:'1.5rem',marginBottom:'1.5rem'}}>

                    {/* Category pie */}
                    {monthly.categoryBreakdown?.length > 0 && (
                      <div style={{background:'var(--card)',border:'1px solid var(--border)',borderRadius:'var(--r-md)',padding:'1.5rem'}}>
                        <h3 style={{fontFamily:'var(--font-head)',fontSize:'1rem',fontWeight:700,color:'var(--text-1)',marginBottom:'0.4rem'}}>Spending by Category</h3>
                        <p style={{fontSize:'0.78rem',color:'var(--text-3)',marginBottom:'1rem'}}>Breakdown for {selectedLabel}</p>
                        <ResponsiveContainer width="100%" height={180}>
                          <PieChart>
                            <Pie data={monthly.categoryBreakdown} cx="50%" cy="50%" innerRadius={45} outerRadius={75} paddingAngle={3} dataKey="amount">
                              {monthly.categoryBreakdown.map((entry,i)=>(
                                <Cell key={i} fill={CAT_COLORS[entry.name]||'#64748b'}/>
                              ))}
                            </Pie>
                            <Tooltip formatter={(v)=>[fmt(v),'']} contentStyle={{background:'var(--card)',border:'1px solid var(--border-md)',borderRadius:8,fontSize:12}}/>
                          </PieChart>
                        </ResponsiveContainer>
                        <div style={{display:'flex',flexDirection:'column',gap:'0.6rem',marginTop:'0.5rem'}}>
                          {monthly.categoryBreakdown.map(c=>(
                            <div key={c.name} style={{display:'flex',alignItems:'center',gap:10}}>
                              <div style={{width:10,height:10,borderRadius:'50%',background:CAT_COLORS[c.name]||'#64748b',flexShrink:0}}/>
                              <div style={{flex:1}}>
                                <div style={{display:'flex',justifyContent:'space-between',marginBottom:3}}>
                                  <span style={{fontSize:'0.78rem',color:'var(--text-1)',fontWeight:500}}>{c.name}</span>
                                  <span style={{fontSize:'0.75rem',color:'var(--text-2)'}}>{fmt(c.amount)}</span>
                                </div>
                                <div style={{height:4,background:'var(--bg-4)',borderRadius:99,overflow:'hidden'}}>
                                  <div style={{width:`${c.pct}%`,height:'100%',background:CAT_COLORS[c.name]||'#64748b',borderRadius:99}}/>
                                </div>
                              </div>
                              <span style={{fontSize:'0.72rem',color:CAT_COLORS[c.name]||'#64748b',fontWeight:600,minWidth:36,textAlign:'right'}}>{c.pct}%</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Top expenses */}
                    {monthly.topExpenses?.length > 0 && (
                      <div style={{background:'var(--card)',border:'1px solid var(--border)',borderRadius:'var(--r-md)',padding:'1.5rem'}}>
                        <h3 style={{fontFamily:'var(--font-head)',fontSize:'1rem',fontWeight:700,color:'var(--text-1)',marginBottom:'0.4rem'}}>Top Expenses</h3>
                        <p style={{fontSize:'0.78rem',color:'var(--text-3)',marginBottom:'1rem'}}>Highest spending in {selectedLabel}</p>
                        <div style={{display:'flex',flexDirection:'column',gap:'0.65rem'}}>
                          {monthly.topExpenses.map((e,i)=>(
                            <div key={i} style={{display:'flex',alignItems:'center',gap:12,padding:'0.6rem 0',borderBottom:i<monthly.topExpenses.length-1?'1px solid var(--border)':'none'}}>
                              <div style={{width:10,height:10,borderRadius:'50%',background:CAT_COLORS[e.category]||'#64748b',flexShrink:0}}/>
                              <div style={{flex:1,minWidth:0}}>
                                <p style={{fontSize:'0.82rem',fontWeight:500,color:'var(--text-1)',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{e.description}</p>
                                <p style={{fontSize:'0.7rem',color:'var(--text-3)'}}>{e.category} · {new Date(e.date).toLocaleDateString('en-GB',{day:'2-digit',month:'short'})}</p>
                              </div>
                              <span style={{fontFamily:'var(--font-head)',fontSize:'0.85rem',fontWeight:700,color:RED,flexShrink:0}}>-{fmt(Math.abs(e.amount))}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* No data state */}
                  {!monthly.topExpenses?.length && !monthly.categoryBreakdown?.length && (
                    <div style={{textAlign:'center',padding:'3rem',color:'var(--text-3)',background:'var(--card)',border:'1px solid var(--border)',borderRadius:'var(--r-md)'}}>
                      <i className="fa-solid fa-file-chart-column" style={{fontSize:'2.5rem',display:'block',marginBottom:'1rem',opacity:0.3}}/>
                      <p style={{fontSize:'1rem',color:'var(--text-2)',marginBottom:'0.5rem'}}>No data for {selectedLabel}</p>
                      <p style={{fontSize:'0.85rem'}}>Add some transactions to generate a report</p>
                    </div>
                  )}
                </>
              )}

              {/* ══ YEARLY ══ */}
              {reportTab==='yearly' && yearly && (
                <>
                  <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))',gap:'1.25rem',marginBottom:'1.75rem'}}>
                    {[
                      {icon:'fa-arrow-down-to-line',bg:`linear-gradient(135deg,${GREEN},#00a863)`,label:`Total Income ${year}`,value:fmt(yearly.totalIncome)},
                      {icon:'fa-arrow-up-from-line',bg:`linear-gradient(135deg,${RED},#e04444)`,label:`Total Expenses ${year}`,value:fmt(yearly.totalExpenses)},
                      {icon:'fa-piggy-bank',bg:`linear-gradient(135deg,${BLUE},#2563eb)`,label:`Total Saved ${year}`,value:fmt(yearly.totalSavings)},
                      {icon:'fa-chart-line',bg:`linear-gradient(135deg,${AMBER},#d97706)`,label:'Avg Savings Rate',value:`${yearly.avgSavingsRate}%`},
                    ].map((k,i)=>(
                      <div key={i} style={{background:'var(--card)',border:'1px solid var(--border)',borderRadius:'var(--r-md)',padding:'1.25rem',display:'flex',alignItems:'center',gap:12}}>
                        <div style={{width:40,height:40,borderRadius:10,background:k.bg,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
                          <i className={`fa-solid ${k.icon}`} style={{color:'#fff',fontSize:'0.9rem'}}/>
                        </div>
                        <div>
                          <p style={{fontSize:'0.72rem',color:'var(--text-3)',marginBottom:2}}>{k.label}</p>
                          <p style={{fontFamily:'var(--font-head)',fontSize:'1rem',fontWeight:700,color:'var(--text-1)'}}>{k.value}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div style={{background:'var(--card)',border:'1px solid var(--border)',borderRadius:'var(--r-md)',padding:'1.5rem',marginBottom:'1.5rem'}}>
                    <h3 style={{fontFamily:'var(--font-head)',fontSize:'1rem',fontWeight:700,color:'var(--text-1)',marginBottom:'0.4rem'}}>Income vs Expenses — {year}</h3>
                    <ResponsiveContainer width="100%" height={260}>
                      <AreaChart data={yearly.yearly}>
                        <defs>
                          <linearGradient id="incGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%"  stopColor={GREEN} stopOpacity={0.25}/><stop offset="95%" stopColor={GREEN} stopOpacity={0}/>
                          </linearGradient>
                          <linearGradient id="expGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%"  stopColor={BLUE} stopOpacity={0.2}/><stop offset="95%" stopColor={BLUE} stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)"/>
                        <XAxis dataKey="month" tick={{fill:'var(--text-3)',fontSize:11}} axisLine={false} tickLine={false}/>
                        <YAxis tick={{fill:'var(--text-3)',fontSize:10}} axisLine={false} tickLine={false} tickFormatter={v=>`${v/1000}K`}/>
                        <Tooltip content={<ChartTooltip/>}/>
                        <Legend wrapperStyle={{fontSize:12,color:'var(--text-2)'}}/>
                        <Area type="monotone" dataKey="income"   name="Income"   stroke={GREEN} strokeWidth={2} fill="url(#incGrad)"/>
                        <Area type="monotone" dataKey="expenses" name="Expenses" stroke={BLUE}  strokeWidth={2} fill="url(#expGrad)"/>
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </>
              )}

              {/* ══ NET WORTH ══ */}
              {reportTab==='networth' && netWorth && (
                <>
                  {netWorth.netWorth?.length > 0 ? (
                    <>
                      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))',gap:'1.25rem',marginBottom:'1.75rem'}}>
                        {[
                          {icon:'fa-wallet',bg:`linear-gradient(135deg,${GREEN},${BLUE})`,label:'Current Net Worth',value:fmt(netWorth.netWorth[netWorth.netWorth.length-1]?.worth||0)},
                          {icon:'fa-arrow-trend-up',bg:`linear-gradient(135deg,${BLUE},#2563eb)`,label:'Total Growth',value:fmt((netWorth.netWorth[netWorth.netWorth.length-1]?.worth||0)-(netWorth.netWorth[0]?.worth||0))},
                        ].map((k,i)=>(
                          <div key={i} style={{background:'var(--card)',border:'1px solid var(--border)',borderRadius:'var(--r-md)',padding:'1.5rem',display:'flex',alignItems:'center',gap:14}}>
                            <div style={{width:44,height:44,borderRadius:11,background:k.bg,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
                              <i className={`fa-solid ${k.icon}`} style={{color:'#fff',fontSize:'1rem'}}/>
                            </div>
                            <div>
                              <p style={{fontSize:'0.75rem',color:'var(--text-3)',marginBottom:3}}>{k.label}</p>
                              <p style={{fontFamily:'var(--font-head)',fontSize:'1.15rem',fontWeight:800,color:'var(--text-1)'}}>{k.value}</p>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div style={{background:'var(--card)',border:'1px solid var(--border)',borderRadius:'var(--r-md)',padding:'1.5rem'}}>
                        <h3 style={{fontFamily:'var(--font-head)',fontSize:'1rem',fontWeight:700,color:'var(--text-1)',marginBottom:'0.4rem'}}>Net Worth Trend</h3>
                        <p style={{fontSize:'0.78rem',color:'var(--text-3)',marginBottom:'1.25rem'}}>Your total financial value over time</p>
                        <ResponsiveContainer width="100%" height={280}>
                          <AreaChart data={netWorth.netWorth}>
                            <defs>
                              <linearGradient id="nwGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%"  stopColor={GREEN} stopOpacity={0.3}/><stop offset="95%" stopColor={GREEN} stopOpacity={0.02}/>
                              </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)"/>
                            <XAxis dataKey="month" tick={{fill:'var(--text-3)',fontSize:11}} axisLine={false} tickLine={false}/>
                            <YAxis tick={{fill:'var(--text-3)',fontSize:10}} axisLine={false} tickLine={false} tickFormatter={v=>`${(v/1000000).toFixed(1)}M`}/>
                            <Tooltip formatter={(v)=>[fmt(v),'Net Worth']} contentStyle={{background:'var(--card)',border:'1px solid var(--border-md)',borderRadius:8,fontSize:12}}/>
                            <Area type="monotone" dataKey="worth" name="Net Worth" stroke={GREEN} strokeWidth={2.5} fill="url(#nwGrad)" dot={{fill:GREEN,r:5}}/>
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </>
                  ) : (
                    <div style={{textAlign:'center',padding:'3rem',color:'var(--text-3)',background:'var(--card)',border:'1px solid var(--border)',borderRadius:'var(--r-md)'}}>
                      <i className="fa-solid fa-wallet" style={{fontSize:'2.5rem',display:'block',marginBottom:'1rem',opacity:0.3}}/>
                      <p style={{fontSize:'1rem',color:'var(--text-2)',marginBottom:'0.5rem'}}>No net worth data yet</p>
                      <p style={{fontSize:'0.85rem'}}>Add income and expense transactions to track your net worth</p>
                    </div>
                  )}
                </>
              )}
            </>
          )}
        </div>
      </main>

      <style>{`
        @media(max-width:900px){
          main{margin-left:0!important;}
          header{left:0!important;}
        }
      `}</style>
    </div>
  )
}
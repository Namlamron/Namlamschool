import { useState, type ReactNode } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { Bell, BriefcaseBusiness, ChevronDown, Compass, GraduationCap, Handshake, LayoutDashboard, Menu, MessageSquare, Palette, RotateCcw, Search, Settings, Sparkles, Users, WalletCards, X } from 'lucide-react'
import { useDemo } from '../state/DemoContext'
import { roleLabels } from '../data/demoData'
import type { AccountRole } from '../types'
import { Avatar, Modal } from './Ui'

const primary = [
  ['/app', 'Discover', Compass], ['/app/talent', 'Find talent', Search], ['/app/creators', 'Creators', Users],
  ['/app/opportunities', 'Opportunities', BriefcaseBusiness], ['/app/students', 'Student network', GraduationCap],
  ['/app/challenges', 'Challenges', Palette], ['/app/sponsors', 'Sponsorships', Handshake], ['/app/messages', 'Messages', MessageSquare],
] as const
const secondary = [['/app/membership', 'Membership', WalletCards], ['/app/dashboard', 'My workspace', LayoutDashboard], ['/app/settings', 'Settings', Settings]] as const

const titles: Record<string, string> = {
  '/app': 'Discover', '/app/talent': 'Talent directory', '/app/creators': 'Creator directory', '/app/opportunities': 'Opportunities',
  '/app/students': 'Student network', '/app/challenges': 'Creative challenges', '/app/sponsors': 'Sponsorship marketplace',
  '/app/messages': 'Messages', '/app/membership': 'Membership', '/app/dashboard': 'My workspace', '/app/settings': 'Settings',
}

export function AppShell({ children }: { children: ReactNode }) {
  const { state, dispatch } = useDemo()
  const [accountsOpen, setAccountsOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [resetOpen, setResetOpen] = useState(false)
  const location = useLocation()
  const account = roleLabels[state.activeRole]
  const title = titles[location.pathname] ?? (location.pathname.includes('/talent/') ? 'Professional profile' : location.pathname.includes('/creators/') ? 'Creator profile' : 'NAM Network')
  const switchAccount = (role: AccountRole) => { dispatch({ type: 'SWITCH_ACCOUNT', role }); setAccountsOpen(false) }
  const closeMobile = () => setMobileOpen(false)

  return <div className="app-shell">
    <aside className={`sidebar ${mobileOpen ? 'open' : ''}`} aria-label="Platform navigation">
      <div className="sidebar-brand"><Link to="/" className="brand-mark" aria-label="NAM Network home">N</Link><div><strong className="display">NAM Network</strong><div className="text-[10px] muted">Pitch demonstration</div></div><button className="icon-btn mobile-nav-close ml-auto" onClick={closeMobile} aria-label="Close navigation"><X size={18}/></button></div>
      <nav onClick={closeMobile}>{primary.map(([to, label, Icon]) => <NavLink key={to} end={to === '/app'} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} to={to}><Icon size={17}/><span>{label}</span></NavLink>)}</nav>
      <nav className="mt-4 pt-4 border-t hairline" onClick={closeMobile}>{secondary.map(([to, label, Icon]) => <NavLink key={to} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} to={to}><Icon size={17}/><span>{label}</span></NavLink>)}</nav>
      <button className="nav-link mt-2 text-left" onClick={() => setResetOpen(true)}><RotateCcw size={17}/>Reset demo</button>
      <div className="sidebar-account relative">
        {accountsOpen && <div className="account-popover" role="menu" aria-label="Switch demonstration account">{(Object.entries(roleLabels) as [AccountRole, typeof account][]).map(([role, option]) => <button role="menuitem" key={role} className={`account-option ${role === state.activeRole ? 'active' : ''}`} onClick={() => switchAccount(role)}><Avatar initials={option.initials} color={role === 'creator' ? '#a982ff' : role === 'student' ? '#ffb454' : role === 'sponsor' ? '#63d7b0' : '#5f8cff'} size={34}/><span><strong className="block text-xs">{option.name}</strong><span className="text-[10px] muted">{option.detail}</span></span></button>)}</div>}
        <button className="account-option" onClick={() => setAccountsOpen(value => !value)} aria-expanded={accountsOpen}><Avatar initials={account.initials} color="#5f8cff" size={36}/><span className="min-w-0 flex-1"><strong className="block text-xs truncate">{account.name}</strong><span className="text-[10px] muted truncate block">{account.detail}</span></span><ChevronDown size={15}/></button>
      </div>
    </aside>
    <main className="app-main" id="main-content">
      <header className="app-header">
        <div className="mobile-topbar"><button className="icon-btn" onClick={() => setMobileOpen(true)} aria-label="Open navigation"><Menu size={19}/></button><strong className="display">NAM</strong></div>
        <div className="app-title"><h1 className="display">{title}</h1><div className="text-[11px] muted">{account.detail} view</div></div>
        <div className="flex items-center gap-2"><button className="icon-btn" aria-label="Notifications" onClick={() => window.alert('No new notifications in this demonstration.')}><Bell size={17}/></button><Link className="btn btn-primary btn-small" to="/app/opportunities"><Sparkles size={15}/>Explore work</Link></div>
      </header>
      <div className="demo-ribbon"><strong>Classroom demo:</strong> profiles, opportunities, sponsors, pricing, and institutional references are fictional or illustrative unless explicitly replaced with approved data.</div>
      {children}
    </main>
    {resetOpen && <Modal title="Reset the presentation demo?" onClose={() => setResetOpen(false)}><p className="muted leading-7">This restores the original account, messages, saves, applications, posts, and profile details stored in this browser.</p><div className="modal-actions"><button className="btn btn-secondary" onClick={() => setResetOpen(false)}>Keep current data</button><button className="btn btn-primary" onClick={() => { dispatch({ type: 'RESET' }); setResetOpen(false) }}>Reset demo</button></div></Modal>}
  </div>
}

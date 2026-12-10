import { Bookmark, Check, MapPin, Play, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useEffect, type CSSProperties, type ReactNode } from 'react'
import { useDemo } from '../state/DemoContext'
import type { Opportunity, Professional } from '../types'

export function Avatar({ initials, color, size = 44 }: { initials: string; color: string; size?: number }) {
  return <span className="avatar" style={{ '--accent': color, width: size, height: size, borderRadius: Math.max(10, size * .22), fontSize: size * .3 } as CSSProperties}>{initials}</span>
}

export function Tag({ children, tone }: { children: ReactNode; tone?: 'paid' | 'collab' | 'blue' }) {
  return <span className={`tag ${tone ? `tag-${tone}` : ''}`}>{children}</span>
}

export function PageTitle({ title, copy, action }: { title: string; copy: string; action?: ReactNode }) {
  return <div className="page-title"><div><h2 className="display">{title}</h2><p>{copy}</p></div>{action}</div>
}

export function ProfessionalCard({ person, onMessage }: { person: Professional; onMessage?: (person: Professional) => void }) {
  return <article className="talent-card">
    <div className="talent-top">
      <Avatar initials={person.initials} color={person.accent} size={48} />
      <div><h3>{person.name}</h3><div className="muted text-xs">{person.discipline} · {person.level}</div></div>
    </div>
    <p>{person.bio}</p>
    <div className="flex flex-wrap gap-1.5">{person.skills.slice(0, 3).map(skill => <Tag key={skill}>{skill}</Tag>)}</div>
    <div className="talent-card-actions">
      <span className="text-xs muted flex items-center gap-1"><MapPin size={13} /> {person.location} · {person.availability}</span>
      <div className="flex gap-2">
        {onMessage && <button className="btn btn-secondary btn-small" onClick={() => onMessage(person)}>Message</button>}
        <Link className="btn btn-primary btn-small" to={`/app/talent/${person.id}`}>View profile</Link>
      </div>
    </div>
  </article>
}

export function OpportunityCard({ opportunity, onOpen }: { opportunity: Opportunity; onOpen?: (opportunity: Opportunity) => void }) {
  const { state, dispatch } = useDemo()
  const saved = state.savedIds.includes(opportunity.id)
  return <article className="opportunity-card">
    <div className="flex justify-between gap-3 items-start">
      <div className="flex flex-wrap gap-2"><Tag tone={opportunity.paid ? 'paid' : 'collab'}>{opportunity.paid ? 'Paid opportunity' : 'Unpaid collaboration'}</Tag><Tag>{opportunity.type}</Tag></div>
      <button className="icon-btn" aria-label={saved ? 'Saved' : 'Save opportunity'} onClick={() => dispatch({ type: 'SAVE_ITEM', id: opportunity.id })}>{saved ? <Check size={17} /> : <Bookmark size={17} />}</button>
    </div>
    <h3>{opportunity.title}</h3>
    <div className="muted text-xs mb-2">{opportunity.creatorName}</div>
    <p>{opportunity.summary}</p>
    <div className="card-meta"><span>{opportunity.compensation}</span><span>·</span><span>{opportunity.location}</span><span>·</span><span>{opportunity.posted}</span></div>
    <div className="card-actions">{onOpen
      ? <button className="btn btn-primary btn-small" onClick={() => onOpen(opportunity)}>View opportunity</button>
      : <Link className="btn btn-primary btn-small" to="/app/opportunities">View opportunity</Link>}{opportunity.studentFriendly && <Tag tone="blue">Student-friendly</Tag>}</div>
  </article>
}

export function Modal({ title, children, onClose }: { title: string; children: ReactNode; onClose: () => void }) {
  useEffect(() => {
    const close = (event: KeyboardEvent) => event.key === 'Escape' && onClose()
    document.addEventListener('keydown', close)
    return () => document.removeEventListener('keydown', close)
  }, [onClose])
  return <div className="modal-backdrop" role="presentation" onMouseDown={event => event.currentTarget === event.target && onClose()}>
    <section className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="flex justify-between items-start gap-3"><h2 id="modal-title" className="display">{title}</h2><button className="icon-btn" onClick={onClose} aria-label="Close dialog"><X size={18} /></button></div>
      {children}
    </section>
  </div>
}

export function MediaPlaceholder({ color, label, tall = false }: { color: string; label: string; tall?: boolean }) {
  return <div className="grid place-items-center relative overflow-hidden rounded-lg border border-white/10" style={{ minHeight: tall ? 260 : 150, background: `linear-gradient(145deg, ${color}55, #111722 58%)` }}>
    <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'linear-gradient(135deg, transparent 48%, white 49%, transparent 50%)', backgroundSize: '26px 26px' }} />
    <div className="relative text-center"><Play size={30} className="mx-auto mb-2" /><span className="text-xs text-slate-300">{label}</span></div>
  </div>
}

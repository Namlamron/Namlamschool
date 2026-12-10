import { ArrowRight, BriefcaseBusiness, Check, GraduationCap, Handshake, Play, ShieldCheck, Sparkles, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import { opportunities, professionals } from '../data/demoData'
import { Avatar, Tag } from '../components/Ui'

export function LandingPage() {
  const featured = professionals.slice(0, 3)
  return <div id="main-content">
    <header className="page-wrap"><nav className="public-nav" aria-label="Public navigation">
      <Link to="/" className="flex items-center gap-3"><span className="brand-mark">N</span><span><strong className="display block">NAM Network</strong><span className="text-[10px] muted">School business pitch</span></span></Link>
      <div className="public-nav-links"><a href="#how">How it works</a><a href="#students">For students</a><a href="#membership">Membership</a><Link className="btn btn-primary btn-small" to="/app">Enter live demo <ArrowRight size={15}/></Link></div>
    </nav></header>

    <main>
      <section className="page-wrap hero">
        <div>
          <div className="flex items-center gap-2 mb-6 text-sm blue"><Sparkles size={16}/><span>Creative careers are built together.</span></div>
          <h1 className="display">Find the people behind your next great idea.</h1>
          <p className="hero-copy">NAM Network is where creators find editors, artists, writers, musicians, and the many other professionals who make online content possible—and where emerging talent gets a fair chance to be seen.</p>
          <div className="hero-actions"><Link className="btn btn-primary" to="/app">Explore the interactive demo <ArrowRight size={17}/></Link><a className="btn btn-secondary" href="#how"><Play size={16}/>See how it works</a></div>
          <p className="hero-note">A functional classroom demonstration. All marketplace data is fictional or illustrative.</p>
        </div>
        <div className="studio-wall" aria-label="A visual studio wall connecting a creator brief with creative talent">
          <div className="connector one"/><div className="connector two"/>
          <article className="studio-card creator" style={{ '--accent': '#a982ff' } as React.CSSProperties}><span className="pin"/><div className="flex gap-3 items-center"><Avatar initials="MO" color="#a982ff" size={45}/><div><strong>Monarch</strong><div className="text-xs muted">Creator · illustrative</div></div></div><p className="text-xs muted mt-3 leading-5">Looking for a long-term editing partner who understands the voice of the channel.</p></article>
          <article className="studio-card brief" style={{ '--accent': '#ff8066' } as React.CSSProperties}><span className="pin"/><Tag tone="paid">Paid recurring brief</Tag><h3 className="mt-3 mb-1">Short-form video editor</h3><p className="text-xs muted leading-5">Three vertical edits per package · Remote · Portfolio or challenge accepted</p><div className="mt-3 text-xs coral">Illustrative: $250–$400 / package</div></article>
          <article className="studio-card talent" style={{ '--accent': '#5f8cff' } as React.CSSProperties}><span className="pin"/><div className="flex gap-3 items-center"><Avatar initials="RB" color="#5f8cff" size={45}/><div><strong>Rich Benz</strong><div className="text-xs muted">Video editor</div></div></div><div className="mt-3 flex gap-1 flex-wrap"><Tag>Story pacing</Tag><Tag>Captions</Tag></div></article>
          <span className="wall-legend">A working relationship, not a bidding war.</span>
        </div>
      </section>

      <section className="landing-section page-wrap">
        <div className="section-head"><h2 className="display">Every channel is a creative team—even before it feels like one.</h2><p>Online work spans more disciplines than any one creator can master. NAM makes those roles visible and gives each person space to show how they think, not only what they have shipped.</p></div>
        <div className="story-grid">
          <article className="story-cell"><div><Users className="blue"/><h3 className="mt-5">Build a real creative team</h3><p>Find a one-time collaborator, a recurring freelancer, or someone who can grow with the channel.</p></div><Link className="blue text-sm font-bold" to="/app/talent">Browse creative professionals</Link></article>
          <article className="story-cell"><div><BriefcaseBusiness className="coral"/><h3 className="mt-5">Work with context</h3><p>Briefs show expectations, compensation, skills, and whether the relationship is paid or collaborative.</p></div><Link className="coral text-sm font-bold" to="/app/opportunities">See open work</Link></article>
          <article className="story-cell"><div><GraduationCap className="mint"/><h3 className="mt-5">Start before the résumé</h3><p>Students and emerging talent can use standardized challenges to make skill visible without invented experience.</p></div><Link className="mint text-sm font-bold" to="/app/challenges">Explore challenges</Link></article>
        </div>
      </section>

      <section className="landing-section page-wrap">
        <div className="section-head"><h2 className="display">Open work, written like a professional relationship.</h2><p>Compensation appears alongside expectations. Unpaid collaboration is labeled plainly, never mixed into paid work.</p></div>
        <div>{opportunities.slice(0,3).map(item => <div className="opportunity-strip" key={item.id}><div><strong>{item.title}</strong><div className="text-xs muted mt-1">{item.creatorName}</div></div><div className="text-sm muted">{item.type}</div><div><Tag tone={item.paid ? 'paid' : 'collab'}>{item.paid ? 'Paid' : 'Collaboration'}</Tag></div><Link className="btn btn-secondary btn-small" to="/app/opportunities">View brief</Link></div>)}</div>
      </section>

      <section className="landing-section page-wrap">
        <div className="section-head"><h2 className="display">Talent is more than a job title.</h2><p>Portfolios, tools, availability, working preferences, and challenges help collaborators find a good fit—not simply the lowest rate.</p></div>
        <div className="people-row">{featured.map(person => <article className="person-tile" key={person.id}><div className="person-art" style={{ '--accent': person.accent } as React.CSSProperties}>{person.initials}</div><div><div className="mt-5 text-xs muted">{person.discipline}</div><h3 className="text-xl my-1">{person.name}</h3><div className="flex flex-wrap gap-1 mt-3">{person.skills.slice(0,2).map(skill => <Tag key={skill}>{skill}</Tag>)}</div></div><Link className="blue text-sm font-bold mt-5" to={`/app/talent/${person.id}`}>View portfolio</Link></article>)}</div>
      </section>

      <section className="landing-section page-wrap" id="how">
        <div className="section-head"><h2 className="display">From need to working relationship.</h2><p>NAM supports discovery and conversation. People still set their own rates, terms, and payment arrangements.</p></div>
        <div className="process-list"><article className="process-item"><div className="step">01</div><h3>Show the work clearly</h3><p>Creators post scoped opportunities. Professionals build portfolios around skills, process, and availability.</p></article><article className="process-item"><div className="step">02</div><h3>Discover mutual fit</h3><p>Search by discipline, software, experience, work type, student status, and collaboration style.</p></article><article className="process-item"><div className="step">03</div><h3>Build independently</h3><p>Message, apply, and form a team. NAM takes no percentage from the work people do together.</p></article></div>
      </section>

      <section className="landing-section page-wrap" id="students">
        <div className="grid md:grid-cols-[1fr_.9fr] gap-6 items-stretch">
          <div className="p-8 md:p-14 border hairline rounded-2xl bg-[#111722]"><GraduationCap size={34} className="mint"/><h2 className="display text-4xl md:text-6xl leading-none mt-8 mb-5">A bridge from campus craft to creative careers.</h2><p className="muted leading-7 max-w-2xl">The long-term vision is a university network for creator-economy work: student-friendly briefs, portfolio challenges, campus communities, and emerging-talent discovery.</p><Link className="btn btn-secondary mt-7" to="/app/students">Open student network</Link></div>
          <div className="p-8 border border-amber-900/60 rounded-2xl bg-[#211a13]"><div className="text-amber-300 text-sm font-bold">Hypothetical university example</div><h3 className="display text-3xl mt-6">San Francisco State University</h3><p className="text-amber-100/70 leading-7 mt-4">Shown only to illustrate how a future campus page could surface creative programs, student portfolios, and opportunities. This demo does not claim an endorsement, partnership, or official SFSU program.</p><div className="mt-8 pt-6 border-t border-amber-900/60 text-sm text-amber-200/70">Potential path: campus communities → portfolio building → paid creative opportunities</div></div>
        </div>
      </section>

      <section className="landing-section page-wrap" id="membership">
        <div className="membership-band"><div><Handshake size={32}/><h2 className="display mt-8">Membership funds the network. Your work stays yours.</h2><p className="leading-7 text-slate-600 max-w-2xl">An affordable subscription supports professional discovery, opportunities, portfolios, and collaboration tools. Example pricing in this demo is illustrative—not a finalized price.</p><Link className="btn bg-slate-950 text-white mt-7" to="/app/membership">View the membership model</Link></div><div className="membership-principles"><div><Check size={20}/><span><strong className="block">No commission on creative work</strong><span className="text-sm text-slate-600">NAM does not take a percentage of project payments.</span></span></div><div><ShieldCheck size={20}/><span><strong className="block">Independent terms and payment</strong><span className="text-sm text-slate-600">Collaborators negotiate rates and arrange payment directly.</span></span></div><div><Users size={20}/><span><strong className="block">Built for lasting teams</strong><span className="text-sm text-slate-600">One-time work can become a sustainable working relationship.</span></span></div></div></div>
      </section>

      <section className="landing-section page-wrap">
        <div className="section-head"><h2 className="display">A future worth building toward.</h2><p>These are potential initiatives—not existing programs or funded commitments.</p></div>
        <div className="grid md:grid-cols-4 border hairline">{['University partnerships', 'Expanded creative career pathways', 'Professional networking communities', 'A fair-pay creator support fund'].map((item,index) => <div key={item} className="p-6 min-h-48 border-b md:border-b-0 md:border-r last:border-r-0 hairline"><div className="blue text-sm">Future {index+1}</div><h3 className="mt-14 text-lg">{item}</h3></div>)}</div>
      </section>

      <section className="page-wrap pb-28 text-center"><h2 className="display text-5xl md:text-7xl max-w-4xl mx-auto leading-none">See what NAM Network could become.</h2><p className="muted mt-6">Switch accounts, browse work, open portfolios, send a message, and reset it all before class.</p><Link className="btn btn-primary mt-8" to="/app">Enter the interactive demo <ArrowRight size={17}/></Link></section>
    </main>
    <footer className="site-footer"><div className="page-wrap flex flex-wrap justify-between gap-5"><div><strong className="display text-white">NAM Network</strong><div className="text-xs mt-1">University entrepreneurship classroom demonstration</div></div><div className="text-xs max-w-lg">No displayed university, sponsor, opportunity, statistic, portfolio item, or partnership should be treated as a real-world claim unless replaced with reviewed, approved information.</div></div></footer>
  </div>
}

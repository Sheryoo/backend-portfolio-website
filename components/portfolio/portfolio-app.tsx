'use client'

import Image from 'next/image'
import emailjs from '@emailjs/browser'
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Braces, BriefcaseBusiness, Check, ChevronDown, Code2, Database, Globe2, Layers3, Mail, Menu, Network, Send, Server, X } from 'lucide-react'
import { experiences, principles, profile, repositories, skillGroups } from '@/lib/portfolio-data'

type Project = {
  slug: string
  title: string
  category: string
  description: string
  period: string
  featured: boolean
  link?: string
  tags: string[]
  highlights: string[]
}

const navItems = [
  ['Home', '#home'], ['About', '#about'], ['Experience', '#experience'], ['Projects', '#projects'], ['Skills', '#skills'], ['Contact', '#contact'],
]

export function PortfolioApp({ projects }: { projects: Project[] }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('home')
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible) setActive(visible.target.id === 'philosophy' ? 'projects' : visible.target.id === 'background' ? 'skills' : visible.target.id)
    }, { rootMargin: '-20% 0px -65% 0px', threshold: [0, 0.2, 0.5] })
    document.querySelectorAll('main section[id], main > div[id="home"]').forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const reveal = reduceMotion ? {} : { initial: { opacity: 0, y: 18 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-60px' }, transition: { duration: 0.55, ease: 'easeOut' as const } }

  return (
    <MotionConfig reducedMotion="user"><div className="site-shell">
      <a href="#main" className="skip-link">Skip to content</a>
      <header className="topbar">
        <a className="wordmark" href="#home" aria-label="Sherif Shaaban home"><span className="wordmark-mark">S<span>.</span></span><span className="wordmark-name">SHERIF SHAABAN<small>BACKEND ENGINEER</small></span></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map(([label, href]) => <a key={href} aria-current={active === href.slice(1) ? 'location' : undefined} className={active === href.slice(1) ? 'nav-link active' : 'nav-link'} href={href}>{label}</a>)}
        </nav>
        <div className="nav-actions"><a className="nav-cv" href="/Sherif-Shaaban-CV.pdf" download="Sherif-Shaaban-CV.pdf">Download CV <ArrowDownRight size={15} /></a><button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button></div>
        <AnimatePresence>{menuOpen && <motion.nav className="mobile-nav" aria-label="Mobile navigation" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
          {navItems.map(([label, href], index) => <a key={href} href={href} onClick={() => setMenuOpen(false)}><span>0{index + 1}</span>{label}<ArrowUpRight size={15} /></a>)}
          <a href="/Sherif-Shaaban-CV.pdf" download="Sherif-Shaaban-CV.pdf" onClick={() => setMenuOpen(false)}><span>CV</span>Download CV<ArrowDown size={15} /></a>
        </motion.nav>}</AnimatePresence>
      </header>

      <main id="main">
        <section id="home" className="hero-section">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> CAIRO, EGYPT <span className="eyebrow-line" /> PRODUCTION BACKEND ENGINEERING</div>
            <p className="hero-kicker">Backend Engineer <span>/</span> Systems Architect</p>
            <h1>Sherif<br /><span>Shaaban</span><i>.</i></h1>
            <p className="hero-intro">I build scalable backend systems, engineer reliable APIs, and turn complex business requirements into maintainable software.</p>
            <div className="hero-actions"><a className="button-primary" href="#projects">Explore selected work <ArrowUpRight size={17} /></a><a className="button-secondary" href="/Sherif-Shaaban-CV.pdf" download="Sherif-Shaaban-CV.pdf">Download CV <ArrowDown size={15} /></a></div>
            <div className="social-row"><a href={profile.github} target="_blank" rel="noreferrer"><Code2 size={16} /> GitHub <ArrowUpRight size={12} /></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><BriefcaseBusiness size={16} /> LinkedIn <ArrowUpRight size={12} /></a><span className="social-divider" /><span className="hero-experience"><strong>4+</strong> years building backend systems</span></div>
          </div>
          <div className="systems-visual" role="img" aria-label="Backend request lifecycle: a client request enters an API layer, moves through an asynchronous worker queue, and persists in PostgreSQL">
            <div className="visual-topline"><span>FIG. 01 / REQUEST LIFECYCLE</span><span className="live-label"><i /> SYSTEM MAP</span></div>
            <div className="system-map">
              <svg className="connection-lines" viewBox="0 0 600 360" aria-hidden="true"><path d="M136 108H250V180H352" /><path d="M136 252H250V180" /><path d="M416 180H500V108" /><path d="M416 180H500V252" /><circle className="pulse pulse-a" r="4"><animateMotion dur="4s" repeatCount="indefinite" path="M136 108H250V180H352" /></circle><circle className="pulse pulse-b" r="4"><animateMotion dur="4.8s" repeatCount="indefinite" path="M136 252H250V180H352" /></circle></svg>
              <div className="node node-client"><span className="node-icon"><Globe2 size={17} /></span><small>01 / ENTRY</small><strong>Client</strong><em>HTTP request</em></div>
              <div className="node node-api"><span className="node-icon"><Server size={18} /></span><small>02 / ROUTE</small><strong>API layer</strong><em>validate · authorize</em></div>
              <div className="node node-queue"><span className="node-icon"><Layers3 size={18} /></span><small>03 / PROCESS</small><strong>Worker queue</strong><em>async jobs</em></div>
              <div className="node node-db"><span className="node-icon"><Database size={18} /></span><small>04 / PERSIST</small><strong>PostgreSQL</strong><em>transactional data</em></div>
              <div className="flow-caption"><span className="flow-dash" /> From request to reliable result<span className="flow-end">→</span></div>
            </div>
            <div className="visual-foot"><span>DESIGNED FOR REAL-WORLD LOAD</span><span>NODE.JS · TYPESCRIPT · POSTGRES</span></div>
          </div>
          <div className="hero-rail"><span>01 — ENGINEERING, END TO END</span><a href="#about" aria-label="Scroll to about section"><ArrowDown size={17} /></a><span>SCROLL TO EXPLORE</span></div>
        </section>

        <motion.section id="about" className="section about-section" {...reveal}>
          <SectionHeading number="01" label="A LITTLE CONTEXT" title={<>Engineering systems<br />that solve real problems.</>} />
          <div className="about-layout"><figure className="about-portrait"><Image src="/sherif-shaaban.png" alt="Sherif Shaaban wearing a navy suit and white shirt." width={400} height={400} sizes="(max-width: 700px) 190px, (max-width: 950px) 170px, 200px" /></figure><div className="about-lede"><p>I’m a Backend Engineer with 4+ years of experience designing and building production backends using Node.js, TypeScript, Strapi, NestJS, and Koa.js.</p><p>My work spans scalable APIs, database-layer design, third-party integrations, payment systems, asynchronous processing, and maintainable architecture. I enjoy hard engineering problems, performance work, open source, and taking products from zero to useful.</p><a className="text-link" href="#experience">How I got here <ArrowRight size={15} /></a></div>
            <div className="capability-list"><Capability icon={<Server />} title="Production backend engineering" note="Services built to run, evolve, and stay understandable." /><Capability icon={<Database />} title="Data & concurrency" note="Query design, transactions, and correctness under load." /><Capability icon={<Network />} title="Integrations & async systems" note="Payment flows, external APIs, queues, and workers." /><Capability icon={<Code2 />} title="Ownership & open source" note="From product foundations to fixes shared upstream." /></div></div>
          <div className="about-ribbon"><span>THE WORK ISN’T JUST AN ENDPOINT.</span><strong>It’s the system behind it.</strong><span>MODEL → INTEGRATE → OPERATE</span></div>
        </motion.section>

        <motion.section id="experience" className="section experience-section" {...reveal}>
          <SectionHeading number="02" label="THE PATH SO FAR" title={<>Production systems.<br /><span>Real constraints.</span></>} aside="A hands-on track record across SaaS, payments, ticketing, and product engineering." />
          <div className="timeline">{experiences.map((item, index) => <ExperienceItem key={item.company} experience={item} index={index} />)}</div>
        </motion.section>

        <motion.section id="philosophy" className="section principles-section" {...reveal}>
          <SectionHeading number="03" label="HOW I THINK" title={<>Good systems are<br />built on good decisions.</>} aside="A few principles I bring to the work, from the data model to the last mile." />
          <div className="principles-grid">{principles.map((item, index) => <article className="principle" key={item.title}><span className="principle-index">0{index + 1}</span><h3>{item.title}</h3><p>{item.text}</p><span className="principle-arrow"><ArrowUpRight size={16} /></span></article>)}</div>
        </motion.section>

        <motion.section id="projects" className="section projects-section" {...reveal}>
          <SectionHeading number="04" label="SELECTED WORK" title={<>Products I’ve helped<br />bring to life.</>} aside="A selection of product work, open-source contributions, and experiments." />
          <div className="project-stack">{projects.sort((a, b) => Number(b.featured) - Number(a.featured)).map((project, index) => <ProjectFeature project={project} index={index} key={project.slug} />)}</div>
          <div className="open-source-band"><div><span className="eyebrow-label">IN THE STRAPI ECOSYSTEM</span><h3>Open source, in the details.</h3><p>Public plugin work, alongside upstream pull requests you can inspect for yourself.</p></div><div className="source-links"><a href="https://github.com/Sheryoo/strapi-cache" target="_blank" rel="noreferrer"><span>strapi-cache</span><small>Strapi v5 · LRU cache plugin</small><ArrowUpRight size={15} /></a><a href="https://github.com/Sheryoo/strapi-plugin-multi-enum-select" target="_blank" rel="noreferrer"><span>multi-enum-select</span><small>Strapi custom field repository</small><ArrowUpRight size={15} /></a><a href="https://github.com/TupiC/strapi-cache/pull/105" target="_blank" rel="noreferrer"><span>strapi-cache · PR #105</span><small>Dynamic GraphQL routes · merged</small><ArrowUpRight size={15} /></a><a href="https://github.com/strapi/strapi/pull/26549" target="_blank" rel="noreferrer"><span>Strapi core · PR #26549</span><small>Deploy widget · closed, not merged</small><ArrowUpRight size={15} /></a></div></div>
          <div className="repo-heading"><div><span className="eyebrow-label">FROM THE GITHUB PROFILE</span><h3>Things I’ve built in public.</h3></div><a className="text-link" href={profile.github} target="_blank" rel="noreferrer">Explore all repositories <ArrowUpRight size={15} /></a></div>
          <div className="repo-grid">{repositories.filter((repo) => repo.kind === 'Personal project').map((repo) => <a className="repo-row" href={repo.href} key={repo.name} target="_blank" rel="noreferrer"><span className="repo-icon"><Braces size={17} /></span><span className="repo-copy"><strong>{repo.name}</strong><small>{repo.description}</small></span><span className="repo-language"><i />{repo.language}</span><ArrowUpRight className="repo-arrow" size={15} /></a>)}</div>
        </motion.section>

        <motion.section id="skills" className="section skills-section" {...reveal}>
          <SectionHeading number="05" label="TOOLS OF THE TRADE" title={<>A toolkit for the<br /><span>whole system.</span></>} aside="Technologies are tools, not a scoreboard. Here’s the range I work across." />
          <SkillsExplorer />
        </motion.section>

        <motion.section id="background" className="section background-section" {...reveal}>
          <div className="background-panel"><div><span className="eyebrow-label">A FOUNDATION IN COMPUTING</span><h2>AI foundations.<br /><span>Backend in practice.</span></h2><p>Bachelor of Artificial Intelligence · 2024<br />Faculty of Artificial Intelligence, Kafrelsheikh University</p><div className="grade-mark"><span>ACADEMIC GRADE</span><strong>B+</strong></div></div><div className="language-panel"><span className="eyebrow-label">LANGUAGES</span><Language name="Arabic" level="Native" value="Native" /><Language name="English" level="Professional working proficiency" value="Professional" /><Language name="German" level="Beginner" value="Beginner" /><div className="language-note">Communication that keeps the collaboration moving.</div></div></div>
        </motion.section>

        <motion.section id="contact" className="section contact-section" {...reveal}>
          <div className="contact-heading"><span className="eyebrow-label">06 / START A CONVERSATION</span><h2>Have an interesting<br /><span>problem to solve?</span></h2><p>I’m always interested in discussing backend architecture, challenging engineering problems, and opportunities to build meaningful products.</p><div className="contact-details"><a href={`mailto:${profile.email}`}><Mail size={15} />{profile.email}<ArrowUpRight size={13} /></a><a href={`tel:${profile.phone.replaceAll(' ', '')}`}>{profile.phone}<ArrowUpRight size={13} /></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><BriefcaseBusiness size={15} />LinkedIn<ArrowUpRight size={13} /></a><a href={profile.github} target="_blank" rel="noreferrer"><Code2 size={15} />GitHub<ArrowUpRight size={13} /></a></div></div>
          <ContactForm />
        </motion.section>
      </main>
      <footer className="footer"><a className="wordmark" href="#home"><span className="wordmark-mark">S<span>.</span></span><span className="wordmark-name">SHERIF SHAABAN<small>BACKEND ENGINEER</small></span></a><span>BUILT WITH CARE IN CAIRO, EGYPT</span><a href="#home">BACK TO TOP ↑</a><span>© {new Date().getFullYear()} SHERIF SHAABAN</span></footer>
    </div></MotionConfig>
  )
}

function SectionHeading({ number, label, title, aside }: { number: string; label: string; title: React.ReactNode; aside?: string }) {
  return <div className="section-heading"><span className="section-number">{number}</span><div className="section-heading-main"><span className="eyebrow-label">{label}</span><h2>{title}</h2></div>{aside && <p className="section-aside">{aside}</p>}</div>
}

function Capability({ icon, title, note }: { icon: React.ReactNode; title: string; note: string }) {
  return <div className="capability"><span className="capability-icon">{icon}</span><div><h3>{title}</h3><p>{note}</p></div><ArrowUpRight className="capability-arrow" size={15} /></div>
}

function ExperienceItem({ experience, index }: { experience: (typeof experiences)[number]; index: number }) {
  const [expanded, setExpanded] = useState(index === 0)
  return <article className={`timeline-item ${expanded ? 'expanded' : ''}`}><div className="timeline-marker"><span>{String(index + 1).padStart(2, '0')}</span><i /></div><div className="timeline-content"><button className="experience-toggle" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}><div className="experience-primary"><span className="experience-period">{experience.period}</span><h3>{experience.company}</h3><span className="experience-role">{experience.role}</span></div><div className="experience-summary"><p>{experience.summary}</p><span className="experience-location">{experience.location}</span></div><ChevronDown className="experience-chevron" size={18} /></button><AnimatePresence initial={false}><motion.div className="experience-details" initial={false} animate={{ height: expanded ? 'auto' : 0, opacity: expanded ? 1 : 0 }} transition={{ duration: 0.3 }} style={{ overflow: 'hidden' }}><ul>{experience.details.map((detail) => <li key={detail}>{detail}</li>)}</ul><div className="tag-list">{experience.stack.map((tech) => <span key={tech}>{tech}</span>)}</div></motion.div></AnimatePresence></div></article>
}

function ProjectFeature({ project, index }: { project: Project; index: number }) {
  const isFlagship = project.featured
  return <article className={`project-feature ${isFlagship ? 'project-flagship' : ''}`}><div className="project-art" aria-hidden="true"><div className="project-art-grid" />{isFlagship ? <div className="editor-frame"><div className="editor-toolbar"><span /><span /><span /><i>DESIGNKIT / CANVAS</i></div><div className="editor-body"><div className="editor-sidebar"><i /><i /><i /><i /></div><div className="editor-canvas"><span className="canvas-label">TEMPLATE / 014</span><strong>Make<br />something<br /><em>matter.</em></strong><span className="canvas-shape" /><span className="canvas-controls">↗ 100%</span></div><div className="editor-properties"><i /><i /><i /></div></div><div className="editor-status"><span>LAYERS 04</span><span>ALL CHANGES SAVED</span></div></div> : <div className="inventory-art"><div className="inventory-top"><span>INVENTORY / OVERVIEW</span><span>•••</span></div><div className="inventory-number"><strong>Expiry tracking</strong><span>BRANCH STOCK</span></div><div className="inventory-lines"><i /><i /><i /><i /></div><div className="inventory-side"><span>01</span><span>02</span><span>03</span><span>04</span></div><div className="inventory-chart"><i /><i /><i /><i /><i /><i /><i /></div></div>}<span className="art-index">0{index + 1} / SELECTED</span></div><div className="project-info"><div className="project-meta"><span>{project.category}</span><span>{project.period}</span></div><h3>{project.title}<span>{isFlagship && <span className="project-badge">FLAGSHIP</span>}</span></h3><p>{project.description}</p><ul className="project-highlights">{project.highlights.map((highlight) => <li key={highlight}><Check size={13} />{highlight}</li>)}</ul><div className="project-bottom"><div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>{project.link && <a href={project.link} aria-label={`View ${project.title}`} target="_blank" rel="noreferrer"><ArrowUpRight size={17} /></a>}</div></div></article>
}

function SkillsExplorer() {
  const [selected, setSelected] = useState(0)
  const active = skillGroups[selected]
  return <div className="skills-explorer"><div className="skill-tabs" role="tablist" aria-label="Technology categories" onKeyDown={(event) => { const direction = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0; if (direction) { event.preventDefault(); const next = (selected + direction + skillGroups.length) % skillGroups.length; setSelected(next); document.getElementById(`skill-tab-${next}`)?.focus() } }}>{skillGroups.map((group, index) => <button id={`skill-tab-${index}`} key={group.name} type="button" role="tab" tabIndex={selected === index ? 0 : -1} aria-controls="skill-panel" aria-selected={selected === index} className={selected === index ? 'skill-tab selected' : 'skill-tab'} onClick={() => setSelected(index)}><span>{group.mark}</span>{group.name}<ArrowUpRight size={13} /></button>)}</div><div id="skill-panel" className="skill-display" role="tabpanel" aria-labelledby={`skill-tab-${selected}`}><div className="skill-display-top"><div><span className="eyebrow-label">CAPABILITY GROUP / {active.mark}</span><h3>{active.name}</h3></div><span className="skill-count">{String(active.skills.length).padStart(2, '0')} technologies</span></div><div className="skill-pills">{active.skills.map((skill, index) => <motion.span key={skill} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.035 }}><i />{skill}</motion.span>)}</div><div className="skill-foot"><span>USED IN PRODUCTION WHERE THE PROBLEM CALLS FOR IT</span><Code2 size={16} /></div></div></div>
}

function Language({ name, level, value }: { name: string; level: string; value: string }) {
  return <div className="language-row"><span><strong>{name}</strong><small>{level}</small></span><i>{value}</i></div>
}

function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')
  const emailjsInitialized = useRef(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'sending') return

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
    if (!serviceId || !templateId || !publicKey) {
      setStatus('error')
      setMessage('Email delivery is not configured yet. Please email me directly.')
      return
    }

    const form = event.currentTarget
    const formData = new FormData(form)
    const senderName = String(formData.get('name') ?? '')
    const senderEmail = String(formData.get('email') ?? '')
    setStatus('sending')
    setMessage('')

    try {
      if (!emailjsInitialized.current) {
        emailjs.init({ publicKey, limitRate: { id: 'portfolio-contact', throttle: 10000 } })
        emailjsInitialized.current = true
      }

      await emailjs.send(serviceId, templateId, {
        to_email: profile.email,
        from_name: senderName,
        from_email: senderEmail,
        reply_to: senderEmail,
        subject: String(formData.get('subject') ?? ''),
        message: String(formData.get('message') ?? ''),
      })

      setStatus('success')
      setMessage('Your message has been sent. Thanks for reaching out.')
      form.reset()
    } catch {
      setStatus('error')
      setMessage('Your message could not be sent right now. Please email me directly.')
    }
  }

  return <form className="contact-form" onSubmit={handleSubmit}>
    <div className="form-top"><span>WRITE A NOTE</span><span>REPLY DIRECTLY BY EMAIL</span></div>
    <label>Name<input name="name" autoComplete="name" placeholder="Your name" required minLength={2} maxLength={100} /></label>
    <label>Email<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} /></label>
    <label>Subject<input name="subject" placeholder="What’s on your mind?" required minLength={3} maxLength={160} /></label>
    <label>Message<textarea name="message" placeholder="A little context goes a long way…" rows={4} required minLength={10} maxLength={5000} /></label>
    <div className="form-submit"><button className="button-primary" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send message'}<Send size={15} /></button><span>Or email <a href={`mailto:${profile.email}`}>{profile.email}</a></span></div>
    <p className={`form-status ${status}`} role="status" aria-live="polite">{message}</p>
  </form>
}

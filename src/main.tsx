import React from 'react'
import { createRoot } from 'react-dom/client'
import { BriefcaseBusiness, Code2, Database, Github, Layers3, Menu, Server, X } from 'lucide-react'
import { SiCss, SiGithub, SiHtml5, SiInstagram, SiJavascript, SiPython, SiSupabase, SiTrello, SiVercel, SiWhatsapp } from '@icons-pack/react-simple-icons'
import { site, skillGroups, profileItems, certificates } from './data/site'
import { FocusReveal } from './components/motion/FocusReveal'
import { LineReveal } from './components/motion/LineReveal'
import { ScrubChars } from './components/motion/ScrubChars'
import { ScrubWords } from './components/motion/ScrubWords'
import './styles.css'

const iconMap = { code: Code2, server: Server, layers: Layers3, database: Database, git: Github } as const
const toolIcons = { Python: SiPython, HTML5: SiHtml5, CSS3: SiCss, JavaScript: SiJavascript, GitHub: SiGithub, Supabase: SiSupabase, Vercel: SiVercel, Trello: SiTrello } as const

function SectionTitle({ index, section, title, id }: { index: string; section: string; title: string; id: string }) {
  return <div className="section-title"><span className="section-index">{index}</span><div><span className="eyebrow">{section}</span><h2 id={id}><LineReveal>{title}</LineReveal></h2></div></div>
}

function ExternalLink({ href, children, className = '', ariaLabel }: { href: string; children: React.ReactNode; className?: string; ariaLabel: string }) {
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer" aria-label={ariaLabel}>{children}</a>
}

function BrandIcon({ icon: Icon, label }: { icon: React.ElementType; label: string }) {
  return <><Icon size={20} aria-hidden="true" /><span className="floating-label">{label}</span></>
}

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false)
  const [selectedCertificate, setSelectedCertificate] = React.useState<(typeof certificates)[number] | null>(null)
  const closeRef = React.useRef<HTMLButtonElement>(null)
  const menuButtonRef = React.useRef<HTMLButtonElement>(null)
  const modalRef = React.useRef<HTMLDivElement>(null)
  const previousFocus = React.useRef<HTMLElement | null>(null)
  const openCertificate = (certificate: (typeof certificates)[number]) => { previousFocus.current = document.activeElement as HTMLElement; setSelectedCertificate(certificate) }
  const closeCertificate = () => setSelectedCertificate(null)

  React.useEffect(() => {
    if (!selectedCertificate) { previousFocus.current?.focus(); previousFocus.current = null; return }
    closeRef.current?.focus()
    const modal = modalRef.current
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { event.preventDefault(); closeCertificate(); return }
      if (event.key !== 'Tab' || !modal) return
      const focusable = Array.from(modal.querySelectorAll<HTMLElement>('button, a[href]'))
      if (!focusable.length) return
      const first = focusable[0]; const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
      if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [selectedCertificate])

  React.useEffect(() => { document.body.style.overflow = selectedCertificate ? 'hidden' : ''; return () => { document.body.style.overflow = '' } }, [selectedCertificate])
  React.useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') { setMenuOpen(false); menuButtonRef.current?.focus() } }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  return <div className="app">
    <a className="skip-link" href="#conteudo">{site.ui.skipContent}</a>
    <header className="site-header"><a href="#top" className="brand" aria-label={site.ui.backToStart}><span>{site.name.slice(0, 2)}</span><small>{site.name}</small></a><nav id="menu-principal" className={menuOpen ? 'nav open' : 'nav'}>{site.navigation.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>)}</nav><button ref={menuButtonRef} className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="menu-principal" aria-label={menuOpen ? site.ui.closeMenu : site.ui.openMenu}>{menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}</button></header>
    <main id="conteudo">
      <section className="hero wrap" id="top" aria-labelledby="hero-title"><div className="hero-copy"><FocusReveal><p className="eyebrow">{site.professionalTitle}</p><h1 id="hero-title">{site.name.split(' ').map((part, i) => <span key={part} className={i === 1 ? 'serif' : ''}>{part}</span>)}</h1><p className="hero-title">{site.education.institution}</p><p className="hero-headline"><ScrubChars text={site.headline} /></p><p className="hero-description"><ScrubWords text={site.heroDescription} /></p><div className="hero-actions"><a className="button primary" href="#sobre">{site.ui.heroTrajectory}</a><a className="button ghost" href="#projetos">{site.ui.heroProjects}</a></div></FocusReveal></div><FocusReveal className="portrait-wrap" delay={.15}><div className="portrait-frame"><img src="/images/kevin-costa-web.jpg" alt={site.ui.photoAlt} width="480" height="640" sizes="(max-width: 900px) 100vw, 40vw" srcSet="/images/kevin-costa-web.jpg 480w" fetchPriority="high" /><span className="portrait-caption">{site.name}</span></div></FocusReveal><div className="hero-orb" aria-hidden="true"><span>{site.name.slice(0, 2)}</span></div></section>
      <section className="section wrap about" id="sobre" aria-labelledby="sobre-title"><SectionTitle index="02" section={site.sections.about} title="Sobre mim" id="sobre-title"/><div className="about-grid"><FocusReveal><p className="large-copy"><ScrubWords text={site.about} /></p></FocusReveal><FocusReveal className="aside-note" delay={.12}><div className="interest-list">{site.interests.map((item, i) => <span key={item}><b>0{i + 1}</b>{item}</span>)}</div></FocusReveal></div></section>
      <section className="section wrap" id="formacao" aria-labelledby="formacao-title"><SectionTitle index="03" section={site.sections.education} title="Formação" id="formacao-title"/><FocusReveal className="education-card"><div><p className="eyebrow">{site.ui.institution}</p><h3>{site.education.institution}</h3><p>{site.education.course}</p><strong>{site.education.completion}</strong></div><BriefcaseBusiness size={34} strokeWidth={1.2} aria-hidden="true"/></FocusReveal></section>
      <section className="section wrap" id="habilidades" aria-labelledby="habilidades-title"><SectionTitle index="04" section={site.sections.skills} title="Habilidades" id="habilidades-title"/><div className="skills-grid">{skillGroups.map((group, i) => { const Icon = iconMap[group.icon as keyof typeof iconMap] ?? Code2; return <FocusReveal key={group.title} className={`skill-card skill-card-${i + 1}`} delay={i * .05}><article><div className="card-top"><Icon size={24} strokeWidth={1.3} aria-hidden="true"/><span>0{i + 1}</span></div><h3>{group.title}</h3><p>{group.copy}</p><div className="chips">{group.items.map((item, j) => <span className={j < 3 && i === 0 ? 'chip featured' : 'chip'} key={item}>{item}</span>)}</div></article></FocusReveal> })}</div></section>
      <section className="section wrap tools" id="ferramentas" aria-labelledby="ferramentas-title"><SectionTitle index="05" section={site.sections.tools} title="Ferramentas" id="ferramentas-title"/><div className="tools-grid">{site.tools.map((name, i) => { const BrandIcon = toolIcons[name]; return <FocusReveal key={name} delay={i * .04}><div className="tool" tabIndex={0}><span className="tool-mark"><BrandIcon size={18} aria-hidden="true"/></span><span>{name}</span></div></FocusReveal> })}</div></section>
      <section className="section wrap certificates" id="certificados" aria-labelledby="certificados-title"><SectionTitle index="06" section={site.sections.certificates} title="Certificados" id="certificados-title"/><div className="certificates-grid">{certificates.map((certificate, i) => <FocusReveal key={certificate.title} delay={i * .06}><article className="certificate-card"><button type="button" className="certificate-trigger" onClick={() => openCertificate(certificate)} aria-label={`${site.ui.certificateExpand} ${certificate.title}`}><img src={certificate.image} alt={certificate.title} loading="lazy" decoding="async" width={certificate.width} height={certificate.height}/><span className="certificate-open">{site.ui.certificateExpand}</span></button><h3>{certificate.title}</h3></article></FocusReveal>)}</div></section>
      <section className="section wrap projects" id="projetos" aria-labelledby="projetos-title"><SectionTitle index="07" section={site.sections.projects} title="Meus Projetos" id="projetos-title"/><div className="projects-layout"><FocusReveal><p className="large-copy"><LineReveal>{site.projectsText}</LineReveal></p><p className="muted">{site.ui.projectsAvailability}</p><ExternalLink href={site.links.github} className="text-link" ariaLabel={`${site.ui.github}, ${site.ui.externalLinkSuffix}`}>{site.ui.exploreGithub}</ExternalLink></FocusReveal></div></section>
      <section className="section wrap" id="perfil" aria-labelledby="perfil-title"><SectionTitle index="08" section={site.sections.profile} title="Perfil profissional" id="perfil-title"/><div className="profile-list">{profileItems.map((item, i) => <details className="profile-item" key={item}><summary><span>0{i + 1}</span><h3>{item}</h3></summary><p>{site.profileDescriptions[item]}</p></details>)}</div></section>
      <section className="section contact wrap" id="contato" aria-labelledby="contato-title"><div className="contact-panel"><div><span className="section-index">09</span><p className="eyebrow">{site.sections.contact}</p><h2 id="contato-title"><ScrubChars text={site.contactTitle} /></h2><p><ScrubWords text={site.contactText} /></p></div><ExternalLink href={site.links.whatsappUrl} className="button primary" ariaLabel={`${site.ui.whatsapp}, ${site.ui.externalLinkSuffix}`}>{site.ui.talkWhatsApp}</ExternalLink></div><div className="skytech-panel"><div><span className="eyebrow">{site.ui.skytech}</span><p>{site.ui.skytech}</p></div><ExternalLink href={site.links.skytech} ariaLabel={`${site.ui.skytech}, ${site.ui.externalLinkSuffix}`}><img src="/images/skytech-logo.png" alt={site.ui.skytech} width="720" height="360" loading="lazy"/></ExternalLink></div><div className="contact-links"><ExternalLink href={site.links.whatsappUrl} ariaLabel={`${site.ui.whatsapp}, ${site.ui.externalLinkSuffix}`}>{site.ui.whatsapp}</ExternalLink><ExternalLink href={site.links.instagram} ariaLabel={`${site.ui.instagram}, ${site.ui.externalLinkSuffix}`}>{site.ui.instagram}</ExternalLink><ExternalLink href={site.links.github} ariaLabel={`${site.ui.github}, ${site.ui.externalLinkSuffix}`}>{site.ui.github}</ExternalLink><ExternalLink href={site.links.skytech} ariaLabel={`${site.ui.skytech}, ${site.ui.externalLinkSuffix}`}>{site.ui.skytech}</ExternalLink></div></section>
    </main>
    <footer className="footer wrap"><div><a href="#top" className="brand" aria-label={site.ui.backToStart}><span>{site.name.slice(0, 2)}</span><small>{site.name}</small></a><p>{site.professionalTitle}</p></div><nav className="footer-nav" aria-label={site.ui.footerNav}>{site.navigation.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav><div className="footer-right"><span>© {new Date().getFullYear()} {site.name}</span><a href="#top">{site.ui.backToStart}</a></div></footer>
    {selectedCertificate && <div className="certificate-modal" ref={modalRef} role="dialog" aria-modal="true" aria-labelledby="certificate-modal-title" onClick={closeCertificate}><div className="certificate-modal-content" onClick={event => event.stopPropagation()}><h2 id="certificate-modal-title" className="sr-only">{selectedCertificate.title}</h2><button ref={closeRef} type="button" className="certificate-close" onClick={closeCertificate} aria-label={site.ui.closePreview}><X size={22} aria-hidden="true"/></button><img src={selectedCertificate.image} alt={selectedCertificate.title} width={selectedCertificate.width} height={selectedCertificate.height}/><a className="certificate-pdf-link" href={selectedCertificate.pdf} target="_blank" rel="noopener noreferrer" aria-label={`${site.ui.openOriginalPdf}, ${site.ui.externalLinkSuffix}`}>{site.ui.openOriginalPdf}</a></div></div>}
    <nav className="floating" aria-label={site.ui.footerNav}><ExternalLink href={site.links.whatsappUrl} ariaLabel={`${site.ui.whatsapp}, ${site.ui.externalLinkSuffix}`}><BrandIcon icon={SiWhatsapp} label={site.ui.whatsapp}/></ExternalLink><ExternalLink href={site.links.github} ariaLabel={`${site.ui.github}, ${site.ui.externalLinkSuffix}`}><BrandIcon icon={SiGithub} label={site.ui.github}/></ExternalLink><ExternalLink href={site.links.instagram} ariaLabel={`${site.ui.instagram}, ${site.ui.externalLinkSuffix}`}><BrandIcon icon={SiInstagram} label={site.ui.instagram}/></ExternalLink><ExternalLink href={site.links.skytech} ariaLabel={`${site.ui.skytech}, ${site.ui.externalLinkSuffix}`}><img className="skytech-logo" src="/images/skytech-favicon.png" alt={site.ui.skytech} width="34" height="34"/><span className="floating-label">{site.ui.skytech}</span></ExternalLink></nav>
  </div>
}

createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>)

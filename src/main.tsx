import React from 'react'
import { createRoot } from 'react-dom/client'
import { motion, useScroll, useTransform } from 'framer-motion'
import { BriefcaseBusiness, Code2, Database, Github, Layers3, Menu, Server, X } from 'lucide-react'
import { SiCss, SiGithub, SiHtml5, SiInstagram, SiJavascript, SiPython, SiSupabase, SiTrello, SiVercel, SiWhatsapp } from '@icons-pack/react-simple-icons'
import { site, skillGroups, profileItems, certificates, projects } from './data/site'
import { ScrollReveal, ScrollText } from './components/ScrollReveal'
import './styles.css'

const Icon = ({ name }: { name: string }) => ({ code: Code2, server: Server, layers: Layers3, database: Database, git: Github }[name] ?? Code2)

function WordReveal({ text }: { text: string }) {
  return <span className="word-reveal">{text.split(/(\n\n)/).map((part, paragraphIndex) =>
    part === '\n\n' ? part : part.split(' ').map((word, wordIndex) =>
      <ScrollReveal as="span" key={`${paragraphIndex}-${wordIndex}`}>{word}{' '}</ScrollReveal>
    )
  )}</span>
}

function SectionTitle({ index, eyebrow, title }: { index: string; eyebrow: string; title: string }) { return <div className="section-title"><ScrollReveal as="span" className="section-index">{index}</ScrollReveal><div><ScrollReveal as="span" className="eyebrow">{eyebrow}</ScrollReveal><ScrollReveal as="h2">{title}</ScrollReveal></div></div> }

function ExternalLink({ href, children, className = '', ariaLabel, reveal = false }: { href: string; children: React.ReactNode; className?: string; ariaLabel?: string; reveal?: boolean }) { return <a className={className} href={href} target="_blank" rel="noopener noreferrer" aria-label={ariaLabel} data-reveal-scope={reveal ? '' : undefined}>{reveal && typeof children === 'string' ? <ScrollReveal as="span">{children}</ScrollReveal> : children}</a> }

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false)
  const [footerMenuOpen, setFooterMenuOpen] = React.useState(false)
  const menuToggleRef = React.useRef<HTMLButtonElement>(null)
  const footerMenuToggleRef = React.useRef<HTMLButtonElement>(null)
  const footerNavigationRef = React.useRef<HTMLElement>(null)
  const [selectedCertificate, setSelectedCertificate] = React.useState<(typeof certificates)[number] | null>(null)
  const certificateCloseRef = React.useRef<HTMLButtonElement>(null)
  const certificateModalRef = React.useRef<HTMLDivElement>(null)
  const previousFocusRef = React.useRef<HTMLElement | null>(null)
  const { scrollYProgress } = useScroll()
  const orbY = useTransform(scrollYProgress, [0, 1], [0, -130])
  const nav = [['Sobre mim','sobre'],['Formação','formacao'],['Habilidades','habilidades'],['Certificados','certificados'],['Projetos','projetos'],['Contato','contato']]
  const footerNav = [['Sobre mim','sobre'],['Formação','formacao'],['Habilidades','habilidades'],['Ferramentas','ferramentas'],['Certificados','certificados'],['Projetos','projetos'],['Contato','contato']]
  const closeMenu = () => { setMenuOpen(false); requestAnimationFrame(() => menuToggleRef.current?.focus({ preventScroll: true })) }
  const closeFooterMenu = () => { setFooterMenuOpen(false); requestAnimationFrame(() => footerMenuToggleRef.current?.focus({ preventScroll: true })) }
  const openCertificate = (certificate: (typeof certificates)[number]) => { previousFocusRef.current = document.activeElement as HTMLElement; setSelectedCertificate(certificate) }
  const closeCertificate = () => { setSelectedCertificate(null) }
  React.useEffect(() => {
    if (!selectedCertificate) { previousFocusRef.current?.focus(); previousFocusRef.current = null; return }
    certificateCloseRef.current?.focus()
    const modal = certificateModalRef.current
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { event.preventDefault(); closeCertificate(); return }
      if (event.key !== 'Tab' || !modal) return
      const focusable = Array.from(modal.querySelectorAll<HTMLElement>('button, a[href]'))
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [selectedCertificate])
  React.useEffect(() => { document.body.style.overflow = selectedCertificate ? 'hidden' : ''; return () => { document.body.style.overflow = '' } }, [selectedCertificate])
  React.useEffect(() => {
    if (footerMenuOpen) requestAnimationFrame(() => footerNavigationRef.current?.querySelector<HTMLElement>('a')?.focus({ preventScroll: true }))
    const onKeyDown = (event: KeyboardEvent) => { if (footerMenuOpen && event.key === 'Escape') { event.preventDefault(); closeFooterMenu() } }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [footerMenuOpen])
  return <div className="app">
    <motion.div className="scroll-progress" style={{ scaleX: scrollYProgress }} />
    <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <header className="site-header"><a href="#top" className="brand" aria-label="KC PORTFÓLIO / 2026 — Voltar ao início"><span>KC</span>{' '}<small>PORTFÓLIO / 2026</small></a><button ref={menuToggleRef} className="menu-toggle" style={{ order: 2 }} onClick={() => menuOpen ? closeMenu() : setMenuOpen(true)} aria-expanded={menuOpen} aria-controls="menu-principal" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}>{menuOpen ? <X /> : <Menu />}</button><nav id="menu-principal" className={menuOpen ? 'nav open' : 'nav'} style={{ order: 1 }} onKeyDown={(event) => { if (menuOpen && event.key === 'Escape') { event.preventDefault(); closeMenu() } }}>{nav.map(([label,id]) => <a key={id} href={`#${id}`} onClick={() => { if (menuOpen) closeMenu() }}>{label}</a>)}</nav></header>
    <main id="conteudo">
      <section className="hero wrap" id="top"><div className="hero-copy"><div><p className="eyebrow">DESENVOLVEDOR EM FORMAÇÃO <span>—</span> IFPA</p><h1>{site.name.split(' ').map((part, i) => <span key={part} className={i === 1 ? 'serif' : ''}>{part}</span>)}</h1><p className="hero-title">{site.professionalTitle}</p><p className="hero-headline"><WordReveal text={site.headline} /></p><p className="hero-description">{site.heroDescription}</p><div className="hero-actions"><a className="button primary" href="#sobre">Conhecer minha trajetória</a><a className="button ghost" href="#projetos">Visualizar meus projetos</a></div></div></div><div className="portrait-wrap"><div className="portrait-frame"><picture><source type="image/avif" srcSet="/images/kevin-costa-640.avif 640w, /images/kevin-costa-960.avif 960w" sizes="(max-width: 900px) min(100vw - 40px, 600px), 45vw"/><source type="image/webp" srcSet="/images/kevin-costa-640.webp 640w, /images/kevin-costa-960.webp 960w" sizes="(max-width: 900px) min(100vw - 40px, 600px), 45vw"/><img src="/images/original/kevin-costa-original.png" alt="Fotografia de Kevin Costa" width="960" height="1280" /></picture></div></div><motion.div className="hero-orb" style={{ y: orbY }} aria-hidden="true"><span>KC</span></motion.div></section>
      <section className="section wrap about" id="sobre"><SectionTitle index="02" eyebrow="CONTEXTO" title="Sobre mim"/><div className="about-grid"><div><p className="large-copy"><WordReveal text={site.about} /></p></div><div className="aside-note"><div className="interest-list">{['Programação','Desenvolvimento web','Manutenção de computadores','Infraestrutura de redes','Organização de projetos de software'].map((x,i)=><ScrollReveal as="span" key={x}><b>0{i+1}</b>{x}</ScrollReveal>)}</div></div></div></section>
      <section className="section wrap" id="formacao"><SectionTitle index="03" eyebrow="TRAJETÓRIA" title="Formação"/><ScrollReveal surface className="education-card"><ScrollReveal className="education-marker">2026</ScrollReveal><div><ScrollReveal as="p" className="eyebrow">INSTITUIÇÃO</ScrollReveal><ScrollReveal as="h3">{site.education.institution}</ScrollReveal><ScrollReveal as="p">{site.education.course}</ScrollReveal><ScrollReveal as="strong">{site.education.completion}</ScrollReveal></div><BriefcaseBusiness size={34} strokeWidth={1.2} aria-hidden="true"/></ScrollReveal></section>
      <section className="section wrap" id="habilidades"><SectionTitle index="04" eyebrow="CAPACIDADE TÉCNICA" title="Habilidades"/><div className="skills-grid">{skillGroups.map((group, i)=>{const G=Icon({name:group.icon});return <ScrollReveal surface key={group.title}><article className="skill-card"><ScrollReveal className="card-top"><G size={24} strokeWidth={1.3}/><span className="card-topic">{group.title}</span></ScrollReveal><ScrollReveal as="h3">{group.title}</ScrollReveal><ScrollReveal as="p">{group.copy}</ScrollReveal><ScrollReveal className="chips">{group.items.map((item,j)=><span className={j<3 && i===0 ? 'chip featured' : 'chip'} key={item}>{item}</span>)}</ScrollReveal></article></ScrollReveal>})}</div></section>
      <section className="section wrap tools" id="ferramentas"><SectionTitle index="05" eyebrow="ECOSSISTEMA" title="Ferramentas"/><div className="tools-grid">{[["Python",SiPython],["HTML5",SiHtml5],["CSS3",SiCss],["JavaScript",SiJavascript],["GitHub",SiGithub],["Supabase",SiSupabase],["Vercel",SiVercel],["Trello",SiTrello]].map(([name,BrandIcon])=><ScrollReveal surface key={name as string}><ScrollReveal className="tool"><span className="tool-mark"><BrandIcon size={18} aria-hidden="true"/></span><span>{name as string}</span></ScrollReveal></ScrollReveal>)}</div></section>
      <section className="section wrap certificates" id="certificados"><SectionTitle index="06" eyebrow="DOCUMENTOS" title="Certificados"/><div className="certificates-grid">{certificates.map((certificate)=><ScrollReveal surface key={certificate.title}><article className="certificate-card"><button type="button" className="certificate-trigger" onClick={() => openCertificate(certificate)} aria-label={`Ampliar ${certificate.title}`}><img src={certificate.image} alt={certificate.title} loading="lazy" decoding="async" width="1100" height="760"/><span className="certificate-open">Ampliar</span></button><ScrollReveal as="h3">{certificate.title}</ScrollReveal></article></ScrollReveal>)}</div></section>
      <section className="section wrap projects" id="projetos"><SectionTitle index="07" eyebrow="PROJETOS" title="Meus Projetos"/><div className="projects-layout"><div><p className="large-copy"><ScrollText text={site.projectsText} /></p><ScrollReveal as="p" className="muted">Experiências práticas e projetos pessoais desenvolvidos durante minha trajetória de aprendizado.</ScrollReveal><div className="projects-grid">{projects.map((project)=><ScrollReveal surface key={project.title}><article className="project-card"><ScrollReveal as="span" className="card-topic">PROJETO</ScrollReveal><ScrollReveal as="h3">{project.title}</ScrollReveal><ScrollReveal as="p">{project.description}</ScrollReveal><ExternalLink reveal href={project.href} className="button ghost" ariaLabel={`Ver projeto ${project.title}, abre em nova aba`}>Ver projeto</ExternalLink></article></ScrollReveal>)}</div><ExternalLink reveal href={site.links.github} className="text-link">Explorar todos os projetos no GitHub</ExternalLink></div></div></section>
      <section className="section wrap" id="perfil"><SectionTitle index="08" eyebrow="MODO DE TRABALHO" title="Perfil profissional"/><div className="profile-grid">{profileItems.map((item)=><ScrollReveal surface key={item.title}><div className="profile-item"><ScrollReveal as="span" className="card-topic">PRINCÍPIO</ScrollReveal><ScrollReveal as="h3">{item.title}</ScrollReveal><ScrollReveal as="p">{item.copy}</ScrollReveal></div></ScrollReveal>)}</div></section>
      <section className="section contact wrap" id="contato"><ScrollReveal surface className="contact-panel"><div><ScrollReveal as="span" className="section-index">09</ScrollReveal><ScrollReveal as="p" className="eyebrow">ABERTURA</ScrollReveal><h2><ScrollText text={site.contactTitle} /></h2><p><ScrollText text={site.contactText} /></p></div><ExternalLink reveal href={site.links.whatsappUrl} className="button primary" ariaLabel="Conversar no WhatsApp com Kevin Costa, abre em nova aba">Conversar no WhatsApp</ExternalLink></ScrollReveal><ScrollReveal surface className="skytech-panel"><div><ScrollReveal as="span" className="eyebrow">LINK EXTERNO</ScrollReveal><ScrollReveal as="p">Skytech</ScrollReveal></div><ExternalLink reveal href={site.links.skytech} ariaLabel="Abrir site externo da Skytech, abre em nova aba"><img src="/images/skytech-logo.png" alt="Logotipo da Skytech" width="720" height="360" loading="lazy"/></ExternalLink></ScrollReveal><div className="contact-links"><ExternalLink reveal href={site.links.whatsappUrl}>WhatsApp</ExternalLink><ExternalLink reveal href={site.links.instagram}>Instagram</ExternalLink><ExternalLink reveal href={site.links.github}>GitHub</ExternalLink><ExternalLink reveal href={site.links.skytech}>Skytech</ExternalLink></div></section>
    </main>
    <footer className="footer wrap"><div><a href="#top" className="brand"><span>KC</span><small>KEVIN COSTA</small></a><p>{site.professionalTitle}</p></div><button ref={footerMenuToggleRef} className="footer-menu-toggle" type="button" aria-expanded={footerMenuOpen} aria-controls="footer-navigation" aria-label={footerMenuOpen ? 'Fechar navegação do rodapé' : 'Abrir navegação do rodapé'} onClick={() => footerMenuOpen ? closeFooterMenu() : setFooterMenuOpen(true)}><Menu size={20} aria-hidden="true"/><span>Navegação</span></button><nav ref={footerNavigationRef} id="footer-navigation" className={footerMenuOpen ? 'footer-nav open' : 'footer-nav'} aria-label="Navegação do rodapé" hidden={!footerMenuOpen}>{footerNav.map(([label,id])=><a key={id} href={`#${id}`} onClick={closeFooterMenu}>{label}</a>)}</nav><div className="footer-right"><span>© {new Date().getFullYear()} Kevin Costa</span><a href="#top">Voltar ao topo</a></div></footer>
    {selectedCertificate && <div className="certificate-modal" ref={certificateModalRef} role="dialog" aria-modal="true" aria-labelledby="certificate-modal-title" onClick={closeCertificate}><div className="certificate-modal-content" onClick={(event) => event.stopPropagation()}><h2 id="certificate-modal-title" className="sr-only">{selectedCertificate.title}</h2><button ref={certificateCloseRef} type="button" className="certificate-close" onClick={closeCertificate} aria-label="Fechar visualização"><X size={22}/></button><img src={selectedCertificate.image} alt={selectedCertificate.title} /></div></div>}
    <nav className="floating" aria-label="Links rápidos"><ExternalLink href={site.links.whatsappUrl} ariaLabel="Abrir conversa no WhatsApp com Kevin Costa, abre em nova aba"><IconBrand icon={SiWhatsapp} label="WhatsApp"/></ExternalLink><ExternalLink href={site.links.github} ariaLabel="Abrir GitHub de Kevin Costa, abre em nova aba"><IconBrand icon={SiGithub} label="GitHub"/></ExternalLink><ExternalLink href={site.links.instagram} ariaLabel="Abrir Instagram de Kevin Costa, abre em nova aba"><IconBrand icon={SiInstagram} label="Instagram"/></ExternalLink><ExternalLink href={site.links.skytech} ariaLabel="Abrir Skytech, abre em nova aba"><picture><source type="image/avif" srcSet="/images/skytech-favicon-64.avif 1x, /images/skytech-favicon-128.avif 2x"/><source type="image/webp" srcSet="/images/skytech-favicon-64.webp 1x, /images/skytech-favicon-128.webp 2x"/><img className="skytech-logo" src="/images/skytech-favicon.png" alt="Skytech" width="34" height="34"/></picture><span className="floating-label">Skytech</span></ExternalLink></nav>
  </div>
}

function IconBrand({ icon: BrandIcon, label }: { icon: React.ElementType; label: string }) { return <><BrandIcon size={17} aria-hidden={true}/><span className="floating-label">{label}</span></> }
createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>)

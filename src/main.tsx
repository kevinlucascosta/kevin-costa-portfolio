import React from 'react'
import { createRoot } from 'react-dom/client'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { BriefcaseBusiness, Code2, Database, Github, Layers3, Menu, Server, X } from 'lucide-react'
import { SiCss, SiGithub, SiHtml5, SiInstagram, SiJavascript, SiPython, SiSupabase, SiTrello, SiVercel, SiWhatsapp } from '@icons-pack/react-simple-icons'
import { site, skillGroups, profileItems, certificates } from './data/site'
import './styles.css'

const Icon = ({ name }: { name: string }) => ({ code: Code2, server: Server, layers: Layers3, database: Database, git: Github }[name] ?? Code2)

function Reveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion()
  return <motion.div className={className} initial={{ opacity: reduce ? 1 : 0, y: reduce ? 0 : 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: reduce ? .2 : .7, delay: reduce ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>
}

function WordReveal({ text }: { text: string }) {
  const reduce = useReducedMotion()
  return <span className="word-reveal" aria-label={text}>{text.split(' ').map((word, i) => <motion.span key={`${word}-${i}`} aria-hidden="true" initial={{ opacity: reduce ? 1 : 0, y: reduce ? 0 : 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: reduce ? .1 : .55, delay: reduce ? 0 : i * .025 }}>{word}{' '}</motion.span>)}</span>
}

function SectionTitle({ index, eyebrow, title }: { index: string; eyebrow: string; title: string }) { return <div className="section-title"><span className="section-index">{index}</span><div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div></div> }

function ExternalLink({ href, children, className = '', ariaLabel }: { href: string; children: React.ReactNode; className?: string; ariaLabel?: string }) { return <a className={className} href={href} target="_blank" rel="noopener noreferrer" aria-label={ariaLabel}>{children}</a> }

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false)
  const [selectedCertificate, setSelectedCertificate] = React.useState<(typeof certificates)[number] | null>(null)
  const certificateCloseRef = React.useRef<HTMLButtonElement>(null)
  const certificateModalRef = React.useRef<HTMLDivElement>(null)
  const previousFocusRef = React.useRef<HTMLElement | null>(null)
  const { scrollYProgress } = useScroll()
  const orbY = useTransform(scrollYProgress, [0, 1], [0, -130])
  const nav = [['Sobre mim','sobre'],['Formação','formacao'],['Habilidades','habilidades'],['Certificados','certificados'],['Projetos','projetos'],['Contato','contato']]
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
  return <div className="app">
    <motion.div className="scroll-progress" style={{ scaleX: scrollYProgress }} />
    <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <header className="site-header"><a href="#top" className="brand" aria-label="Voltar ao início"><span>KC</span><small>PORTFÓLIO / 2026</small></a><nav id="menu-principal" className={menuOpen ? 'nav open' : 'nav'}>{nav.map(([label,id]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>)}</nav><button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="menu-principal" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}>{menuOpen ? <X /> : <Menu />}</button></header>
    <main id="conteudo">
      <section className="hero wrap" id="top"><div className="hero-copy"><Reveal><p className="eyebrow">DESENVOLVEDOR EM FORMAÇÃO <span>—</span> IFPA</p><h1>{site.name.split(' ').map((part, i) => <span key={part} className={i === 1 ? 'serif' : ''}>{part}</span>)}</h1><p className="hero-title">{site.professionalTitle}</p><p className="hero-headline"><WordReveal text={site.headline} /></p><p className="hero-description">{site.heroDescription}</p><div className="hero-actions"><a className="button primary" href="#sobre">Conhecer minha trajetória</a><a className="button ghost" href="#projetos">Visualizar meus projetos</a></div></Reveal></div><Reveal className="portrait-wrap" delay={.15}><div className="portrait-frame"><img src="/images/original/kevin-costa-original.png" alt="Fotografia de Kevin Costa" width="960" height="1280" fetchPriority="high" /></div></Reveal><motion.div className="hero-orb" style={{ y: orbY }} aria-hidden="true"><span>KC</span></motion.div></section>
      <section className="section wrap about" id="sobre"><SectionTitle index="02" eyebrow="CONTEXTO" title="Sobre mim"/><div className="about-grid"><Reveal><p className="large-copy"><WordReveal text={site.about} /></p></Reveal><Reveal className="aside-note" delay={.12}><div className="interest-list">{['Programação','Desenvolvimento web','Manutenção de computadores','Infraestrutura de redes','Organização de projetos de software'].map((x,i)=><span key={x}><b>0{i+1}</b>{x}</span>)}</div></Reveal></div></section>
      <section className="section wrap" id="formacao"><SectionTitle index="03" eyebrow="TRAJETÓRIA" title="Formação"/><Reveal className="education-card"><div className="education-marker">2026</div><div><p className="eyebrow">INSTITUIÇÃO</p><h3>{site.education.institution}</h3><p>{site.education.course}</p><strong>{site.education.completion}</strong></div><BriefcaseBusiness size={34} strokeWidth={1.2} aria-hidden="true"/></Reveal></section>
      <section className="section wrap" id="habilidades"><SectionTitle index="04" eyebrow="CAPACIDADE TÉCNICA" title="Habilidades"/><div className="skills-grid">{skillGroups.map((group, i)=>{const G=Icon({name:group.icon});return <Reveal key={group.title} delay={i*.05}><article className="skill-card"><div className="card-top"><G size={24} strokeWidth={1.3}/><span>0{i+1}</span></div><h3>{group.title}</h3><p>{group.copy}</p><div className="chips">{group.items.map((item,j)=><span className={j<3 && i===0 ? 'chip featured' : 'chip'} key={item}>{item}</span>)}</div></article></Reveal>})}</div></section>
      <section className="section wrap tools"><SectionTitle index="05" eyebrow="ECOSSISTEMA" title="Ferramentas"/><div className="tools-grid">{[["Python",SiPython],["HTML5",SiHtml5],["CSS3",SiCss],["JavaScript",SiJavascript],["GitHub",SiGithub],["Supabase",SiSupabase],["Vercel",SiVercel],["Trello",SiTrello]].map(([name,BrandIcon],i)=><Reveal key={name as string} delay={i*.04}><div className="tool"><span className="tool-mark"><BrandIcon size={18} aria-hidden="true"/></span><span>{name as string}</span></div></Reveal>)}</div></section>
      <section className="section wrap certificates" id="certificados"><SectionTitle index="06" eyebrow="DOCUMENTOS" title="Certificados"/><div className="certificates-grid">{certificates.map((certificate,i)=><Reveal key={certificate.title} delay={i*.06}><article className="certificate-card"><button type="button" className="certificate-trigger" onClick={() => openCertificate(certificate)} aria-label={`Ampliar ${certificate.title}`}><img src={certificate.image} alt={certificate.title} loading="lazy" decoding="async" width="1100" height="760"/><span className="certificate-open">Ampliar</span></button><h3>{certificate.title}</h3></article></Reveal>)}</div></section>
      <section className="section wrap projects" id="projetos"><SectionTitle index="07" eyebrow="PROJETOS" title="Meus Projetos"/><div className="projects-layout"><Reveal><p className="large-copy">{site.projectsText}</p><p className="muted">Todos os meus projetos pessoais estão disponíveis no meu GitHub.</p><ExternalLink href={site.links.github} className="text-link">Explorar todos os projetos no GitHub</ExternalLink></Reveal></div></section>
      <section className="section wrap" id="perfil"><SectionTitle index="08" eyebrow="MODO DE TRABALHO" title="Perfil profissional"/><div className="profile-grid">{profileItems.map((item,i)=><Reveal key={item} delay={i*.03}><div className="profile-item"><span>0{i+1}</span><h3>{item}</h3><p>{item}: busco manter esse princípio nas atividades que assumo.</p></div></Reveal>)}</div></section>
      <section className="section contact wrap" id="contato"><div className="contact-panel"><div><span className="section-index">09</span><p className="eyebrow">ABERTURA</p><h2>{site.contactTitle}</h2><p>{site.contactText}</p></div><ExternalLink href={site.links.whatsappUrl} className="button primary" ariaLabel="Conversar no WhatsApp com Kevin Costa, abre em nova aba">Conversar no WhatsApp</ExternalLink></div><div className="skytech-panel"><div><span className="eyebrow">LINK EXTERNO</span><p>Skytech</p></div><ExternalLink href={site.links.skytech} ariaLabel="Abrir site externo da Skytech, abre em nova aba"><img src="/images/skytech-logo.png" alt="Logotipo da Skytech" width="720" height="360" loading="lazy"/></ExternalLink></div><div className="contact-links"><ExternalLink href={site.links.whatsappUrl}>WhatsApp</ExternalLink><ExternalLink href={site.links.instagram}>Instagram</ExternalLink><ExternalLink href={site.links.github}>GitHub</ExternalLink><ExternalLink href={site.links.skytech}>Skytech</ExternalLink></div></section>
    </main>
    <footer className="footer wrap"><div><a href="#top" className="brand"><span>KC</span><small>KEVIN COSTA</small></a><p>{site.professionalTitle}</p></div><nav className="footer-nav" aria-label="Navegação do rodapé">{nav.map(([label,id])=><a key={id} href={`#${id}`}>{label}</a>)}</nav><div className="footer-right"><span>© {new Date().getFullYear()} Kevin Costa</span><a href="#top">Voltar ao topo</a></div></footer>
    {selectedCertificate && <div className="certificate-modal" ref={certificateModalRef} role="dialog" aria-modal="true" aria-labelledby="certificate-modal-title" onClick={closeCertificate}><div className="certificate-modal-content" onClick={(event) => event.stopPropagation()}><h2 id="certificate-modal-title" className="sr-only">{selectedCertificate.title}</h2><button ref={certificateCloseRef} type="button" className="certificate-close" onClick={closeCertificate} aria-label="Fechar visualização"><X size={22}/></button><img src={selectedCertificate.image} alt={selectedCertificate.title} /><a className="certificate-pdf-link" href={selectedCertificate.pdf} target="_blank" rel="noopener noreferrer">Abrir PDF original</a></div></div>}
    <nav className="floating" aria-label="Links rápidos"><ExternalLink href={site.links.whatsappUrl} ariaLabel="Abrir conversa no WhatsApp com Kevin Costa, abre em nova aba"><IconBrand icon={SiWhatsapp} label="WhatsApp"/></ExternalLink><ExternalLink href={site.links.github} ariaLabel="Abrir GitHub de Kevin Costa, abre em nova aba"><IconBrand icon={SiGithub} label="GitHub"/></ExternalLink><ExternalLink href={site.links.instagram} ariaLabel="Abrir Instagram de Kevin Costa, abre em nova aba"><IconBrand icon={SiInstagram} label="Instagram"/></ExternalLink><ExternalLink href={site.links.skytech} ariaLabel="Abrir Skytech, abre em nova aba"><img className="skytech-logo" src="/images/skytech-favicon.png" alt="Skytech" width="34" height="34"/><span className="floating-label">Skytech</span></ExternalLink></nav>
  </div>
}

function IconBrand({ icon: BrandIcon, label }: { icon: React.ElementType; label: string }) { return <><BrandIcon size={17} aria-hidden={true}/><span className="floating-label">{label}</span></> }
createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>)

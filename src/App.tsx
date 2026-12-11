import { useState } from 'react'
import {
  ArrowRight, ArrowUpRight, Check, Code2, Database, GraduationCap,
  Globe2, Layers3, ShoppingBag, MonitorSmartphone, Lightbulb,
  Menu, X, Mail, MessageCircle, MapPin, Sparkles, ShieldCheck
} from 'lucide-react'

const whatsapp = 'https://wa.me/233503402870'
const email = 'mailto:m.k.moderncodes@gmail.com'

const services = [
  { icon: Code2, title: 'Custom Software Development', text: 'Purpose-built software designed around the way your organisation works.' },
  { icon: GraduationCap, title: 'School Management Systems', text: 'Practical tools for school administration, collections and financial records.' },
  { icon: Globe2, title: 'Website Design & Development', text: 'Responsive, professional websites that communicate your value clearly.' },
  { icon: MonitorSmartphone, title: 'Web Application Development', text: 'Modern browser-based applications that make everyday work easier.' },
  { icon: Layers3, title: 'Business Management Systems', text: 'Digital systems that help organise operations, records and workflows.' },
  { icon: ShoppingBag, title: 'E-commerce & Marketplace Development', text: 'Online platforms that help businesses present and sell products or services.' },
  { icon: Database, title: 'Database Design & Management', text: 'Structured, dependable data foundations for your applications.' },
  { icon: Lightbulb, title: 'IT Consultancy', text: 'Clear technical guidance to help you choose and use the right solutions.' },
]

const projects = [
  { number: '01', name: 'eMargric', type: 'Agricultural marketplace', desc: 'A digital marketplace connecting farmers, buyers and transporters across Ghana.', tag: 'Agriculture · Marketplace', url: 'https://emargric.vercel.app/', initials: 'eM', tone: 'green' },
  { number: '02', name: 'Meaningful', type: 'Social networking platform', desc: 'A platform designed to encourage thoughtful conversations, understanding and common ground.', tag: 'Community · Social', url: 'https://meaningful-network.vercel.app/', initials: 'M', tone: 'blue' },
  { number: '03', name: 'MandyMac', type: 'Marketplace platform', desc: 'A marketplace experience with seller-focused tools and room for customer loyalty features.', tag: 'Commerce · Marketplace', url: 'https://mandymac.vercel.app/', initials: 'MM', tone: 'gold' },
  { number: '04', name: 'School Management Systems', type: 'Education technology', desc: 'Digital solutions for school administration, collections and financial management.', tag: 'Education · Management', url: 'https://school-website-self-seven.vercel.app/', initials: 'SMS', tone: 'violet' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', service: 'Custom Software Development', message: '' })
  const [sent, setSent] = useState(false)

  const closeMenu = () => setMenuOpen(false)
  const submitForm = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const body = `Hello Macee Tech Solutions,%0D%0A%0D%0AMy name is ${encodeURIComponent(form.name)}.%0D%0AMy email: ${encodeURIComponent(form.email)}%0D%0AService: ${encodeURIComponent(form.service)}%0D%0A%0D%0A${encodeURIComponent(form.message)}`
    window.location.href = `mailto:m.k.moderncodes@gmail.com?subject=${encodeURIComponent('Website enquiry - Macee Tech Solutions')}&body=${body}`
    setSent(true)
  }

  return (
    <>
      <div className="announcement"><span className="announcement-dot" /> Ghana-wide digital solutions <span className="announcement-separator">·</span> Let’s build something useful</div>
      <header className="header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Macee Tech Solutions home">
          <span className="brand-mark">M<span>.</span></span>
          <span className="brand-copy"><strong>Macee</strong><small>TECH SOLUTIONS</small></span>
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#work" onClick={closeMenu}>Our work</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
          <a className="nav-cta" href={whatsapp} target="_blank" rel="noreferrer" onClick={closeMenu}>Let’s talk <ArrowUpRight size={16} /></a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-grid" />
          <div className="hero-content">
            <div className="eyebrow"><span /> TECHNOLOGY WITH PURPOSE</div>
            <h1>We Build Technology That Moves <em>Businesses Forward.</em></h1>
            <p className="hero-lead">From custom software and business management systems to modern websites and digital platforms, we turn ideas into practical technology.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#contact">Start a project <ArrowRight size={18} /></a>
              <a className="button button-ghost" href="#work">Explore our work <ArrowUpRight size={17} /></a>
            </div>
            <div className="hero-proof">
              <div className="proof-icon"><ShieldCheck size={19} /></div>
              <div><strong>Built around your needs</strong><span>Thoughtful solutions. Practical outcomes.</span></div>
            </div>
          </div>
          <div className="hero-visual" aria-label="Abstract technology illustration">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
            <div className="visual-glow" />
            <div className="visual-card card-top"><span className="mini-dot" /> DIGITAL SOLUTIONS <ArrowUpRight size={15} /></div>
            <div className="core-mark"><span>M</span><i /></div>
            <div className="floating-chip chip-one"><Code2 size={18} /><span>Software</span></div>
            <div className="floating-chip chip-two"><Database size={18} /><span>Systems</span></div>
            <div className="floating-chip chip-three"><Sparkles size={18} /><span>Ideas</span></div>
            <div className="visual-card card-bottom"><span className="pulse" /> BUILD. AUDIT. INNOVATE.</div>
          </div>
          <div className="hero-bottom"><span>01 / 04</span><span className="hero-bottom-line" /><span>SCROLL TO EXPLORE ↓</span></div>
        </section>

        <section className="trust-strip">
          <span>TECHNOLOGY FOR REAL-WORLD PROGRESS</span>
          <div><b>Software</b><i /> <b>Web</b><i /> <b>Business systems</b><i /> <b>Digital platforms</b></div>
        </section>

        <section className="section services-section" id="services">
          <div className="section-heading">
            <div><div className="eyebrow dark"><span /> WHAT WE DO</div><h2>Technology that <em>works for you.</em></h2></div>
            <p>We create digital tools that solve real problems, support better decisions and help organisations move with confidence.</p>
          </div>
          <div className="services-grid">
            {services.map((service, i) => {
              const Icon = service.icon
              return <article className="service-card" key={service.title}>
                <div className="service-top"><span className="service-icon"><Icon size={21} /></span><span className="service-number">0{i + 1}</span></div>
                <h3>{service.title}</h3><p>{service.text}</p>
                <a href="#contact" aria-label={`Enquire about ${service.title}`}>Discuss this service <ArrowUpRight size={16} /></a>
              </article>
            })}
          </div>
        </section>

        <section className="work-section" id="work">
          <div className="section work-inner">
            <div className="section-heading work-heading">
              <div><div className="eyebrow"><span /> SELECTED WORK</div><h2>Ideas made <em>real.</em></h2></div>
              <p>A selection of platforms and digital solutions from our growing portfolio.</p>
            </div>
            <div className="projects-grid">
              {projects.map(project => <article className={`project-card ${project.tone}`} key={project.name}>
                <div className="project-preview">
                  <div className="preview-window"><div className="preview-bar"><i /><i /><i /><span>{project.name.toLowerCase().replaceAll(' ', '')}.app</span></div>
                    <div className="preview-content"><div className="preview-brand">{project.initials}</div><div className="preview-lines"><b /><i /><i /></div><div className="preview-blocks"><span /><span /><span /></div></div>
                  </div>
                  <span className="project-count">{project.number}</span>
                </div>
                <div className="project-info"><span className="project-type">{project.type}</span><h3>{project.name}</h3><p>{project.desc}</p>
                  <div className="project-foot"><span>{project.tag}</span>{project.url ? <a href={project.url} target="_blank" rel="noreferrer" aria-label={`Visit ${project.name}`}><ArrowUpRight size={19} /></a> : <span className="in-progress">Portfolio preview</span>}</div>
                </div>
              </article>)}
            </div>
          </div>
        </section>

        <section className="about-section section" id="about">
          <div className="about-visual"><div className="about-ring ring-a" /><div className="about-ring ring-b" /><div className="about-monogram">M<span>.</span></div><div className="about-caption">BUILD WITH PURPOSE <span>✳</span></div></div>
          <div className="about-copy"><div className="eyebrow dark"><span /> ABOUT MACEE</div><h2>A growing technology company with a <em>practical mindset.</em></h2>
            <p>Macee Tech Solutions helps businesses, schools and entrepreneurs make meaningful use of technology. We believe good digital solutions should be useful, dependable and designed around the people who use them.</p>
            <p>Our approach is simple: understand the challenge, build with purpose and keep improving.</p>
            <div className="values"><div><b>01</b><span>Understand the problem</span></div><div><b>02</b><span>Build the right solution</span></div><div><b>03</b><span>Improve with purpose</span></div></div>
          </div>
        </section>

        <section className="cta-band"><div className="cta-orb" /><div><div className="eyebrow"><span /> HAVE AN IDEA?</div><h2>Let’s turn your next idea<br /><em>into something real.</em></h2></div><a className="button button-light" href="#contact">Talk to our team <ArrowUpRight size={18} /></a></section>

        <section className="contact-section section" id="contact">
          <div className="contact-copy"><div className="eyebrow dark"><span /> GET IN TOUCH</div><h2>Let’s talk about <em>what’s next.</em></h2><p>Tell us what you’re looking to build or improve. We’ll be glad to hear about your project.</p>
            <a className="contact-method" href={whatsapp} target="_blank" rel="noreferrer"><span><MessageCircle /></span><div><small>WHATSAPP</small><b>050 340 2870</b></div><ArrowUpRight /></a>
            <a className="contact-method" href={email}><span><Mail /></span><div><small>EMAIL</small><b>m.k.moderncodes@gmail.com</b></div><ArrowUpRight /></a>
            <div className="contact-method no-link"><span><MapPin /></span><div><small>REACH</small><b>Serving businesses across Ghana</b></div></div>
          </div>
          <form className="contact-form" onSubmit={submitForm}>
            <div className="form-heading"><h3>Tell us about your project</h3><span>We’ll get back to you.</span></div>
            <label>Your name<input required value={form.name} onChange={e => setForm({...form, name:e.target.value})} placeholder="e.g. Ama Mensah" /></label>
            <label>Email address<input required type="email" value={form.email} onChange={e => setForm({...form, email:e.target.value})} placeholder="you@example.com" /></label>
            <label>What do you need?
              <select value={form.service} onChange={e => setForm({...form, service:e.target.value})}>{services.map(s => <option key={s.title}>{s.title}</option>)}</select>
            </label>
            <label>Tell us a little about it<textarea required rows={4} value={form.message} onChange={e => setForm({...form, message:e.target.value})} placeholder="Share a few details about your idea or challenge..." /></label>
            <button className="button button-primary form-submit" type="submit">Send enquiry <ArrowRight size={18} /></button>
            {sent && <p className="form-note"><Check size={15} /> Your email app should open with your enquiry ready to send.</p>}
            <small className="form-disclaimer">This form opens your email app; it does not store your information on this website.</small>
          </form>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-main"><a className="brand footer-brand" href="#home"><span className="brand-mark">M<span>.</span></span><span className="brand-copy"><strong>Macee</strong><small>TECH SOLUTIONS</small></span></a><p>We Build Technology That Moves Businesses Forward.</p><a className="footer-top" href="#home">Back to top ↑</a></div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Macee Tech Solutions. All rights reserved.</span><span>BUILD. AUDIT. INNOVATE.</span></div>
      </footer>
      <a className="whatsapp-float" href={whatsapp} target="_blank" rel="noreferrer" aria-label="Chat with Macee Tech Solutions on WhatsApp"><MessageCircle size={22} /></a>
    </>
  )
}

export default App

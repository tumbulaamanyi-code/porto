import './style.css'

const projects = [
  {
    tag: 'Web Design',
    title: 'Nova Studio Website',
    desc: 'A responsive marketing site for a creative studio, focused on clarity, speed, and a memorable first impression.',
    color: '#DCE8D8',
  },
  {
    tag: 'Software Development',
    title: 'Inventory Management App',
    desc: 'A desktop/web tool that streamlined stock tracking and reporting, cutting manual work for a small business.',
    color: '#E8E1D8',
  },
  {
    tag: 'Graphics Design',
    title: 'Brand Identity Suite',
    desc: 'Logo, color system, and social templates crafted to give a local brand a confident, consistent voice.',
    color: '#DDE6EC',
  },
  {
    tag: 'System Development',
    title: 'School Records System',
    desc: 'A structured system for managing student records, attendance, and reports with a focus on reliability.',
    color: '#E6DDD8',
  },
]

const services = [
  {
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
    title: 'Web Design',
    desc: 'Clean, responsive websites that look great on every screen and turn visitors into customers.',
  },
  {
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/><line x1="14" y1="4" x2="10" y2="20"/></svg>`,
    title: 'Software Development',
    desc: 'Custom applications built to solve real problems — reliable, maintainable, and easy to use.',
  },
  {
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>`,
    title: 'Graphics Design',
    desc: 'Visual identities, logos, and marketing materials that communicate your message with style.',
  },
  {
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>`,
    title: 'System Development',
    desc: 'End-to-end systems designed for stability and scale, from planning and architecture to deployment.',
  },
  {
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`,
    title: 'IT Support & Solutions',
    desc: 'Practical tech support, troubleshooting, and tailored solutions to keep your work running smoothly.',
  },
  {
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20V10"/><path d="M18 20V4"/><path d="M6 20v-4"/></svg>`,
    title: 'Digital Strategy',
    desc: 'Thoughtful planning that aligns technology with your goals, so every project delivers real value.',
  },
]

const skills = [
  'HTML & CSS', 'JavaScript / TypeScript', 'UI/UX Design', 'Responsive Design',
  'Branding & Identity', 'Database Design', 'System Analysis', 'Graphic Tools',
  'Problem Solving', 'Project Planning',
]

const typedRoles = [
  'web designer',
  'software developer',
  'graphics designer',
  'systems developer',
  'ICT problem solver',
]

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <a class="skip-link" href="#main">Skip to content</a>

  <header class="site-header" id="site-header">
    <nav class="nav container">
      <a class="brand" href="#home" aria-label="Sande Ronald home">
        <span class="brand-mark" aria-hidden="true">SR</span>
        <span class="brand-name">Sande Ronald</span>
      </a>
      <button class="menu-toggle" id="menu-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="nav-links">
        <span></span><span></span>
      </button>
      <div class="nav-links" id="nav-links">
        <a href="#about" class="nav-link">About</a>
        <a href="#services" class="nav-link">Services</a>
        <a href="#work" class="nav-link">Work</a>
        <a href="#contact" class="nav-link nav-link--pill">Let's talk</a>
      </div>
    </nav>
  </header>

  <main id="main">
    <!-- HERO -->
    <section class="hero" id="home">
      <div class="container hero-inner">
        <div class="hero-copy">
          <p class="eyebrow hero-eyebrow">
            <span class="eyebrow-line" aria-hidden="true"></span>
            Available for new projects
          </p>
          <h1 class="hero-title">
            Hi, I'm <span class="hero-title-name">Sande Ronald.</span><br />
            I build <span class="hero-title-italic">digital solutions</span> that work beautifully.
          </h1>
          <p class="hero-lead">
            I'm a <span class="typing-text" id="typing-text">web designer</span><span class="typing-cursor" aria-hidden="true"></span>
            crafting clear, reliable websites, software, visuals, and systems.
          </p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="${import.meta.env.BASE_URL}Sande-Ronald-CV.pdf" download="Sande-Ronald-CV.pdf">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              Download CV
            </a>
            <a class="btn btn-ghost" href="#work">
              View projects
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </a>
          </div>
          <div class="hero-stats">
            <div class="stat">
              <span class="stat-num">5+</span>
              <span class="stat-label">Service areas</span>
            </div>
            <div class="stat">
              <span class="stat-num">10+</span>
              <span class="stat-label">Projects delivered</span>
            </div>
            <div class="stat">
              <span class="stat-num">100%</span>
              <span class="stat-label">Commitment</span>
            </div>
          </div>
        </div>
        <div class="hero-visual">
          <div class="hero-portrait-shell">
            <div class="hero-portrait">
              <img src="${import.meta.env.BASE_URL}profile.svg" alt="Professional portrait of Sande Ronald" width="520" height="650" />
              <div class="hero-portrait-overlay" aria-hidden="true"></div>
              <div class="hero-portrait-badge">
                <span class="badge-dot"></span>
                Open to work
              </div>
              <div class="hero-portrait-info">
                <span class="hero-portrait-role">ICT Professional</span>
                <span class="hero-portrait-name">Sande Ronald</span>
              </div>
            </div>
          </div>
          <div class="hero-float hero-float--a">
            <span class="float-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            </span>
            <span>Design + Code</span>
          </div>
          <div class="hero-float hero-float--b">
            <span class="float-label">Focus</span>
            <span class="float-value">Quality &amp; clarity</span>
          </div>
        </div>
      </div>
      <a class="scroll-hint" href="#about" aria-label="Scroll to about section">
        <span class="scroll-hint-line"></span>
        <span class="scroll-hint-text">Scroll</span>
      </a>
    </section>

    <!-- ABOUT -->
    <section class="section section-about" id="about">
      <div class="container about-grid">
        <div class="about-visual reveal">
          <div class="about-photo">
            <div class="about-photo-inner">
              <img src="${import.meta.env.BASE_URL}profile.svg" alt="Sande Ronald" width="480" height="600" class="about-photo-img" />
              <div class="about-photo-caption">
                <span class="caption-name">Sande Ronald</span>
                <span class="caption-role">ICT Professional</span>
              </div>
            </div>
            <div class="about-photo-note">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              <span>Based locally, working globally</span>
            </div>
          </div>
        </div>
        <div class="about-copy reveal">
          <p class="eyebrow"><span class="eyebrow-line" aria-hidden="true"></span>About me</p>
          <h2 class="section-title">A curious mind with a <span class="title-italic">passion for building.</span></h2>
          <p class="body-text">
            I'm an ICT professional who loves turning ideas into real, working solutions.
            My journey in technology spans web design, software development, graphics design,
            and system development — giving me a well-rounded perspective on how to bring
            a project to life from concept to finish.
          </p>
          <p class="body-text">
            I believe good technology should feel simple. Whether it's a website, an app,
            a visual identity, or a full system, I focus on work that's clear, reliable,
            and built with care.
          </p>
          <div class="about-signature">
            <div class="signature-mark" aria-hidden="true">
              <svg viewBox="0 0 120 40" width="120" height="40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 28C15 28 18 10 28 12C38 14 30 32 40 28C50 24 55 8 65 14C75 20 68 32 78 28C88 24 95 18 115 20" stroke="#5C6B52" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </div>
            <span class="signature-label">Sande Ronald</span>
          </div>
        </div>
      </div>
    </section>

    <!-- SERVICES -->
    <section class="section section-services" id="services">
      <div class="container">
        <div class="section-heading section-heading--row reveal">
          <div>
            <p class="eyebrow"><span class="eyebrow-line" aria-hidden="true"></span>What I do</p>
            <h2 class="section-title">Services built around <span class="title-italic">your needs.</span></h2>
          </div>
          <p class="section-lead">From a single graphic to a complete system, I offer a range of ICT services to help you grow.</p>
        </div>
        <div class="services-grid">
          ${services
            .map(
              (s, i) => `
            <article class="service-card reveal" style="--delay: ${i * 0.05}s">
              <div class="service-icon">${s.icon}</div>
              <h3 class="service-title">${s.title}</h3>
              <p class="service-desc">${s.desc}</p>
            </article>
          `,
            )
            .join('')}
        </div>
      </div>
    </section>

    <!-- WORK -->
    <section class="section section-work" id="work">
      <div class="container">
        <div class="section-heading section-heading--row reveal">
          <div>
            <p class="eyebrow"><span class="eyebrow-line" aria-hidden="true"></span>Selected work</p>
            <h2 class="section-title">A few things I've <span class="title-italic">brought to life.</span></h2>
          </div>
          <p class="section-lead">A small selection of projects that reflect the range of what I do.</p>
        </div>
        <div class="work-grid">
          ${projects
            .map(
              (p, i) => `
            <article class="work-card reveal" style="--delay: ${i * 0.06}s">
              <div class="work-visual" style="background-color: ${p.color};">
                <div class="work-visual-inner">
                  <span class="work-index">0${i + 1}</span>
                  <div class="work-mockup">
                    <div class="work-mockup-bar">
                      <span></span><span></span><span></span>
                    </div>
                    <div class="work-mockup-body">
                      <div class="wm-line wm-line--title"></div>
                      <div class="wm-line wm-line--mid"></div>
                      <div class="wm-line wm-line--short"></div>
                      <div class="wm-block"></div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="work-meta">
                <p class="work-tag">${p.tag}</p>
                <h3 class="work-title">${p.title}</h3>
                <p class="work-desc">${p.desc}</p>
              </div>
            </article>
          `,
            )
            .join('')}
        </div>
      </div>
    </section>

    <!-- SKILLS / APPROACH -->
    <section class="section section-skills">
      <div class="container skills-grid">
        <div class="skills-copy reveal">
          <p class="eyebrow"><span class="eyebrow-line" aria-hidden="true"></span>Skills &amp; tools</p>
          <h2 class="section-title">The toolkit behind <span class="title-italic">the work.</span></h2>
          <p class="body-text">
            I bring together a mix of technical and creative skills, so I can handle
            a project from the big picture down to the small details.
          </p>
          <div class="skills-list">
            ${skills.map((s) => `<span class="skill-pill">${s}</span>`).join('')}
          </div>
        </div>
        <div class="approach reveal">
          <p class="approach-label">How I work</p>
          <ol class="approach-list">
            <li class="approach-item">
              <span class="approach-num">01</span>
              <div>
                <h3 class="approach-title">Listen &amp; understand</h3>
                <p class="approach-desc">Every good project starts with understanding your goals and the people you're serving.</p>
              </div>
            </li>
            <li class="approach-item">
              <span class="approach-num">02</span>
              <div>
                <h3 class="approach-title">Design &amp; build</h3>
                <p class="approach-desc">I craft the solution with care, keeping things clear, functional, and visually considered.</p>
              </div>
            </li>
            <li class="approach-item">
              <span class="approach-num">03</span>
              <div>
                <h3 class="approach-title">Refine &amp; deliver</h3>
                <p class="approach-desc">I test, polish, and hand over something reliable that you're proud to use.</p>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </section>

    <!-- CONTACT / CTA -->
    <section class="section section-contact" id="contact">
      <div class="container contact-inner reveal">
        <p class="eyebrow eyebrow--center"><span class="eyebrow-line" aria-hidden="true"></span>Get in touch<span class="eyebrow-line" aria-hidden="true"></span></p>
        <h2 class="contact-title">Let's build something <span class="title-italic">great together.</span></h2>
        <p class="contact-lead">
          Have a project in mind, or just want to say hello? I'd love to hear from you.
          Let's talk about how I can help.
        </p>
        <div class="contact-actions">
          <a class="btn btn-primary" href="mailto:sande.ronald@example.com">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            sande.ronald@example.com
          </a>
        </div>
        <div class="contact-details">
          <div class="contact-detail">
            <span class="contact-detail-label">Email</span>
            <a class="contact-detail-value" href="mailto:sande.ronald@example.com">sande.ronald@example.com</a>
          </div>
          <div class="contact-detail">
            <span class="contact-detail-label">Location</span>
            <span class="contact-detail-value">Available worldwide</span>
          </div>
          <div class="contact-detail">
            <span class="contact-detail-label">Availability</span>
            <span class="contact-detail-value"><span class="avail-dot"></span>Open to opportunities</span>
          </div>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container footer-inner">
      <div class="footer-brand">
        <span class="brand-mark" aria-hidden="true">SR</span>
        <div>
          <p class="footer-name">Sande Ronald</p>
          <p class="footer-tagline">Design. Develop. Deliver.</p>
        </div>
      </div>
      <div class="footer-links">
        <a href="#about">About</a>
        <a href="#services">Services</a>
        <a href="#work">Work</a>
        <a href="#contact">Contact</a>
      </div>
      <p class="footer-copy">&copy; ${new Date().getFullYear()} Sande Ronald. Crafted with care.</p>
    </div>
  </footer>
`

// --- Mobile menu ---
const toggle = document.getElementById('menu-toggle') as HTMLButtonElement
const navLinks = document.getElementById('nav-links') as HTMLElement

toggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('is-open')
  toggle.classList.toggle('is-open', open)
  toggle.setAttribute('aria-expanded', String(open))
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu')
})

// Close menu when a nav link is clicked
navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('is-open')
    toggle.classList.remove('is-open')
    toggle.setAttribute('aria-expanded', 'false')
    toggle.setAttribute('aria-label', 'Open menu')
  })
})

// --- Header scroll state ---
const header = document.getElementById('site-header') as HTMLElement
const onScroll = () => {
  header.classList.toggle('is-scrolled', window.scrollY > 10)
}
window.addEventListener('scroll', onScroll, { passive: true })
onScroll()

// --- Reveal on scroll ---
const revealElements = document.querySelectorAll<HTMLElement>('.reveal')
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      }
    })
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
)
revealElements.forEach((el) => observer.observe(el))

// --- Animated typing text ---
const typingEl = document.getElementById('typing-text')
if (typingEl) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    typingEl.textContent = typedRoles[0]
  } else {
    let roleIndex = 0
    let charIndex = 0
    let deleting = false
    typingEl.textContent = ''

    const typeStep = () => {
      const currentRole = typedRoles[roleIndex]

      if (deleting) {
        charIndex -= 1
        typingEl.textContent = currentRole.slice(0, charIndex)

        if (charIndex === 0) {
          deleting = false
          roleIndex = (roleIndex + 1) % typedRoles.length
          window.setTimeout(typeStep, 320)
          return
        }

        window.setTimeout(typeStep, 45)
        return
      }

      charIndex += 1
      typingEl.textContent = currentRole.slice(0, charIndex)

      if (charIndex === currentRole.length) {
        deleting = true
        window.setTimeout(typeStep, 1700)
        return
      }

      window.setTimeout(typeStep, 85)
    }

    window.setTimeout(typeStep, 450)
  }
}

// --- PWA service worker registration ---
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    const swUrl = `${import.meta.env.BASE_URL}sw.js`
    navigator.serviceWorker.register(swUrl).catch(() => {
      // Service worker registration failed (e.g. non-HTTPS local context); app still works.
    })
  })
}


import './style.css'

type PageKey = 'home' | 'about' | 'services' | 'projects' | 'skills' | 'experience' | 'contact'

const page = (document.body.dataset.page as PageKey) || 'home'
const base = import.meta.env.BASE_URL

const navItems: { key: PageKey; label: string; href: string }[] = [
  { key: 'home', label: 'Home', href: `${base}` },
  { key: 'about', label: 'About', href: `${base}about.html` },
  { key: 'services', label: 'Services', href: `${base}services.html` },
  { key: 'projects', label: 'Projects', href: `${base}projects.html` },
  { key: 'skills', label: 'Skills', href: `${base}skills.html` },
  { key: 'experience', label: 'Experience', href: `${base}experience.html` },
  { key: 'contact', label: 'Contact', href: `${base}contact.html` },
]

const projects = [
  {
    tag: 'Web Design',
    title: 'Nova Studio Website',
    desc: 'A responsive marketing site for a creative studio, focused on clarity, speed, and a memorable first impression.',
    color: '#DCE8D8',
    image: 'sande-4.jpg',
  },
  {
    tag: 'Software Development',
    title: 'Inventory Management App',
    desc: 'A desktop/web tool that streamlined stock tracking and reporting, cutting manual work for a small business.',
    color: '#E8E1D8',
    image: 'sande-5.jpg',
  },
  {
    tag: 'Graphics Design',
    title: 'Brand Identity Suite',
    desc: 'Logo, color system, and social templates crafted to give a local brand a confident, consistent voice.',
    color: '#DDE6EC',
    image: 'sande-3.jpg',
  },
  {
    tag: 'System Development',
    title: 'School Records System',
    desc: 'A structured system for managing student records, attendance, and reports with a focus on reliability.',
    color: '#E6DDD8',
    image: 'sande-4.jpg',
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
    desc: 'Custom applications built to solve real problems â€” reliable, maintainable, and easy to use.',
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

const technicalSkills = [
  { icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="8 8 4 12 8 16"/><polyline points="16 8 20 12 16 16"/><line x1="14" y1="4" x2="10" y2="20"/></svg>`, category: 'Frontend', title: 'JavaScript', desc: 'Interactive interfaces, clean logic, and dependable client-side behavior.', tags: ['ES6+', 'DOM', 'TypeScript'], level: 'Advanced', value: 90 },
  { icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="2"/><ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(30 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(-30 12 12)"/></svg>`, category: 'Frontend', title: 'React and Next.js', desc: 'Component-driven apps with routing, server rendering, and a scalable structure.', tags: ['React', 'Next.js', 'Components'], level: 'Proficient', value: 85 },
  { icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="9" x2="9" y2="20"/></svg>`, category: 'Frontend', title: 'HTML and CSS', desc: 'Semantic markup and responsive styling that works cleanly across every screen.', tags: ['Semantic HTML', 'Flexbox', 'Grid'], level: 'Advanced', value: 95 },
  { icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="7" rx="2"/><rect x="2" y="14" width="20" height="7" rx="2"/><line x1="6" y1="6.5" x2="6.01" y2="6.5"/><line x1="6" y1="17.5" x2="6.01" y2="17.5"/></svg>`, category: 'Backend', title: 'Node.js and Express', desc: 'REST APIs and server-side services built for performance and maintainability.', tags: ['Node.js', 'Express', 'REST APIs'], level: 'Proficient', value: 82 },
  { icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`, category: 'Programming', title: 'Python', desc: 'Practical scripting, automation, and problem-solving across everyday tasks.', tags: ['Scripts', 'Automation', 'Data'], level: 'Confident', value: 78 },
  { icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v7c0 1.66 3.58 3 8 3s8-1.34 8-3V5"/><path d="M4 12v7c0 1.66 3.58 3 8 3s8-1.34 8-3v-7"/></svg>`, category: 'Data', title: 'SQL and Supabase', desc: 'Relational data modeling, queries, and backend services with Supabase.', tags: ['SQL', 'Supabase', 'Postgres'], level: 'Proficient', value: 80 },
  { icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`, category: 'Security', title: 'Cybersecurity', desc: 'Security-minded development, safe practices, and protection of user data.', tags: ['Secure coding', 'Auth', 'Best practices'], level: 'Confident', value: 72 },
]

const typedRoles = ['web designer', 'software developer', 'graphics designer', 'systems developer', 'ICT problem solver']

const experience = [
  { period: '2024 â€” Present', role: 'Freelance ICT Professional', place: 'Independent', desc: 'Designing and building websites, software tools, graphics, and systems for clients with a focus on clarity, reliability, and real-world impact.' },
  { period: '2023 â€” 2024', role: 'Web & Systems Projects', place: 'Project-based', desc: 'Delivered responsive websites and practical management systems, handling everything from planning and UI to deployment and support.' },
  { period: '2022 â€” 2023', role: 'Graphics & Digital Support', place: 'Community & clients', desc: 'Created brand visuals and provided hands-on IT support, helping people and small teams communicate clearly and work smoothly.' },
]

const pageMeta: Record<PageKey, { title: string; eyebrow: string; heading: string; accent: string; lead: string }> = {
  home: { title: 'Home', eyebrow: 'Sande Ronald â€” ICT Professional', heading: 'Building digital <span class="title-italic">solutions</span> that work beautifully.', accent: '', lead: '' },
  about: { title: 'About', eyebrow: 'About me', heading: 'A curious mind with a <span class="title-italic">passion for building.</span>', accent: '', lead: 'I turn ideas into practical digital solutions â€” blending design, code, and systems thinking to make technology feel simple and useful.' },
  services: { title: 'Services', eyebrow: 'What I do', heading: 'Services built around <span class="title-italic">your needs.</span>', accent: '', lead: 'From a single graphic to a complete system, I offer a range of ICT services to help you grow with confidence.' },
  projects: { title: 'Projects', eyebrow: 'Selected work', heading: 'Projects that bring ideas <span class="title-italic">to life.</span>', accent: '', lead: 'A selection of work that reflects my range across web, software, graphics, and systems development.' },
  skills: { title: 'Skills', eyebrow: 'Technical skills', heading: 'A dashboard of the <span class="title-italic">tools I work with.</span>', accent: '', lead: 'From responsive interfaces to secure back-end systems, these are the technologies I use to build reliable digital products.' },
  experience: { title: 'Experience', eyebrow: 'My journey', heading: 'Experience shaped by <span class="title-italic">real work.</span>', accent: '', lead: 'A practical path through design, development, and IT support â€” learning by building and delivering for real needs.' },
  contact: { title: 'Contact', eyebrow: 'Get in touch', heading: "Let's build something <span class=\"title-italic\">great together.</span>", accent: '', lead: "Have a project in mind, or just want to say hello? I'd love to hear from you." },
}

const heroImages: Record<PageKey, string> = {
  home: 'sande-6.jpg',
  about: 'sande-5.jpg',
  services: 'sande-1.jpg',
  projects: 'sande-2.jpg',
  skills: 'sande-3.jpg',
  experience: 'sande-4.jpg',
  contact: 'sande-6.jpg',
}

const motionGraphic = (key: PageKey) => `
  <div class="page-hero-art" aria-hidden="true">
    <div class="orb orb-a"></div>
    <div class="orb orb-b"></div>
    <div class="orb orb-c"></div>
    <svg class="hero-lines" viewBox="0 0 520 520" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="260" cy="260" r="110" stroke="rgba(0,191,255,0.35)" />
      <circle cx="260" cy="260" r="170" stroke="rgba(0,191,255,0.22)" />
      <circle cx="260" cy="260" r="235" stroke="rgba(57,255,20,0.14)" />
      <path d="M25 260H495M260 25V495" stroke="rgba(0,191,255,0.12)" />
      <path d="M95 95L425 425M425 95L95 425" stroke="rgba(57,255,20,0.08)" />
      <circle class="orbit-dot orbit-dot-a" cx="260" cy="90" r="6" fill="#00BFFF" />
      <circle class="orbit-dot orbit-dot-b" cx="430" cy="260" r="5" fill="#39FF14" />
      <circle class="orbit-dot orbit-dot-c" cx="120" cy="360" r="4" fill="#00BFFF" />
    </svg>
    <div class="float-card float-card-a"><span class="float-card-label">Focus</span><strong>Quality</strong></div>
    <div class="float-card float-card-b"><span class="float-card-label">Approach</span><strong>Design + Code</strong></div>
    <div class="hero-motion-photo">
      <div class="hero-motion-photo-glow"></div>
      <div class="hero-motion-photo-frame">
        <img src="${base}${heroImages[key]}" alt="Sande Ronald" class="hero-motion-photo-img" />
        <div class="hero-motion-photo-shine"></div>
        <div class="hero-motion-sparkles">
          <span></span><span></span><span></span><span></span><span></span>
        </div>
      </div>
      <div class="hero-motion-photo-badge"><span class="badge-dot"></span>Sande Ronald</div>
    </div>
  </div>
`
const iconArrow = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`

const navLink = (item: { key: PageKey; label: string; href: string }) => {
  const active = item.key === page
  return `<a href="${item.href}" class="nav-link${active ? ' is-active' : ''}"${active ? ' aria-current="page"' : ''}>${item.label}</a>`
}

const header = `
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header" id="site-header">
    <nav class="nav container">
      <a class="brand" href="${base}" aria-label="Sande Ronald home">
        <span class="brand-mark" aria-hidden="true">SR</span>
        <span class="brand-name">Sande Ronald</span>
      </a>
      <button class="menu-toggle" id="menu-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="nav-links">
        <span></span><span></span><span></span>
      </button>
      <div class="nav-links" id="nav-links">
        ${navItems.map(navLink).join('')}
        <a href="${base}contact.html" class="nav-link nav-link--pill${page === 'contact' ? ' is-active' : ''}">Let's talk</a>
      </div>
    </nav>
  </header>
`

const footer = `
  <footer class="site-footer">
    <div class="container footer-inner">
      <div class="footer-top">
        <div class="footer-brand">
          <span class="brand-mark" aria-hidden="true">SR</span>
          <div>
            <p class="footer-name">Sande Ronald</p>
            <p class="footer-tagline">Software Developer &amp; Innovator</p>
          </div>
        </div>
        <div class="footer-social">
          <a href="https://wa.me/256775390691" class="social-link" aria-label="WhatsApp" target="_blank" rel="noopener">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12c0-4.9-3.88-8.88-8.66-9.42C12.04 2 12 2 12 2s-0.04 0-0.06 0C3.89 2 0 5.99 0 12c0 5.54 4.28 10.11 9.82 11.16 0.9 0.12 1.82 0.12 2.72 0.12 4.85 0 8.84-3.69 9.54-8.55 0.67 0.1 1.35 0.16 2.04 0.16 5.47 0 9.92-4.43 9.92-9.92 0-0.27-0.02-0.53-0.06-0.79z"/></svg>
          </a>
          <a href="mailto:sanderonald456@gmail.com" class="social-link" aria-label="Email">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
          </a>
          <a href="https://github.com/tumbulaamanyi-code/porto" class="social-link" aria-label="GitHub" target="_blank" rel="noopener">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-0.94-2.61c3.14-3.56 2.46-8.37-0.24-11.57a4.17 4.17 0 0 0-1.6-1.83c-4.12-3.07-7.4-0.48-7.4 3.86M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-0.94-2.61c3.14-3.56 2.46-8.37-0.24-11.57a4.17 4.17 0 0 0-1.6-1.83c-4.12-3.07-7.4-0.48-7.4 3.86M20 8v4m-8 0H4m12 0h8M4 4h16v12H4z"/></svg>
          </a>
        </div>
        <div class="footer-newsletter">
          <p class="footer-newsletter-title">Subscribe to updates</p>
          <form class="footer-newsletter-form">
            <input type="email" placeholder="your@email.com" required />
            <button type="submit" class="btn btn-primary">Join</button>
          </form>
        </div>
      </div>

      <div class="footer-grid">
        <div class="footer-col">
          <h4 class="footer-col-title">Company</h4>
          <ul class="footer-col-links">
            <li><a href="${base}about.html">About</a></li>
            <li><a href="${base}contact.html">Contact</a></li>
            <li><a href="${base}Sande-Ronald-CV.pdf" download="Sande-Ronald-CV.pdf">Download CV</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4 class="footer-col-title">Services</h4>
          <ul class="footer-col-links">
            <li><a href="${base}services.html">Web Design</a></li>
            <li><a href="${base}services.html">Software Development</a></li>
            <li><a href="${base}services.html">Graphics Design</a></li>
            <li><a href="${base}services.html">System Development</a></li>
            <li><a href="${base}services.html">Cybersecurity</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4 class="footer-col-title">Get in Touch</h4>
          <ul class="footer-contact">
            <li><a href="mailto:sanderonald456@gmail.com">sanderonald456@gmail.com</a></li>
            <li><a href="mailto:tumbulaamanyi@gmail.com">tumbulaamanyi@gmail.com</a></li>
            <li><a href="tel:256775390691">+256 775 390691</a></li>
            <li><a href="tel:256742983330">+256 742 983330</a></li>
            <li>Kampala, Uganda</li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <p class="footer-copy">&copy; ${new Date().getFullYear()} Sande Ronald. All rights reserved.</p>
        <p class="footer-copy">Designed &amp; built with the SR brand.</p>
      </div>
    </div>
  </footer>
`

const pageHero = (key: PageKey, extraActions = '') => {
  const m = pageMeta[key]
  return `
    <section class="page-hero">
      <div class="container page-hero-inner">
        <div class="page-hero-copy">
          <p class="eyebrow hero-eyebrow"><span class="eyebrow-line" aria-hidden="true"></span>${m.eyebrow}</p>
          <h1 class="hero-title">${m.heading}</h1>
          <p class="hero-lead">${m.lead}</p>
          <div class="hero-actions">${extraActions}</div>
        </div>
        ${motionGraphic(key)}
      </div>
      <a class="scroll-hint" href="#content" aria-label="Scroll to content">
        <span class="scroll-hint-line"></span>
        <span class="scroll-hint-text">Scroll</span>
      </a>
    </section>
  `
}

const homeHero = `
  <section class="hero" id="home">
    <div class="container hero-inner">
      <div class="hero-copy">
        <p class="eyebrow hero-eyebrow"><span class="eyebrow-line" aria-hidden="true"></span>Available for new projects</p>
        <h1 class="hero-title">Hi, I'm <span class="hero-title-name">Sande Ronald.</span><br />I build <span class="hero-title-italic">digital solutions</span> that work beautifully.</h1>
        <p class="hero-lead">I'm a <span class="typing-text" id="typing-text">web designer</span><span class="typing-cursor" aria-hidden="true"></span> crafting clear, reliable websites, software, visuals, and systems.</p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="${base}Sande-Ronald-CV.pdf" download="Sande-Ronald-CV.pdf">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            Download CV
          </a>
          <a class="btn btn-ghost" href="${base}projects.html">View projects ${iconArrow}</a>
        </div>
        <div class="hero-stats">
          <div class="stat"><span class="stat-num">5+</span><span class="stat-label">Service areas</span></div>
          <div class="stat"><span class="stat-num">10+</span><span class="stat-label">Projects delivered</span></div>
          <div class="stat"><span class="stat-num">100%</span><span class="stat-label">Commitment</span></div>
        </div>
      </div>
      <div class="hero-visual">
        <div class="hero-portrait-shell">
          <div class="hero-portrait hero-portrait--motion">
            <img src="${base}sande-6.jpg" alt="Professional portrait of Sande Ronald" width="520" height="650" />
            <div class="hero-portrait-overlay" aria-hidden="true"></div>
            <div class="hero-motion-photo-shine" aria-hidden="true"></div>
            <div class="hero-motion-sparkles" aria-hidden="true">
              <span></span><span></span><span></span><span></span><span></span>
            </div>
            <div class="hero-portrait-badge"><span class="badge-dot"></span>Open to work</div>
            <div class="hero-portrait-info"><span class="hero-portrait-role">ICT Professional</span><span class="hero-portrait-name">Sande Ronald</span></div>
          </div>
        </div>
        <div class="hero-float hero-float--a"><span class="float-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg></span><span>Design + Code</span></div>
        <div class="hero-float hero-float--b"><span class="float-label">Focus</span><span class="float-value">Quality &amp; clarity</span></div>
        <div class="hero-orbit-ring" aria-hidden="true"><span class="orbit-dot orbit-dot-a"></span><span class="orbit-dot orbit-dot-b"></span></div>
      </div>
    </div>
    <a class="scroll-hint" href="#content" aria-label="Scroll to content">
      <span class="scroll-hint-line"></span>
      <span class="scroll-hint-text">Scroll</span>
    </a>
  </section>
`
const servicesSection = `
  <section class="section section-services" id="content">
    <div class="container">
      <div class="section-heading section-heading--row reveal">
        <div>
          <p class="eyebrow"><span class="eyebrow-line" aria-hidden="true"></span>What I do</p>
          <h2 class="section-title">Services built around <span class="title-italic">your needs.</span></h2>
        </div>
        <p class="section-lead">From a single graphic to a complete system, I offer a range of ICT services to help you grow.</p>
      </div>
      <div class="services-grid">
        ${services.map((s, i) => `
          <article class="service-card reveal" style="--delay:${i * 0.05}s">
            <div class="service-icon">${s.icon}</div>
            <h3 class="service-title">${s.title}</h3>
            <p class="service-desc">${s.desc}</p>
          </article>`).join('')}
      </div>
    </div>
  </section>
`

const projectsSection = `
  <section class="section section-work" id="content">
    <div class="container">
      <div class="section-heading section-heading--row reveal">
        <div>
          <p class="eyebrow"><span class="eyebrow-line" aria-hidden="true"></span>Selected work</p>
          <h2 class="section-title">A few things I've <span class="title-italic">brought to life.</span></h2>
        </div>
        <p class="section-lead">A small selection of projects that reflect the range of what I do.</p>
      </div>
      <div class="work-grid">
        ${projects.map((p, i) => `
          <article class="work-card reveal" style="--delay:${i * 0.06}s">
            <div class="work-visual" style="background-color:${p.color};">
              <img class="work-photo" src="${base}${p.image}" alt="${p.title} - ${p.tag} project by Sande Ronald" loading="lazy" />
              <div class="work-visual-overlay">
                <span class="work-index">0${i + 1}</span>
                <span class="work-visual-tag">${p.tag}</span>
              </div>
            </div>
            <div class="work-meta">
              <p class="work-tag">${p.tag}</p>
              <h3 class="work-title">${p.title}</h3>
              <p class="work-desc">${p.desc}</p>
            </div>
          </article>`).join('')}
      </div>
    </div>
  </section>
`

const aboutSection = `
  <section class="section section-about" id="content">
    <div class="container about-grid">
      <div class="about-visual reveal">
        <div class="about-photo">
          <div class="about-photo-inner">
            <img src="${base}sande-3.jpg" alt="Sande Ronald" width="480" height="600" class="about-photo-img" />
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
        <p class="body-text">I'm an ICT professional who loves turning ideas into real, working solutions. My journey in technology spans web design, software development, graphics design, and system development â€” giving me a well-rounded perspective on how to bring a project to life from concept to finish.</p>
        <p class="body-text">I believe good technology should feel simple. Whether it's a website, an app, a visual identity, or a full system, I focus on work that's clear, reliable, and built with care.</p>
        <div class="about-signature">
          <div class="signature-mark" aria-hidden="true">
            <svg viewBox="0 0 120 40" width="120" height="40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 28C15 28 18 10 28 12C38 14 30 32 40 28C50 24 55 8 65 14C75 20 68 32 78 28C88 24 95 18 115 20" stroke="#00BFFF" stroke-width="2" stroke-linecap="round"/></svg>
          </div>
          <span class="signature-label">Sande Ronald</span>
        </div>
      </div>
    </div>
  </section>
`
const skillsSection = `
  <section class="section section-tech" id="content">
    <div class="container">
      <div class="section-heading section-heading--row reveal">
        <div>
          <p class="eyebrow"><span class="eyebrow-line" aria-hidden="true"></span>Technical skills</p>
          <h2 class="section-title">A dashboard of the <span class="title-italic">tools I work with.</span></h2>
        </div>
        <p class="section-lead">From responsive interfaces to secure back-end systems, these are the technologies I use to build reliable digital products.</p>
      </div>

      <div class="tech-dashboard reveal">
        <div class="tech-dashboard-head">
          <div class="tech-dashboard-title"><span class="tech-dot" aria-hidden="true"></span>Core stack overview</div>
          <div class="tech-dashboard-meta">Updated 2026 &middot; Always learning</div>
        </div>
        <div class="tech-grid">
          ${technicalSkills.map((skill, i) => `
            <article class="tech-card">
              <div class="tech-card-top">
                <span class="tech-icon">${skill.icon}</span>
                <span class="tech-category">${skill.category}</span>
              </div>
              <h3 class="tech-title">${skill.title}</h3>
              <p class="tech-desc">${skill.desc}</p>
              <div class="tech-tags">${skill.tags.map((tag) => `<span class="tech-tag">${tag}</span>`).join('')}</div>
              <div class="tech-meter">
                <div class="tech-meter-label"><span>Proficiency</span><span>${skill.level}</span></div>
                <div class="tech-progress" role="img" aria-label="${skill.level} in ${skill.title}">
                  <span style="--level:${skill.value}%; --delay:${i * 0.05}s"></span>
                </div>
              </div>
            </article>`).join('')}
        </div>
      </div>

      <div class="tech-footnote reveal">
        <p>Always learning, always building. I adapt the stack to the problem, not the other way around.</p>
        <div class="tech-legend"><span aria-hidden="true"></span>Core technical toolkit</div>
      </div>
    </div>
  </section>
`

const experienceSection = `
  <section class="section section-experience" id="content">
    <div class="container">
      <div class="section-heading reveal">
        <p class="eyebrow"><span class="eyebrow-line" aria-hidden="true"></span>Experience</p>
        <h2 class="section-title">A journey of <span class="title-italic">hands-on growth.</span></h2>
        <p class="section-lead">Practical experience built through real projects, problem-solving, and continuous learning.</p>
      </div>
      <div class="timeline">
        ${experience.map((item, i) => `
          <article class="timeline-item reveal" style="--delay:${i * 0.06}s">
            <div class="timeline-marker"><span class="timeline-dot"></span>${i < experience.length - 1 ? '<span class="timeline-line"></span>' : ''}</div>
            <div class="timeline-content">
              <p class="timeline-period">${item.period}</p>
              <h3 class="timeline-role">${item.role}</h3>
              <p class="timeline-place">${item.place}</p>
              <p class="timeline-desc">${item.desc}</p>
            </div>
          </article>`).join('')}
      </div>
    </div>
  </section>
`

const contactSection = `
  <section class="section section-contact" id="content">
    <div class="container contact-inner reveal">
      <p class="eyebrow eyebrow--center"><span class="eyebrow-line" aria-hidden="true"></span>Get in touch<span class="eyebrow-line" aria-hidden="true"></span></p>
      <h2 class="contact-title">Let's build something <span class="title-italic">great together.</span></h2>
      <p class="contact-lead">Have a project in mind, or just want to say hello? I'd love to hear from you. Let's talk about how I can help.</p>

      <div class="contact-grid">
        <form class="contact-form" id="contact-form" novalidate>
          <div class="form-row">
            <label class="form-field"><span>Full name *</span><input type="text" name="name" required placeholder="Your name" /></label>
            <label class="form-field"><span>Email</span><input type="email" name="email" placeholder="you@example.com" /></label>
          </div>
          <div class="form-row">
            <label class="form-field"><span>Phone / WhatsApp</span><input type="text" name="phone" placeholder="+256..." /></label>
            <label class="form-field"><span>Subject</span><input type="text" name="subject" placeholder="Project inquiry" /></label>
          </div>
          <label class="form-field"><span>Message *</span><textarea name="message" rows="6" required placeholder="Tell me about your project or question..."></textarea></label>
          <div class="form-actions">
            <button type="submit" class="btn btn-primary" id="contact-submit">Send message</button>
            <p class="form-status" id="contact-status" role="status" aria-live="polite"></p>
          </div>
          <p class="form-note">Messages are saved securely to the portfolio backend. You can also reach me directly by email or WhatsApp.</p>
        </form>

        <div class="contact-side">
          <div class="contact-side-card">
            <h3 class="contact-side-title">Direct contact</h3>
            <div class="contact-details contact-details--stack">
              <div class="contact-detail"><span class="contact-detail-label">Email</span><a class="contact-detail-value" href="mailto:sanderonald456@gmail.com">sanderonald456@gmail.com</a></div>
              <div class="contact-detail"><span class="contact-detail-label">Email</span><a class="contact-detail-value" href="mailto:tumbulaamanyi@gmail.com">tumbulaamanyi@gmail.com</a></div>
              <div class="contact-detail"><span class="contact-detail-label">Email</span><a class="contact-detail-value" href="mailto:pythonking456@gmail.com">pythonking456@gmail.com</a></div>
              <div class="contact-detail"><span class="contact-detail-label">WhatsApp</span><a class="contact-detail-value" href="https://wa.me/256775390691">256775390691</a></div>
              <div class="contact-detail"><span class="contact-detail-label">Tel</span><a class="contact-detail-value" href="tel:256742983330">256742983330</a></div>
              <div class="contact-detail"><span class="contact-detail-label">Availability</span><span class="contact-detail-value"><span class="avail-dot"></span>Open to opportunities</span></div>
            </div>
            <div class="contact-actions contact-actions--side">
              <a class="btn btn-primary" href="https://wa.me/256775390691" target="_blank" rel="noopener">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
                WhatsApp
              </a>
              <a class="btn btn-ghost" href="tel:256742983330">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 12.81 19.79 19.79 0 0 1 1.11 4.14 2 2 0 0 1 3.09 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                Call now
              </a>
              <a class="btn btn-ghost" href="mailto:sanderonald456@gmail.com">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                Email
              </a>
              <a class="btn btn-ghost" href="${base}Sande-Ronald-CV.pdf" download="Sande-Ronald-CV.pdf">Download CV</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
`
const homeOverview = `
  <section class="section section-home-links" id="content">
    <div class="container">
      <div class="section-heading reveal">
        <p class="eyebrow"><span class="eyebrow-line" aria-hidden="true"></span>Explore</p>
        <h2 class="section-title">Everything you need to know, <span class="title-italic">in one place.</span></h2>
        <p class="section-lead">Browse my services, projects, technical skills, and experience - each on its own page.</p>
      </div>
      <div class="home-cards">
        <a class="home-card reveal" href="${base}about.html"><span class="home-card-num">01</span><h3 class="home-card-title">About</h3><p class="home-card-desc">Who I am and how I approach technology.</p><span class="home-card-arrow">${iconArrow}</span></a>
        <a class="home-card reveal" style="--delay:.05s" href="${base}services.html"><span class="home-card-num">02</span><h3 class="home-card-title">Services</h3><p class="home-card-desc">Web, software, graphics, systems, and more.</p><span class="home-card-arrow">${iconArrow}</span></a>
        <a class="home-card reveal" style="--delay:.1s" href="${base}projects.html"><span class="home-card-num">03</span><h3 class="home-card-title">Projects</h3><p class="home-card-desc">Selected work that brings ideas to life.</p><span class="home-card-arrow">${iconArrow}</span></a>
        <a class="home-card reveal" style="--delay:.15s" href="${base}skills.html"><span class="home-card-num">04</span><h3 class="home-card-title">Skills</h3><p class="home-card-desc">A technical dashboard of my core stack.</p><span class="home-card-arrow">${iconArrow}</span></a>
        <a class="home-card reveal" style="--delay:.2s" href="${base}experience.html"><span class="home-card-num">05</span><h3 class="home-card-title">Experience</h3><p class="home-card-desc">A practical journey of hands-on growth.</p><span class="home-card-arrow">${iconArrow}</span></a>
        <a class="home-card reveal" style="--delay:.25s" href="${base}contact.html"><span class="home-card-num">06</span><h3 class="home-card-title">Contact</h3><p class="home-card-desc">Let's talk about your next project.</p><span class="home-card-arrow">${iconArrow}</span></a>
      </div>
    </div>
  </section>
`

const gallerySection = `
  <section class="section section-gallery" id="gallery">
    <div class="container">
      <div class="section-heading section-heading--row reveal">
        <div>
          <p class="eyebrow"><span class="eyebrow-line" aria-hidden="true"></span>In action</p>
          <h2 class="section-title">A glimpse of <span class="title-italic">my work &amp; passion.</span></h2>
        </div>
        <p class="section-lead">Moments from projects, workspace, and the craft behind the solutions I build.</p>
      </div>
      <div class="gallery-grid">
        ${['sande-1.jpg','sande-2.jpg','sande-3.jpg','sande-4.jpg','sande-5.jpg','sande-6.jpg'].map((img, i) => `
          <figure class="gallery-item reveal" style="--delay:${i * 0.05}s">
            <img src="${base}${img}" alt="Sande Ronald portfolio photo ${i + 1}" loading="lazy" />
          </figure>`).join('')}
      </div>
    </div>
  </section>
`

const pages: Record<PageKey, string> = {
  home: homeHero + homeOverview,
  about: pageHero('about', `<a class="btn btn-primary" href="${base}contact.html">Work with me ${iconArrow}</a><a class="btn btn-ghost" href="${base}Sande-Ronald-CV.pdf" download="Sande-Ronald-CV.pdf">Download CV</a>`) + aboutSection + gallerySection,
  services: pageHero('services', `<a class="btn btn-primary" href="${base}contact.html">Start a project ${iconArrow}</a><a class="btn btn-ghost" href="${base}projects.html">See projects</a>`) + servicesSection,
  projects: pageHero('projects', `<a class="btn btn-primary" href="${base}contact.html">Build something ${iconArrow}</a><a class="btn btn-ghost" href="${base}skills.html">View skills</a>`) + projectsSection,
  skills: pageHero('skills', `<a class="btn btn-primary" href="${base}projects.html">See projects ${iconArrow}</a><a class="btn btn-ghost" href="${base}contact.html">Hire me</a>`) + skillsSection,
  experience: pageHero('experience', `<a class="btn btn-primary" href="${base}contact.html">Get in touch ${iconArrow}</a><a class="btn btn-ghost" href="${base}about.html">About me</a>`) + experienceSection,
  contact: pageHero('contact', `<a class="btn btn-primary" href="mailto:sanderonald456@gmail.com">Email me ${iconArrow}</a><a class="btn btn-ghost" href="${base}Sande-Ronald-CV.pdf" download="Sande-Ronald-CV.pdf">Download CV</a>`) + contactSection,
}

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `${header}<main id="main">${pages[page] || pages.home}</main>${footer}`

// --- Mobile menu ---
const toggle = document.getElementById('menu-toggle') as HTMLButtonElement | null
const navLinks = document.getElementById('nav-links') as HTMLElement | null
if (toggle && navLinks) {
  toggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('is-open')
    toggle.classList.toggle('is-open', open)
    toggle.setAttribute('aria-expanded', String(open))
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu')
  })
  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('is-open')
      toggle.classList.remove('is-open')
      toggle.setAttribute('aria-expanded', 'false')
      toggle.setAttribute('aria-label', 'Open menu')
    })
  })
}

// --- Header scroll state ---
const siteHeader = document.getElementById('site-header') as HTMLElement | null
const onScroll = () => { siteHeader?.classList.toggle('is-scrolled', window.scrollY > 10) }
window.addEventListener('scroll', onScroll, { passive: true })
onScroll()

// --- Reveal on scroll ---
const revealElements = document.querySelectorAll<HTMLElement>('.reveal')
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible')
      observer.unobserve(entry.target)
    }
  })
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })
revealElements.forEach((el) => observer.observe(el))

// --- Animated typing text (home) ---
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
        if (charIndex === 0) { deleting = false; roleIndex = (roleIndex + 1) % typedRoles.length; window.setTimeout(typeStep, 320); return }
        window.setTimeout(typeStep, 45); return
      }
      charIndex += 1
      typingEl.textContent = currentRole.slice(0, charIndex)
      if (charIndex === currentRole.length) { deleting = true; window.setTimeout(typeStep, 1700); return }
      window.setTimeout(typeStep, 85)
    }
    window.setTimeout(typeStep, 450)
  }
}

// --- PWA service worker registration ---
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    const swUrl = `${import.meta.env.BASE_URL}sw.js`
    navigator.serviceWorker.register(swUrl).catch(() => {})
  })
}
// --- Backend API wiring ---
const API_BASE = (import.meta.env.VITE_API_BASE as string | undefined)
  || ((location.hostname === 'localhost' || location.hostname === '127.0.0.1')
    ? 'http://localhost/ppp/sums/public/api/index.php'
    : `${import.meta.env.BASE_URL}api/index.php`);

async function postToApi(action: string, payload: Record<string, string>) {
  const res = await fetch(`${API_BASE}?action=${encodeURIComponent(action)}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const text = await res.text();
  let data: any = null;
  try { data = JSON.parse(text); } catch { /* non-JSON (e.g. static host) */ }
  if (!res.ok || !data) {
    const msg = (data as any)?.error || 'Backend unavailable. Please email me directly.';
    throw new Error(msg);
  }
  return data;
}

// Contact form
const contactForm = document.getElementById('contact-form') as HTMLFormElement | null;
const contactStatus = document.getElementById('contact-status') as HTMLElement | null;
const contactSubmit = document.getElementById('contact-submit') as HTMLButtonElement | null;
if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!contactStatus || !contactSubmit) return;
    const fd = new FormData(contactForm);
    const payload = {
      name: String(fd.get('name') || '').trim(),
      email: String(fd.get('email') || '').trim(),
      phone: String(fd.get('phone') || '').trim(),
      subject: String(fd.get('subject') || '').trim(),
      message: String(fd.get('message') || '').trim(),
    };
    if (!payload.name || !payload.message) {
      contactStatus.textContent = 'Please enter your name and message.';
      contactStatus.className = 'form-status is-error';
      return;
    }
    contactSubmit.disabled = true;
    contactSubmit.textContent = 'Sending...';
    contactStatus.textContent = '';
    contactStatus.className = 'form-status';
    try {
      const data = await postToApi('contact', payload);
      contactStatus.textContent = data.message || 'Message sent successfully.';
      contactStatus.className = 'form-status is-success';
      contactForm.reset();
    } catch (err: any) {
      contactStatus.textContent = err?.message || 'Could not send message. Please email sanderonald456@gmail.com.';
      contactStatus.className = 'form-status is-error';
    } finally {
      contactSubmit.disabled = false;
      contactSubmit.textContent = 'Send message';
    }
  });
}

// Newsletter form (footer)
const newsletterForm = document.querySelector('.footer-newsletter-form') as HTMLFormElement | null;
if (newsletterForm) {
  newsletterForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const input = newsletterForm.querySelector('input[type="email"]') as HTMLInputElement | null;
    const btn = newsletterForm.querySelector('button') as HTMLButtonElement | null;
    if (!input) return;
    const email = input.value.trim();
    if (!email) return;
    if (btn) { btn.disabled = true; btn.textContent = '...'; }
    try {
      await postToApi('subscribe', { email });
      input.value = '';
      if (btn) btn.textContent = 'Joined!';
      setTimeout(() => { if (btn) { btn.textContent = 'Join'; btn.disabled = false; } }, 2000);
    } catch {
      // fallback: open mailto
      window.location.href = `mailto:sanderonald456@gmail.com?subject=${encodeURIComponent('Newsletter subscription')}&body=${encodeURIComponent('Please subscribe: ' + email)}`;
      if (btn) { btn.textContent = 'Join'; btn.disabled = false; }
    }
  });
}

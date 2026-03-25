import { useEffect, useState } from 'react'
import './App.css'

const profile = {
  firstName: 'Bishal',
  lastName: 'Kumar',
  role: 'Aspiring AI/ML Engineer',
  tagline: 'I build practical AI/ML and web-based projects with clean code, curiosity, and steady improvement.',
  summary:
    'Computer Science student at Lovely Professional University focused on AI/ML, software engineering, and project-based learning. I enjoy solving real problems and improving through consistent hands-on work.',
  location: 'Phagwara, Punjab, India',
  email: 'vishalmaharaj742@gmail.com',
  phone: '+91 6202511566',
  image: '/assets/profile.png',
  cvLink: '/Vishal_CV.pdf',
  linkedin: 'https://www.linkedin.com/in/bishal-kumar-2196013ab/',
  github: 'https://github.com/vishalmaharaj742-lab',
}

const socials = [
  { label: 'GitHub', href: profile.github, type: 'github' },
  { label: 'LinkedIn', href: profile.linkedin, type: 'linkedin' },
  { label: 'Email', href: `mailto:${profile.email}`, type: 'mail' },
]

const stats = [
  { value: '2+', label: 'Projects Built' },
  { value: 'AI / ML', label: 'Primary Domain' },
  { value: 'B.Tech', label: 'Current Degree' },
]

const aboutCards = [
  {
    title: 'AI/ML Focus',
    description:
      'I am building a strong base in machine learning, intelligent systems, and practical software development through project-driven learning.',
  },
  {
    title: 'Problem Solving',
    description:
      'I enjoy breaking problems into simple steps, learning new tools quickly, and turning ideas into working solutions.',
  },
  {
    title: 'Growth Mindset',
    description:
      'Every project, training program, and certificate is part of a steady journey toward becoming a stronger engineer.',
  },
]

const skillGroups = [
  { title: 'Languages', items: ['C++', 'Python', 'Java', 'C'] },
  { title: 'Frameworks', items: ['HTML', 'CSS'] },
  { title: 'Tools', items: ['MySQL', 'Git', 'GitHub'] },
  { title: 'Strengths', items: ['Quick Learner', 'Adaptability', 'Project Management'] },
]

const projects = [
  {
    title: 'Solid Waste Management',
    tag: 'Web Project',
    period: "Apr '24",
    tech: ['HTML', 'CSS', 'JavaScript'],
    href: 'https://github.com/vishalmaharaj742-lab/solid-waste-management-system',
    description:
      'Interactive web platform to explain waste categories, recycling flow, and better disposal practices through a clear responsive interface.',
  },
  {
    title: 'AI Clinical Decision Support',
    tag: 'AI Project',
    period: "Apr '24",
    tech: ['Python', 'AI'],
    href: profile.github,
    description:
      'AI-driven clinical support concept focused on smarter recommendations, faster insight delivery, and knowledge access for healthcare teams.',
  },
]

const featuredTraining = {
  title: 'C++ Programming: OOPs and DSA',
  provider: 'CSE Pathshala',
  period: "July '25",
  details: [
    'Built strong understanding of OOP concepts including classes, inheritance, polymorphism, abstraction, and encapsulation.',
    'Practiced core DSA topics like arrays, linked lists, trees, graphs, and dynamic programming.',
    'Focused on clean, efficient problem solving and performance-oriented coding.',
  ],
}

const achievements = [
  'Participated in hackathons to strengthen real-time problem solving and teamwork.',
  'Built foundational understanding of finance and basic financial management concepts.',
  'Actively improving technical depth through projects, certifications, and continuous practice.',
]

const education = [
  {
    title: 'Lovely Professional University',
    subtitle: 'Bachelor of Technology in Computer Science and Engineering',
    meta: "Aug '23 - Present",
    detail: 'Phagwara, Punjab | CGPA: 5.55',
  },
  {
    title: 'Chauhan Public School',
    subtitle: 'Intermediate',
    meta: "Apr '21 - May '22",
    detail: 'Bhagalpur, Bihar | PCM | Percentage: 72',
  },
]

const credentials = [
  {
    title: 'Python Zero to Hero',
    issuer: 'LetsUpgrade',
    period: "Jan '24",
    tags: ['Python', 'Foundation'],
    href: 'https://verify.letsupgrade.in/certificate/LUEPYTJAN1241030',
  },
  {
    title: 'Software Engineering',
    issuer: 'Coursera',
    period: "May '24",
    tags: ['Testing', 'Implementation'],
    href: 'https://www.coursera.org/account/accomplishments/verify/7DRZMNNA2FWA',
  },
]

function Icon({ type }) {
  const icons = {
    github: (
      <path d="M12 2.5a9.5 9.5 0 0 0-3 18.52c.48.09.66-.21.66-.46v-1.8c-2.7.59-3.27-1.14-3.27-1.14-.44-1.11-1.08-1.41-1.08-1.41-.88-.6.07-.59.07-.59.98.07 1.49 1 1.49 1 .86 1.48 2.27 1.05 2.82.8.09-.63.34-1.05.62-1.29-2.16-.24-4.43-1.08-4.43-4.82 0-1.06.38-1.92 1-2.6-.1-.24-.43-1.22.09-2.54 0 0 .82-.26 2.68.99a9.2 9.2 0 0 1 4.88 0c1.86-1.25 2.68-.99 2.68-.99.52 1.32.19 2.3.09 2.54.62.68 1 1.54 1 2.6 0 3.75-2.27 4.57-4.44 4.81.35.31.66.92.66 1.86v2.76c0 .25.17.55.67.46A9.5 9.5 0 0 0 12 2.5Z" />
    ),
    linkedin: (
      <path d="M5.4 8.1A1.65 1.65 0 1 1 5.4 4.8a1.65 1.65 0 0 1 0 3.3Zm-1.4 1.2h2.8V19H4Zm5.05 0h2.68v1.32h.04c.37-.71 1.29-1.46 2.66-1.46 2.85 0 3.37 1.87 3.37 4.3V19H15v-4.92c0-1.17-.02-2.67-1.63-2.67-1.63 0-1.88 1.27-1.88 2.58V19H8.45Z" />
    ),
    mail: (
      <path d="M4 6.5h16a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1Zm0 1.7v.12l8 5.2 8-5.2V8.2l-8 5.2-8-5.2Z" />
    ),
    file: (
      <path d="M7 3.5h7.6L19 7.9V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Zm7 1.9v2.9h2.9L14 5.4ZM8.8 12h6.4v1.6H8.8V12Zm0 3.2h6.4v1.6H8.8v-1.6Z" />
    ),
    phone: (
      <path d="M8.7 4.2c.33-.33.85-.39 1.24-.14l2.2 1.4c.44.28.61.83.42 1.31l-.86 2.14a.9.9 0 0 0 .2.97l2.2 2.2c.26.26.64.34.97.2l2.14-.86c.48-.19 1.03-.02 1.31.42l1.4 2.2c.25.39.19.91-.14 1.24l-1.47 1.47c-.7.7-1.75 1-2.73.8-2.02-.42-4.22-1.88-6.23-3.88-2-2.01-3.46-4.21-3.88-6.23-.2-.98.1-2.03.8-2.73l1.47-1.47Z" />
    ),
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {icons[type]}
    </svg>
  )
}

function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') {
      return 'dark'
    }

    return window.localStorage.getItem('portfolio-theme') ?? 'dark'
  })
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    message: '',
  })

  useEffect(() => {
    const elements = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15 }
    )

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.dataset.theme = theme
    window.localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  function handleContactChange(event) {
    const { name, value } = event.target
    setContactForm((current) => ({
      ...current,
      [name]: value,
    }))
  }

  function handleContactSubmit(event) {
    event.preventDefault()

    const subject = encodeURIComponent(`Portfolio message from ${contactForm.name}`)
    const body = encodeURIComponent(
      `Name: ${contactForm.name}\nEmail: ${contactForm.email}\n\nMessage:\n${contactForm.message}`
    )

    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  return (
    <div className={`page-shell theme-${theme}`}>
      <div className="backdrop-glow glow-left" />
      <div className="backdrop-glow glow-right" />
      <div className="ambient-wave wave-one" />
      <div className="ambient-wave wave-two" />
      <div className="ambient-grid" />

      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">BK</span>
          <div>
            <strong>Bishal Kumar</strong>
            <span>AI / ML Portfolio</span>
          </div>
        </div>

        <nav className="topnav">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#training">Training</a>
          <a href="#journey">Journey</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>

        <button
          className="theme-toggle"
          type="button"
          onClick={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          <span className="theme-toggle-track">
            <span className="theme-toggle-thumb" />
          </span>
          <span className="theme-toggle-label">{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
        </button>
      </header>

      <main className="page">
        <section className="hero">
          <div className="hero-photo reveal is-visible">
            <div className="portrait-ring">
              <div className="portrait-ring-inner">
                <img src={profile.image} alt={`${profile.firstName} ${profile.lastName}`} />
              </div>
            </div>
          </div>

          <div className="hero-copy reveal is-visible delay-1">
            <p className="hero-overline">HELLO, I&apos;M</p>
            <h1>
              <span className="hero-name-base">{profile.firstName}</span>{' '}
              <span className="hero-name-accent">{profile.lastName}</span>
            </h1>
            <h2>{profile.role}</h2>
            <p className="hero-text">{profile.tagline}</p>
            <p className="hero-subtext">{profile.summary}</p>

            <div className="hero-actions">
              <a className="cta cta-fill" href="#projects">View My Work</a>
              <a className="cta cta-fill" href="#contact">Hire Me</a>
              <a className="cta cta-outline" href={profile.cvLink} target="_blank" rel="noreferrer">
                Resume
              </a>
              <a className="cta cta-outline" href={`mailto:${profile.email}`}>
                Get In Touch
              </a>
            </div>
          </div>
        </section>

        <section className="social-dock reveal delay-1">
          {socials.map((item) => (
            <a
              key={item.label}
              className={`social-pill ${item.type}`}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              aria-label={item.label}
            >
              <span className="social-icon">
                <Icon type={item.type} />
              </span>
            </a>
          ))}
        </section>

        <section className="stats-row reveal">
          {stats.map((stat) => (
            <div key={stat.label} className="stat-box">
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </section>

        <section id="about" className="content-section reveal">
          <div className="section-heading">
            <p>About</p>
            <h3>What Drives Me</h3>
          </div>

          <div className="about-layout">
            <div className="glass-card about-panel">
              <h4>Building with curiosity and consistency.</h4>
              <p>
                I am an aspiring AI/ML engineer who enjoys building projects, learning fast,
                and turning theoretical ideas into practical work. My portfolio is shaped by
                student projects, structured training, and a strong focus on improving step by step.
              </p>
              <div className="chip-row">
                <span className="mini-chip">Machine Learning</span>
                <span className="mini-chip">Software Development</span>
                <span className="mini-chip">Continuous Learning</span>
              </div>
            </div>

            <div className="about-grid">
              {aboutCards.map((item) => (
                <article key={item.title} className="glass-card about-card">
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="content-section reveal">
          <div className="section-heading">
            <p>Projects</p>
            <h3>Selected Work</h3>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <article key={project.title} className="glass-card project-card">
                <div className="project-topline">
                  <span className="tag-chip">{project.tag}</span>
                  <span className="muted-text">{project.period}</span>
                </div>
                <h4>{project.title}</h4>
                <p>{project.description}</p>
                <div className="chip-row">
                  {project.tech.map((item) => (
                    <span key={item} className="mini-chip">
                      {item}
                    </span>
                  ))}
                </div>
                <a className="cta cta-outline card-button" href={project.href} target="_blank" rel="noreferrer">
                  View Source
                </a>
              </article>
            ))}
          </div>
        </section>

        <section id="training" className="content-section reveal">
          <div className="section-heading">
            <p>Training</p>
            <h3>Learning Journey</h3>
          </div>

          <div className="training-feature glass-card">
            <div className="feature-badge">Training</div>
            <div className="feature-copy">
              <h4>{featuredTraining.title}</h4>
              <p className="feature-provider">{featuredTraining.provider}</p>
              <p className="muted-text">{featuredTraining.period}</p>
              <ul>
                {featuredTraining.details.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="credential-grid">
            {credentials.map((item) => (
              <article key={item.title} className="glass-card credential-card">
                <div className="credential-file">PDF</div>
                <div className="credential-copy">
                  <h4>{item.title}</h4>
                  <p>{item.issuer}</p>
                  <span className="muted-text">{item.period}</span>
                </div>
                <div className="chip-row">
                  {item.tags.map((tag) => (
                    <span key={tag} className="mini-chip">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="credential-actions">
                  <a className="cta cta-outline" href={item.href} target="_blank" rel="noreferrer">
                    View
                  </a>
                  <a className="cta cta-fill" href={item.href} target="_blank" rel="noreferrer">
                    Download
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="content-section reveal">
          <div className="section-heading">
            <p>Skills</p>
            <h3>Technical Toolbox</h3>
          </div>

          <div className="skill-grid">
            {skillGroups.map((group) => (
              <article key={group.title} className="glass-card skill-card">
                <h4>{group.title}</h4>
                <div className="chip-row">
                  {group.items.map((item) => (
                    <span key={item} className="mini-chip">
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="journey" className="content-section reveal">
          <div className="section-heading">
            <p>Journey</p>
            <h3>Education and Achievements</h3>
          </div>

          <div className="journey-grid">
            <div className="glass-card journey-card">
              <h4>Education</h4>
              <div className="timeline-list">
                {education.map((item) => (
                  <div key={item.title} className="timeline-row">
                    <span className="timeline-marker" />
                    <div>
                      <h5>{item.title}</h5>
                      <p>{item.subtitle}</p>
                      <span className="muted-text">{item.meta}</span>
                      <small>{item.detail}</small>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card journey-card">
              <h4>Achievements</h4>
              <ul className="achievement-list">
                {achievements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="contact" className="content-section reveal">
          <div className="contact-panel glass-card">
            <div className="contact-intro">
              <p className="section-mini">Contact</p>
              <h3>Let&apos;s build something meaningful.</h3>
              <p className="contact-copy">
                I am open to internships, collaborations, and opportunities in AI/ML and software development.
              </p>

              <div className="contact-links">
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
                <a href={`tel:${profile.phone.replace(/\s+/g, '')}`}>{profile.phone}</a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
                <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleContactSubmit}>
              <div className="field-group">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  value={contactForm.name}
                  onChange={handleContactChange}
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="field-group">
                <label htmlFor="contact-email">Your Email</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={contactForm.email}
                  onChange={handleContactChange}
                  placeholder="Enter your email address"
                  required
                />
              </div>

              <div className="field-group">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="6"
                  value={contactForm.message}
                  onChange={handleContactChange}
                  placeholder="Write your message here"
                  required
                />
              </div>

              <button className="cta cta-fill form-submit" type="submit">
                Send Message
              </button>

              <p className="form-note">This opens your email app with the message filled in.</p>
            </form>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App

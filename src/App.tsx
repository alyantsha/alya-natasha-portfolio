import { useEffect, useState } from 'react'
import './App.css'

const experience = [
  {
    company: 'Daily Success Sdn Bhd',
    role: 'Junior Software Developer',
    period: 'August 2026 – Present',
    highlights: [
      'Develop and maintain the Nasi Kukus Kampung website, supporting the company’s online presence and customer-facing F&B operations.',
      'Test the Daily Coffee Malaysia mobile application (Version 3), identifying and communicating issues to support product quality.',
      'Provide day-to-day IT support by configuring and troubleshooting printers for business users.',
      'Assist with setting up promotional campaigns across grocery and F&B operations.',
    ],
  },
  {
    company: 'Tyrell Systems Sdn Bhd',
    role: 'Software Engineer Intern',
    period: 'March 2026 – July 2026',
    highlights: [
      'Developed MartFlow, a full-stack POS and inventory system using CakePHP 5.x, with inventory tracking, barcode sales processing and role-based access control.',
      'Built Google Apps Script automation integrating Google Sheets with the Redmine REST API for weekly resource reporting.',
      'Performed quality control, authored functional and scenario test cases, executed tests and reported defects across Admin and front-end modules.',
    ],
  },
  {
    company: 'Inter-City MPC (M) Sdn Bhd',
    role: 'Software Developer Intern',
    period: 'September 2023 – March 2024',
    highlights: [
      'Migrated a legacy dBase Return Mail System to ASP.NET/C#, adding barcode-based tracking and 14 customizable reports.',
      'Improved barcode scanning speed by 87%, enabling processing of 2,500 mail items per day.',
      'Automated costing and loss reports for the Finance Department.',
    ],
  },
]

const projects = [
  {
    title: 'Nasi Kukus Kampung',
    type: 'F&B Web Application',
    description:
      'A production web application for Nasi Kukus Kampung that supports the business’s online presence and customer-facing operations.',
    stack: ['Web Application', 'F&B Operations', 'Production Support'],
    image: `${import.meta.env.BASE_URL}project-images/nasi-kukus-kampung/nkk1.png`,
    fallback: 'NK',
    link: 'https://nasikukuskampung.com/',
  },
  {
    title: 'MartFlow',
    type: 'Pilot Project · POS & Inventory',
    description:
      'A full-stack point-of-sale and inventory management pilot, featuring product management, inventory tracking, barcode-based sales processing and role-based access control.',
    stack: ['CakePHP 5', 'PHP', 'MySQL', 'RBAC', 'Barcode Sales'],
    image: `${import.meta.env.BASE_URL}project-images/martflow/martflow.png`,
    fallback: 'MF',
  },
  {
    title: 'WomenShield',
    type: 'Final Year Project',
    description:
      'A crowdsourcing platform for women facing domestic violence, combining an AI chatbot, safety resources, evidence storage and community support.',
    stack: ['HTML', 'JavaScript', 'Firebase', 'RASA', 'Google Maps API'],
    image: `${import.meta.env.BASE_URL}project-images/women-shield/womenshield.png`,
    fallback: 'WS',
  },
  {
    title: 'The Price of Free',
    type: 'Education Awareness Website',
    description:
      'An educational experience about how online activity trains AI, builds digital footprints and affects privacy and fairness, featuring an interactive “Would You Trade It?” game.',
    stack: ['AI Awareness', 'Digital Privacy', 'Interactive Learning'],
    image: `${import.meta.env.BASE_URL}project-images/price-of-free/landingpage.png`,
    fallback: 'PF',
    link: 'https://the-price-of-free.vercel.app/',
  },
  {
    title: 'JetSetGo',
    type: 'Airline Booking System',
    description:
      'A cross-platform flight booking solution with dynamic search, a multi-step booking flow and an admin dashboard.',
    stack: ['Laravel', 'Alpine.js', 'MySQL', 'Flutter'],
    image: `${import.meta.env.BASE_URL}project-images/jetsetgo/jetsetgo.png`,
    fallback: 'JG',
  },
  {
    title: 'Orderlah',
    type: 'UI/UX Design Project',
    description:
      'A role-based food delivery concept for the UiTM Shah Alam community, designed for vendors, customers, riders and administrators.',
    stack: ['Figma', 'UI/UX', 'Prototyping'],
    image: `${import.meta.env.BASE_URL}project-images/orderlah/orderlah.png`,
    fallback: 'OL',
    demoLink: 'https://drive.google.com/file/d/1kmsDAAexQfdAWxtCp0YWxSfRwg3gI5c7/view',
  },
]

type ActivitySlide = {
  title: string
  type: string
  description: string
  image?: string
  imageAlt?: string
  imageFit?: 'contain'
  videoId?: string
  videoTitle?: string
}

const activities: ActivitySlide[] = [
  {
    title: 'Smart Apple Sorting System',
    type: 'IoT Mini Project · January 2025',
    description: 'A team IoT mini project featuring a smart apple sorting system. Watch the project demo.',
    videoId: 'NnIqTlR7lKY',
    videoTitle: 'IoT Project: Smart Apple Sorting System by Group Apple',
  },
  {
    title: 'Diploma Convocation',
    type: 'Diploma · Vice-Chancellor’s Award',
    description: 'Celebrated my Diploma of Computer Science convocation and receiving the Vice-Chancellor’s Award.',
    image: `${import.meta.env.BASE_URL}activities/academic/convo.JPG`,
    imageAlt: 'At my diploma convocation with my award certificate',
    imageFit: 'contain',
  },
  {
    title: 'WomenShield FYP Presentation',
    type: 'Final Year Project · WomenShield',
    description: 'Presented WomenShield, my final-year project: a crowdsourcing platform supporting women facing domestic violence.',
    image: `${import.meta.env.BASE_URL}activities/academic/fyp.jpg`,
    imageAlt: 'Presenting my WomenShield final-year project',
    imageFit: 'contain',
  },
  {
    title: 'Internship Journey Presentation',
    type: 'Internship · Presentation',
    description: 'A moment with my supervisor and fellow interns after presenting my internship journey.',
    image: `${import.meta.env.BASE_URL}activities/academic/intern.jpg`,
    imageAlt: 'With my supervisor and fellow interns after the internship presentation',
    imageFit: 'contain',
  },
  {
    title: 'Dean’s List · Semester 3',
    type: 'Academic Achievement · Dean’s List',
    description: 'Received my Dean’s List certificate for Semester 3.',
    image: `${import.meta.env.BASE_URL}activities/academic/sem3.JPG`,
    imageAlt: 'Holding my Dean’s List certificate for Semester 3',
    imageFit: 'contain',
  },
  {
    title: 'Dean’s List · Semester 4',
    type: 'Academic Achievement · Dean’s List',
    description: 'Received my Dean’s List certificate for Semester 4.',
    image: `${import.meta.env.BASE_URL}activities/academic/sem4.jpg`,
    imageAlt: 'Holding my Dean’s List certificate for Semester 4',
    imageFit: 'contain',
  },
  {
    title: 'Dean’s List · Semester 5',
    type: 'Academic Achievement · Dean’s List',
    description: 'Received my Dean’s List certificate for Semester 5.',
    image: `${import.meta.env.BASE_URL}activities/academic/sem5.JPG`,
    imageAlt: 'Holding my Dean’s List certificate for Semester 5',
    imageFit: 'contain',
  },
  {
    title: 'Dean’s List · Semester 6',
    type: 'Academic Achievement · Dean’s List',
    description: 'Received my Dean’s List certificate for Semester 6.',
    image: `${import.meta.env.BASE_URL}activities/academic/sem6.jpg`,
    imageAlt: 'Holding my Dean’s List certificate for Semester 6',
    imageFit: 'contain',
  },
  {
    title: 'SULAM AI Ethics Awareness Exhibition',
    type: 'Community Project · Treasurer',
    description: 'Supported the SULAM AI Ethics Awareness KIT Exhibition as treasurer.',
    image: `${import.meta.env.BASE_URL}activities/academic/sulam.JPG`,
    imageAlt: 'SULAM AI Ethics Awareness Exhibition team',
  },
  {
    title: 'Leadership Development Facilitator',
    type: 'Volunteer · 2025',
    description: 'Volunteered as a facilitator for Leadership Development Sessions for Co-curricular Unit Leaders at SK Puchong Perdana.',
    image: `${import.meta.env.BASE_URL}activities/fasi/fasilitator.JPG`,
    imageAlt: 'Facilitator team at a school leadership development programme',
  },
  {
    title: 'SUKOL Hockey',
    type: 'Sports · Hockey · 2025',
    description: 'Represented my team as a hockey participant in the SUKOL Program 2025.',
    image: `${import.meta.env.BASE_URL}activities/saf/hockey.jpg`,
    imageAlt: 'My hockey team at SUKOL 2025',
  },
  {
    title: 'SUKOL Netball',
    type: 'Sports · Netball · 2025',
    description: 'Represented my team as a netball participant in the SUKOL Program 2025.',
    image: `${import.meta.env.BASE_URL}activities/saf/netball.JPG`,
    imageAlt: 'My netball team at SUKOL 2025',
  },
]

const skillGroups = [
  {
    title: 'Languages',
    description: 'Programming languages and web foundations',
    items: ['PHP', 'JavaScript', 'C#', 'Java', 'Python', 'SQL', 'C++', 'HTML', 'CSS'],
  },
  {
    title: 'Frameworks',
    description: 'Web, mobile, and conversational application frameworks',
    items: ['Laravel', 'CakePHP', 'ASP.NET', 'Flutter', 'React Native', 'Alpine.js', 'Vue.js', 'Bootstrap', 'Tailwind', 'RASA'],
  },
  {
    title: 'Tools & Platforms',
    description: 'Development, design, data, and collaboration tools',
    items: ['Git', 'GitHub', 'Docker', 'Firebase', 'MySQL', 'SQLite', 'Figma', 'VS Code', 'Android Studio'],
  },
  {
    title: 'Practices',
    description: 'Engineering methods, architecture, and quality',
    items: ['Agile', 'SDLC', 'REST APIs', 'MVC', 'OOP', 'RBAC', 'Unit Testing', 'Functional Testing', 'Code Review'],
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeProjectIndex, setActiveProjectIndex] = useState(0)
  const [isProjectPlaying, setIsProjectPlaying] = useState(true)
  const [activeActivityIndex, setActiveActivityIndex] = useState(0)
  const [isActivityPlaying, setIsActivityPlaying] = useState(true)

  const closeMenu = () => setMenuOpen(false)
  const projectDeck = [
    {
      project: projects[(activeProjectIndex - 1 + projects.length) % projects.length],
      index: (activeProjectIndex - 1 + projects.length) % projects.length,
      position: 'previous',
    },
    { project: projects[activeProjectIndex], index: activeProjectIndex, position: 'active' },
    {
      project: projects[(activeProjectIndex + 1) % projects.length],
      index: (activeProjectIndex + 1) % projects.length,
      position: 'next',
    },
  ]
  const activeActivity = activities[activeActivityIndex]

  useEffect(() => {
    if (!isProjectPlaying) return

    const intervalId = window.setInterval(() => {
      setActiveProjectIndex((index) => (index + 1) % projects.length)
    }, 8000)

    return () => window.clearInterval(intervalId)
  }, [activeProjectIndex, isProjectPlaying])

  useEffect(() => {
    if (!isActivityPlaying) return

    const intervalId = window.setInterval(() => {
      setActiveActivityIndex((index) => (index + 1) % activities.length)
    }, 8000)

    return () => window.clearInterval(intervalId)
  }, [activeActivityIndex, isActivityPlaying])

  const changeActivity = (direction: number) => {
    setActiveActivityIndex((index) => (index + direction + activities.length) % activities.length)
  }

  return (
    <div className="portfolio">
      <header className="topbar">
        <button
          className="menu-button"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Primary navigation">
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#experience" onClick={closeMenu}>Experience</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#education" onClick={closeMenu}>Education</a>
          <a href="#activities" onClick={closeMenu}>Activities</a>
          <a href="#contact" className="nav-contact" onClick={closeMenu}>Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-copy">
            <p className="eyebrow">Computer Science Graduate · Shah Alam, Selangor</p>
            <h1>Nur Alya Natasha</h1>
            <p className="hero-role">Software Developer <span>&amp;</span> Quality-focused Engineer</p>
            <p className="hero-summary">
              I build maintainable web applications, integrate reliable APIs and improve software quality through
              structured testing and thoughtful collaboration.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">View my work</a>
              <a className="button button-secondary" href={`${import.meta.env.BASE_URL}resume/Nur_Alya_Natasha_Resume.pdf`} download>
                Download resume
              </a>
            </div>
          </div>
          <div className="hero-portrait">
            <img src={`${import.meta.env.BASE_URL}profile/profile.jpg`} alt="Portrait of Nur Alya Natasha" />
          </div>
        </section>

        <section className="section" id="about">
          <div className="section-heading">
            <p className="eyebrow">01 · About</p>
            <h2>Engineering with purpose and precision.</h2>
          </div>
          <div className="about-grid">
            <p className="about-lead">
              A fresh Computer Science graduate with hands-on experience across full-stack development,
              API integration and software quality assurance.
            </p>
            <div className="about-details">
              <p>
                My experience spans CakePHP, ASP.NET/C#, Laravel, and React Native. I enjoy turning complex workflows into
                clear, scalable software and working across functions to deliver practical results.
              </p>
              <div className="role-list" aria-label="Career interests">
                <span>Backend</span>
                <span>Frontend</span>
                <span>UI/UX</span>
                <span>Software Testing</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section experience-section" id="experience">
          <div className="section-heading">
            <p className="eyebrow">02 · Experience</p>
            <h2>Professional experience</h2>
          </div>
          <div className="timeline">
            {experience.map((item) => (
              <article className="timeline-item" key={item.company}>
                <div className="timeline-meta">
                  <p>{item.period}</p>
                </div>
                <div className="timeline-content">
                  <h3>{item.role}</h3>
                  <p className="company">{item.company}</p>
                  <ul>
                    {item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="projects">
          <div className="section-heading section-heading-row">
            <div>
              <p className="eyebrow">03 · Projects</p>
              <h2>Featured Projects</h2>
            </div>
          </div>
          <div
            className="project-carousel"
            role="region"
            aria-label="Featured projects"
            aria-roledescription="carousel"
            onFocusCapture={() => setIsProjectPlaying(false)}
            onBlurCapture={(event) => {
              const nextTarget = event.relatedTarget
              if (!(nextTarget instanceof Node) || !event.currentTarget.contains(nextTarget)) {
                setIsProjectPlaying(true)
              }
            }}
          >
            <div className="project-stage" aria-live={isProjectPlaying ? 'off' : 'polite'}>
              {projectDeck.map(({ project, index, position }) => {
                const isActive = position === 'active'

                return (
                  <article
                    className={`project-card project-slide project-slide-${position}`}
                    key={project.title}
                    aria-label={project.title}
                  >
                    <div className="project-visual">
                      <img
                        src={project.image}
                        alt={isActive ? `${project.title} project preview` : ''}
                        onError={(event) => {
                          event.currentTarget.style.display = 'none'
                          event.currentTarget.nextElementSibling?.classList.add('visible')
                        }}
                      />
                      <div className="project-fallback" aria-hidden="true">
                        <span>{project.fallback}</span>
                      </div>
                    </div>
                    <div className="project-content">
                      <p className="project-type">{project.type}</p>
                      <h3>{project.title}</h3>
                      <p>{project.description}</p>
                      <div className="tech-list">
                        {project.stack.map((tech) => <span key={tech}>{tech}</span>)}
                      </div>
                      {'link' in project && (
                        <a className="project-link" href={project.link} target="_blank" rel="noreferrer">
                          Visit live website <span>↗</span>
                        </a>
                      )}
                      {'demoLink' in project && (
                        <a className="project-link" href={project.demoLink} target="_blank" rel="noreferrer">
                          Watch demo video <span>↗</span>
                        </a>
                      )}
                    </div>
                    <button
                      className="project-slide-trigger"
                      type="button"
                      aria-label={`View ${project.title}`}
                      aria-pressed={isActive}
                      onClick={() => setActiveProjectIndex(index)}
                    />
                  </article>
                )
              })}
            </div>
            <div className="activity-dots project-dots" role="group" aria-label="Choose a featured project">
              {projects.map((project, index) => (
                <button
                  key={project.title}
                  type="button"
                  aria-label={`Show ${project.title}`}
                  aria-pressed={activeProjectIndex === index}
                  className={activeProjectIndex === index ? 'active' : ''}
                  onClick={() => setActiveProjectIndex(index)}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="section-heading">
            <p className="eyebrow">04 · Skills</p>
            <h2>Technical toolkit</h2>
            <p className="skills-intro">
              A practical toolkit spanning application development, data, design, and software quality.
            </p>
          </div>
          <div className="skills-grid">
            {skillGroups.map((group, index) => (
              <article className="skill-card" key={group.title}>
                <div className="skill-card-heading">
                  <span className="skill-index">0{index + 1}</span>
                  <div className="skill-heading-copy">
                    <h3>{group.title}</h3>
                    <p>{group.description}</p>
                  </div>
                  <span className="skill-count">{String(group.items.length).padStart(2, '0')} SKILLS</span>
                </div>
                <ul>
                  {group.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="section education-section" id="education">
          <div className="section-heading">
            <p className="eyebrow">05 · Education & Recognition</p>
            <h2>Academic foundation</h2>
          </div>
          <div className="education-grid">
            <article>
              <p className="degree-period">April 2024 – July 2026</p>
              <h3>Bachelor of Computer Science (Hons.)</h3>
              <p className="company">Netcentric Computing · Universiti Teknologi MARA, Shah Alam</p>
              <p>CGPA: 3.71 · Dean’s List, Semesters 3–5</p>
            </article>
            <article>
              <p className="degree-period">October 2021 – March 2024</p>
              <h3>Diploma of Computer Science</h3>
              <p className="company">Universiti Teknologi MARA, Segamat</p>
              <p>CGPA: 3.79 · Dean’s List, Semesters 1–6 · Vice-Chancellor’s Award · MUET Band 3.5</p>
            </article>
          </div>
          <div className="recognition">
            <p>Recognition & participation</p>
            <ul>
              <li>Treasurer, SULAM AI Ethics Awareness Exhibition</li>
              <li>Leadership facilitator, Co-curricular Unit Leaders</li>
              <li>Hockey and netball participant, SUKOL 2025</li>
              <li>Cybersecurity, cyber law, digital forensics and IoT certifications</li>
            </ul>
          </div>
        </section>

        <section className="section activities-section" id="activities">
          <div className="section-heading">
            <p className="eyebrow">06 · Activities & Presentations</p>
            <h2>Beyond the screen</h2>
          </div>
          <div
            className="activity-carousel"
            role="region"
            aria-label="Activities and presentations"
            aria-roledescription="carousel"
            onFocusCapture={() => setIsActivityPlaying(false)}
          >
            <div className="activity-copy" aria-live={isActivityPlaying ? 'off' : 'polite'}>
              <p className="project-type">{activeActivity.type}</p>
              <h3>{activeActivity.title}</h3>
              <p>{activeActivity.description}</p>
            </div>
            <div className={`activity-media${activeActivity.imageFit === 'contain' ? ' activity-media-contain' : ''}`}>
              {activeActivity.videoId ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${activeActivity.videoId}?rel=0`}
                  title={activeActivity.videoTitle ?? activeActivity.title}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              ) : activeActivity.image ? (
                <img
                  src={activeActivity.image}
                  alt={activeActivity.imageAlt ?? activeActivity.title}
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                <div className="activity-placeholder">
                  <span>{activeActivity.type}</span>
                  <strong>{activeActivity.title}</strong>
                </div>
              )}
            </div>
            <div className="activity-navigation">
              <button type="button" aria-label="Previous activity" onClick={() => changeActivity(-1)}>
                ←
              </button>
              <div className="activity-pagination">
                <div className="activity-dots" role="group" aria-label="Choose an activity">
                  {activities.map((activity, index) => (
                    <button
                      key={activity.title}
                      type="button"
                      aria-label={`Show ${activity.title}`}
                      aria-pressed={activeActivityIndex === index}
                      className={activeActivityIndex === index ? 'active' : ''}
                      onClick={() => setActiveActivityIndex(index)}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  className="activity-rotation-toggle"
                  aria-label={isActivityPlaying ? 'Pause automatic slide rotation' : 'Resume automatic slide rotation'}
                  aria-pressed={isActivityPlaying}
                  onClick={() => setIsActivityPlaying((playing) => !playing)}
                >
                  {isActivityPlaying ? 'Pause' : 'Play'}
                </button>
              </div>
              <button type="button" aria-label="Next activity" onClick={() => changeActivity(1)}>
                →
              </button>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div>
            <p className="eyebrow">07 · Contact</p>
            <h2>Let’s build something meaningful.</h2>
          </div>
          <div className="contact-actions">
            <a className="contact-email" href="mailto:alyanatasha743@gmail.com">alyanatasha743@gmail.com</a>
            <a className="contact-link" href="https://www.linkedin.com/in/nur-alya-natasha-1a8b3a184/" target="_blank" rel="noreferrer">
              LinkedIn profile <span>↗</span>
            </a>
          </div>
        </section>
      </main>

      <footer>
        <p>© 2026 Nur Alya Natasha</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  )
}

export default App

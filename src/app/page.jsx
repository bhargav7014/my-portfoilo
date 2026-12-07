"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useMotionValue } from "framer-motion"
import { ArrowOutward, GitHub, LinkedIn, Email, WhatsApp, Call } from "@mui/icons-material"
import { EXPERIENCE } from "../data/portfolio"
import { CONTACT_INFO } from "../data/services"
import styles from "./page.module.css"

const GITHUB = "https://github.com/bhargav7014"
const LINKEDIN = "https://linkedin.com/in/bhargav-hj-b0a9b7283"
const EMAIL = "bhargavhj7@gmail.com"

const skills = [
  { title: "LANGUAGES", number: "01", items: ["JavaScript", "TypeScript", "SQL"], className: "languages" },
  { title: "WEB", number: "02", items: ["React.js", "Next.js", "HTML5", "CSS3"], className: "web" },
  { title: "MOBILE", number: "03", items: ["React Native", "Expo"], className: "mobile" },
  { title: "BACKEND", number: "04", items: ["Node.js", "Express.js", "REST APIs"], className: "backend" },
  { title: "DATA", number: "05", items: ["MongoDB", "Realm", "Firebase", "AsyncStorage", "Zustand", "Context API"], className: "data" },
  { title: "DEVOPS & TOOLS", number: "06", items: ["Git", "GitHub", "GitHub Actions", "VS Code", "Android Studio", "Postman", "Figma"], className: "devops" },
]

const workProjects = [
  {
    number: "01",
    type: "MOBILE / BLE / IoT",
    title: "BLE Power",
    text: "Bluetooth Low Energy device communication, pairing, and device-management flows with reliable local persistence and Redis caching.",
    tags: ["Realm", "Zustand", "Redis", "GitHub Actions"],
    href: GITHUB,
  },
  {
    number: "02",
    type: "MOBILE / CONNECTED HEALTH",
    title: "LIV App",
    text: "Connected-device mobile application featuring device link/unlink workflows, Sleep and Activity tracking modules, and REST API integration.",
    tags: ["React Native", "BLE", "Realm", "Zustand", "REST APIs"],
    href: GITHUB,
  },
  {
    number: "03",
    type: "WEB / FULL-STACK",
    title: "Company Website",
    text: "Responsive company web platform with interactive UI components, mobile-first navigation, and integrated contact form workflows.",
    tags: ["Next.js", "React", "Material UI"],
    href: GITHUB,
  },
]

const personalProjects = [
  {
    number: "01",
    type: "AI / WEB",
    title: "AI Resume Analyzer",
    text: "React application with an Express backend for AI-assisted resume analysis, ATS-focused feedback, and PDF/DOCX document processing.",
    tags: ["React", "Express", "Google AI", "PDF/DOCX"],
    href: GITHUB + "/ai-resume",
  },
  {
    number: "02",
    type: "AI / ANDROID",
    title: "Indian AI Recipes — Android App",
    text: "AI-powered Indian recipe companion built with React Native and Expo, featuring recipe discovery, AI Kitchen, favourites, chat history, and offline connectivity handling.",
    tags: ["React Native", "Expo", "Google AI", "Perplexity", "Groq"],
    href: GITHUB + "/Bharat-ai-recipe-app",
    downloadUrl: "https://expo.dev/artifacts/eas/0EgktOD1Ks5D5iwbDZxwHug-X52msopF5zd2Rgk7HoE.apk",
  },
  {
    number: "03",
    type: "BACKEND / AI / POSTGRES",
    title: "Indian AI Recipes — Backend",
    text: "Express.js REST API with Supabase PostgreSQL for recipe management, search, favourites, and AI-powered recipe generation.",
    tags: ["Express.js", "Supabase PostgreSQL", "Groq", "Perplexity"],
    href: GITHUB + "/indian-recipe-app-backend",
  },
  {
    number: "04",
    type: "3D / WEB",
    title: "Ancient Dragon",
    text: "Immersive web experience featuring interactive 3D and canvas effects, constellation lore, scroll-driven visuals, animations, and responsive layouts.",
    tags: ["3D Visuals", "Canvas", "Scroll Animation"],
    href: "https://ancient-dragon.vercel.app/",
  },
  {
    number: "05",
    type: "WEB / REACT",
    title: "Weather App",
    text: "Modern React weather application built with Vite, delivering clean forecast cards and responsive real-time weather lookup.",
    tags: ["React", "Vite", "Weather API"],
    href: GITHUB + "/WeatherApp",
  },
  {
    number: "06",
    type: "IoT / BACKEND / REAL-TIME",
    title: "IoT Device Monitoring Platform",
    inDevelopment: true,
    text: "Full-stack IoT platform currently under active development for device registration, live telemetry ingestion, historical data, and threshold alerts.",
    tags: ["Node.js", "TypeScript", "Express.js", "MongoDB", "Redis", "Socket.IO", "Docker"],
    privateProject: true,
  },
]

function SkillCard({ skill }) {
  return (
    <motion.article
      className={`${styles.skillCard} ${styles[skill.className]}`}
      whileHover={{ y: -5, borderColor: "rgba(246,194,72,.8)" }}
      transition={{ duration: 0.25 }}
    >
      <h3>{skill.title}</h3>
      <span className={styles.cardRule} />
      <ul>
        {skill.items.map(item => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <footer>
        <small>{skill.number}</small>
        <ArrowOutward fontSize="inherit" />
      </footer>
    </motion.article>
  )
}

export default function Portfolio() {
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState(false)
  const [recipeDownloadBusy, setRecipeDownloadBusy] = useState(false)
  const recipeDownloadTimer = useRef(null)
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" })
  const [formState, setFormState] = useState({ status: "idle", message: "" })
  const pctRef = useRef(null)
  const scrollProgress = useMotionValue(0)

  useEffect(() => {
    let ticking = false
    let lastScrolled = false

    const s = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY
          const max = document.documentElement.scrollHeight - window.innerHeight
          const v = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0
          scrollProgress.set(v)

          if (pctRef.current) {
            pctRef.current.textContent = `${String(Math.round(v * 100)).padStart(3, "0")}%`
          }

          const isPast = scrollY > 40
          if (isPast !== lastScrolled) {
            lastScrolled = isPast
            setScrolled(isPast)
          }

          ticking = false
        })
        ticking = true
      }
    }

    s()
    window.addEventListener("scroll", s, { passive: true })
    return () => window.removeEventListener("scroll", s)
  }, [scrollProgress])

  const navigate = (id) => {
    setMenu(false)
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  const handleFormSubmit = async (e) => {
    e.preventDefault()
    setFormState({ status: "submitting", message: "" })

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })
      const data = await res.json()

      if (!res.ok || !data.ok) {
        setFormState({
          status: "error",
          message: data.error || "Could not send your message. Please email or WhatsApp directly.",
        })
        return
      }

      setForm({ name: "", email: "", subject: "", message: "" })
      setFormState({
        status: "success",
        message: "Thanks! Your message has been sent. I will get back to you shortly.",
      })
    } catch {
      setFormState({
        status: "error",
        message: "Network error. Please reach out directly via email or WhatsApp below.",
      })
    }
  }

  return (
    <main className={styles.page}>
      <video
        className={styles.galaxyVideo}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        aria-hidden="true"
      >
        <source src="/galaxy-bg.mp4" type="video/mp4" />
      </video>
      <div className={styles.galaxyOverlay} aria-hidden="true" />
      <div className={styles.grain} aria-hidden="true" />

      {/* ── Navigation (Zero re-renders on scroll) ── */}
      <header className={scrolled ? `${styles.nav} ${styles.navOn}` : styles.nav}>
        <a className={styles.logo} href="#top" onClick={(e) => { e.preventDefault(); navigate("top") }}>
          BH<span>.</span>
        </a>
        <nav className={menu ? styles.mobileNav : styles.navLinks}>
          {[["HOME", "top"], ["ABOUT", "about"], ["STACK", "skills"], ["EXPERIENCE", "projects"], ["PERSONAL", "personal"], ["CONTACT", "contact"]].map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={(e) => { e.preventDefault(); navigate(id) }}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className={styles.navRight}>
          <a href="#contact" onClick={(e) => { e.preventDefault(); navigate("contact") }}>
            LET&apos;S TALK <ArrowOutward fontSize="inherit" />
          </a>
          <button onClick={() => setMenu(!menu)} aria-label="Toggle navigation">
            <i /><i />
          </button>
        </div>
      </header>

      {/* ── Hero ── */}
      <section id="top" className={styles.hero}>
        <div className={styles.vignette} />
        <div className={styles.heroMeta}>01 — FULL STACK / MOBILE / IoT</div>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>BHARGAV HJ · DEVELOPER</p>
          <h1>Building<br /><em>digital</em><br />experiences.</h1>
          <p>Full Stack Developer building web and cross-platform mobile products with React, Next.js, React Native, TypeScript, Node.js and IoT/BLE integrations.</p>
          <div className={styles.actions}>
            <a className={styles.primary} href="#projects" onClick={(e) => { e.preventDefault(); navigate("projects") }}>
              EXPLORE WORK <ArrowOutward fontSize="inherit" />
            </a>
            <a className={styles.ghost} href={GITHUB} target="_blank" rel="noreferrer">
              GITHUB <GitHub fontSize="inherit" />
            </a>
          </div>
        </div>
        <div className={styles.heroSide}>SCROLL TO EXPLORE <i /></div>
        <div className={styles.heroFoot}>
          <span>BASED IN BANGALORE, INDIA</span>
          <span>FULL STACK · MOBILE · IoT</span>
          <span ref={pctRef}>000%</span>
        </div>
      </section>

      {/* ── Retaining All Existing Rest of the Portfolio ── */}
      <section id="about" className={`${styles.section} ${styles.about}`}>
        <span className={styles.sectionNo}>02</span>
        <div>
          <p className={styles.eyebrow}>A DEVELOPER WHO LIKES SYSTEMS</p>
          <h2>I turn ideas into <em>working products.</em></h2>
        </div>
        <p className={styles.aboutCopy}>
          I build thoughtful, scalable experiences across the web, mobile and connected devices. From the first line of code to the final interaction, I care about clarity, performance and the details that make software feel effortless.
        </p>
      </section>

      <section id="skills" className={styles.skillsSection}>
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}>03 — TOOLKIT</p>
            <h2>The stack behind<br /><em>the work.</em></h2>
          </div>
          <p>Technology is a tool. The right combination makes the impossible feel simple.</p>
        </div>
        <div className={styles.skillMap}>
          <div className={styles.skillCore}>
            <b>BH</b>
            <span>FULL STACK</span>
            <small>BUILD · INNOVATE · DEPLOY</small>
          </div>
          <svg className={styles.mapLines} viewBox="0 0 1200 600" preserveAspectRatio="none" aria-hidden="true">
            <circle cx="600" cy="300" r="145" />
            <circle cx="600" cy="300" r="205" />
            <path d="M250 135 L470 260 M520 25 L560 160 M950 140 L730 260 M250 470 L470 340 M820 475 L710 350 M1150 300 L760 300" />
          </svg>
          {skills.map(skill => (
            <SkillCard key={skill.title} skill={skill} />
          ))}
        </div>
      </section>

      <section id="projects" className={`${styles.section} ${styles.projects}`}>
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}>04 — PROFESSIONAL EXPERIENCE</p>
            <h2>Work I&apos;ve<br /><em>contributed to.</em></h2>
          </div>
          <p>Selected product and engineering work from my role at Skoegle IoT Innovations.</p>
        </div>

        <div className={styles.experienceTimeline}>
          <div className={styles.experienceTop}>
            <div>
              <h3>{EXPERIENCE.company}</h3>
              <p className={styles.experienceLocation}>Bengaluru, India · Full-Stack, Mobile &amp; IoT</p>
            </div>
            <span className={styles.experienceTag}>PROFESSIONAL TIMELINE</span>
          </div>

          <div className={styles.timelineRoles}>
            {EXPERIENCE.roles.map((role) => (
              <div key={role.title} className={styles.timelineRole}>
                <span className={role.current ? styles.timelineDotActive : styles.timelineDot} />
                <div>
                  <strong>{role.title}</strong>
                  <small>{role.period}</small>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.contributionsBlock}>
            <p className={styles.eyebrow}>KEY CONTRIBUTIONS</p>
            <ul className={styles.contributionsList}>
              {EXPERIENCE.contributions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <p className={styles.subSectionLabel}>PROFESSIONAL PROJECTS</p>
        <div className={styles.projectGrid}>
          {workProjects.map((project, index) => (
            <motion.article
              key={project.number}
              className={styles.projectCard}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className={styles.projectTop}>
                <span>{project.number}</span>
                <ArrowOutward fontSize="small" />
              </div>
              <p className={styles.eyebrow}>{project.type}</p>
              <h3>{project.title}</h3>
              <p className={styles.projectDescription}>{project.text}</p>
              <div className={styles.techTags}>
                {project.tags.map((tag) => (
                  <span key={tag} className={styles.techTag}>{tag}</span>
                ))}
              </div>
              <div className={styles.projectActions}>
                {project.href ? (
                  <a href={project.href} target="_blank" rel="noreferrer">
                    VIEW PROJECT <ArrowOutward fontSize="inherit" />
                  </a>
                ) : project.privateProject ? (
                  <span className={styles.privateProjectLabel}>PRIVATE REPOSITORY</span>
                ) : null}
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="personal" className={`${styles.section} ${styles.projects} ${styles.personalProjects}`}>
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}>05 — PERSONAL PROJECTS</p>
            <h2>Built on my<br /><em>own initiative.</em></h2>
          </div>
          <p>Independent builds where I explore ideas, experiment with technologies and take products from concept to implementation.</p>
        </div>
        <div className={styles.projectGrid}>
          {personalProjects.map((project, index) => (
            <motion.article
              key={project.number}
              className={styles.projectCard}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className={styles.projectTop}>
                <span>{project.number}</span>
                {project.inDevelopment ? (
                  <span className={styles.inDevBadge}>IN DEVELOPMENT</span>
                ) : (
                  <ArrowOutward fontSize="small" />
                )}
              </div>
              <p className={styles.eyebrow}>{project.type}</p>
              <h3>{project.title}</h3>
              <p className={styles.projectDescription}>{project.text}</p>
              <div className={styles.techTags}>
                {project.tags.map((tag) => (
                  <span key={tag} className={styles.techTag}>{tag}</span>
                ))}
              </div>
              <div className={styles.projectActions}>
                {project.href ? (
                  <a href={project.href} target="_blank" rel="noreferrer">
                    VIEW PROJECT <ArrowOutward fontSize="inherit" />
                  </a>
                ) : project.privateProject ? (
                  <span className={styles.privateProjectLabel}>PRIVATE REPOSITORY</span>
                ) : null}
                {project.downloadUrl && (
                  <a
                    className={recipeDownloadBusy ? styles.downloadDisabled : styles.downloadButton}
                    href={project.downloadUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-disabled={recipeDownloadBusy}
                    onClick={(event) => {
                      if (recipeDownloadBusy) {
                        event.preventDefault()
                        return
                      }
                      setRecipeDownloadBusy(true)
                      recipeDownloadTimer.current = setTimeout(() => setRecipeDownloadBusy(false), 3000)
                    }}
                  >
                    {recipeDownloadBusy ? "PLEASE WAIT..." : "DOWNLOAD APK"}
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="contact" className={styles.contact}>
        <p className={styles.eyebrow}>06 — CONTACT</p>
        <h2>Let&apos;s build something<br /><em>worth remembering.</em></h2>
        <div className={styles.contactGrid}>
          <form className={styles.contactForm} onSubmit={handleFormSubmit} noValidate>
            <div className={styles.fieldRow}>
              <div className={styles.field}>
                <label htmlFor="contact-name">Name *</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div className={styles.field}>
                <label htmlFor="contact-email">Email *</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
            </div>
            <div className={styles.field}>
              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                placeholder="Role, project, or collaboration..."
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
              />
            </div>
            <div className={styles.field}>
              <label htmlFor="contact-message">Message *</label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                placeholder="Tell me about what you are building..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
            </div>
            <button
              type="submit"
              className={styles.contactButton}
              disabled={formState.status === "submitting"}
            >
              {formState.status === "submitting" ? "SENDING..." : "SEND MESSAGE"} <ArrowOutward fontSize="small" />
            </button>
            {formState.message && (
              <p
                className={formState.status === "success" ? styles.formSuccess : styles.formError}
                role="status"
                aria-live="polite"
              >
                {formState.message}
              </p>
            )}
          </form>

          <div className={styles.directContact}>
            <p className={styles.eyebrow}>DIRECT CHANNELS</p>
            <a className={styles.directBtnPrimary} href={`mailto:${EMAIL}`}>
              <Email fontSize="small" /> {EMAIL}
            </a>
            <a className={styles.directBtn} href={CONTACT_INFO.whatsappHref} target="_blank" rel="noreferrer">
              <WhatsApp fontSize="small" /> WhatsApp me
            </a>
            <a className={styles.directBtn} href={CONTACT_INFO.phoneHref}>
              <Call fontSize="small" /> {CONTACT_INFO.phoneDisplay}
            </a>
            <a className={styles.directBtn} href={LINKEDIN} target="_blank" rel="noreferrer">
              <LinkedIn fontSize="small" /> LinkedIn
            </a>
            <a className={styles.directBtn} href={GITHUB} target="_blank" rel="noreferrer">
              <GitHub fontSize="small" /> GitHub
            </a>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <span>© {new Date().getFullYear()} BHARGAV HJ</span>
        <span>FULL STACK · MOBILE · IoT · +91 8310320913</span>
        <div>
          <a href={GITHUB} target="_blank" rel="noreferrer"><GitHub fontSize="small" /></a>
          <a href={LINKEDIN} target="_blank" rel="noreferrer"><LinkedIn fontSize="small" /></a>
          <a href={`mailto:${EMAIL}`}><Email fontSize="small" /></a>
        </div>
      </footer>
    </main>
  )
}

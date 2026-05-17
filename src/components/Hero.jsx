import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { Mail, MapPin, ArrowDown, Download } from 'lucide-react'
import { FiGithub as Github, FiLinkedin as Linkedin } from 'react-icons/fi'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero" id="home">
      {/* Animated background grid */}
      <div className="hero__grid" />
      {/* Glow orbs */}
      <div className="hero__orb hero__orb--1" />
      <div className="hero__orb hero__orb--2" />
      <div className="hero__orb hero__orb--3" />

      <div className="hero__content">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div className="hero__badge">
            <span className="badge-dot" />
            <span>Available for opportunities</span>
          </div>
        </motion.div>

        <motion.h1
          className="hero__name"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
        >
          Ishwar<br />
          <span className="gradient-text">Kafle</span>
        </motion.h1>

        <motion.div
          className="hero__type"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <span className="type-prefix">I build </span>
          <TypeAnimation
            sequence={[
              'stunning web apps.', 2000,
              'ML solutions.', 2000,
              'AI automations.', 2000,
              'open source tools.', 2000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
            className="type-text"
          />
        </motion.div>

        <motion.p
          className="hero__desc"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75 }}
        >
          Full-Stack Developer & AI/ML enthusiast from Nepal. I craft commercial-grade web applications and explore the frontiers of machine learning and AI automation.
        </motion.p>

        <motion.div
          className="hero__meta"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          <span className="meta-item"><MapPin size={14} /> New Thimi, Bhaktapur, Nepal</span>
          <span className="meta-item"><Mail size={14} /> ishwarkafle5@gmail.com</span>
        </motion.div>

        <motion.div
          className="hero__actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
        >
          <button className="btn btn-primary" onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
            View My Work <ArrowDown size={16} />
          </button>
          <a
            href="mailto:ishwarkafle5@gmail.com"
            className="btn btn-outline"
          >
            <Mail size={16} /> Get In Touch
          </a>
        </motion.div>

        <motion.div
          className="hero__socials"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.15 }}
        >
          <a href="https://github.com/Ishwarkafle" target="_blank" rel="noopener noreferrer" className="hero-social">
            <Github size={20} /> <span>GitHub</span>
          </a>
          <a href="https://linkedin.com/in/ishwar-kafle-20788730b" target="_blank" rel="noopener noreferrer" className="hero-social">
            <Linkedin size={20} /> <span>LinkedIn</span>
          </a>
        </motion.div>
      </div>

      <motion.div
        className="hero__scroll-hint"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
      >
        <div className="scroll-line" />
        <span>scroll</span>
      </motion.div>

      {/* Floating code badge */}
      <motion.div
        className="hero__code-card"
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.9, duration: 0.7 }}
      >
        <div className="code-card-dots">
          <span /><span /><span />
        </div>
        <pre className="code-snippet">{`const ishwar = {
  role: "Full-Stack Dev",
  stack: ["React", "Python", "JS"],
  passion: "AI/ML + WebApps",
  status: "🟢 open to work"
}`}</pre>
      </motion.div>
    </section>
  )
}

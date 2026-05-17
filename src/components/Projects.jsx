import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ExternalLink, CheckCircle, Clock, Globe } from 'lucide-react'
import { FiGithub as Github } from 'react-icons/fi'
import './Projects.css'

const projects = [
  {
    id: 'ericas',
    title: "Erica's Education Consultancy",
    status: 'sold',
    statusLabel: 'Deployed & Sold',
    url: 'https://ericasedu.com',
    tags: ['React.js', 'JavaScript', 'CSS'],
    tagType: 'cyan',
    description: "Designed and developed a full-stack consultancy web platform now live at ericasedu.com. Built with React.js featuring a clean UI for student inquiries, course listings, and consultation booking.",
    highlights: [
      'Full-stack consultancy platform live on the internet',
      'Built with React.js — clean, responsive UI',
      'Successfully sold to a client — real commercial delivery',
    ],
    gradient: 'linear-gradient(135deg, rgba(0,212,255,0.12), rgba(124,58,237,0.08))',
    borderGlow: 'rgba(0,212,255,0.25)',
  },
  {
    id: 'ml-project',
    title: 'ML Project — Price / Text Predictor',
    status: 'wip',
    statusLabel: 'In Progress',
    tags: ['Python', 'Scikit-learn', 'Pandas', 'NumPy'],
    tagType: 'purple',
    description: "Building a supervised learning model for price prediction or text classification as part of an in-depth AI/ML skill development journey.",
    highlights: [
      'Supervised learning with Scikit-learn pipeline',
      'Data preprocessing & feature engineering',
      'Model evaluation & hyperparameter tuning',
    ],
    gradient: 'linear-gradient(135deg, rgba(124,58,237,0.1), rgba(6,255,165,0.05))',
    borderGlow: 'rgba(124,58,237,0.3)',
  },
]

const statusMeta = {
  sold: { icon: <CheckCircle size={13}/>, color: 'green', label: 'Deployed & Sold' },
  wip: { icon: <Clock size={13}/>, color: 'yellow', label: 'In Progress' },
}

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="projects" className="section">
      <div className="divider" style={{ marginBottom: 80 }} />
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <div className="section-label">Projects</div>
        <h2 className="section-title">Things I've <span className="gradient-text">Built</span></h2>
        <p style={{ color: 'var(--muted)', maxWidth: 520, marginBottom: 52, fontSize: '0.95rem' }}>
          From commercial deployments to ongoing explorations — each project is a step forward.
        </p>
      </motion.div>

      <div className="projects-list">
        {projects.map((p, i) => {
          const meta = statusMeta[p.status]
          return (
            <motion.div
              key={p.id}
              className="project-card card"
              style={{ '--glow': p.borderGlow, background: `var(--surface)` }}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.2, duration: 0.6 }}
              whileHover={{ borderColor: p.borderGlow }}
            >
              <div className="project-card__bg" style={{ background: p.gradient }} />

              <div className="project-card__header">
                <div>
                  <span className={`status-badge status-badge--${meta.color}`}>
                    {meta.icon} {meta.label}
                  </span>
                  <h3 className="project-title">{p.title}</h3>
                </div>
                <div className="project-links">
                  {p.url && (
                    <a href={p.url} target="_blank" rel="noopener noreferrer" className="proj-link" title="Live site">
                      <Globe size={18}/> <span>Live</span>
                    </a>
                  )}
                  <a href="https://github.com/Ishwarkafle" target="_blank" rel="noopener noreferrer" className="proj-link" title="GitHub">
                    <Github size={18}/>
                  </a>
                </div>
              </div>

              <p className="project-desc">{p.description}</p>

              <ul className="project-highlights">
                {p.highlights.map((h) => (
                  <li key={h}><CheckCircle size={13}/> {h}</li>
                ))}
              </ul>

              <div className="project-tags">
                {p.tags.map((t) => (
                  <span key={t} className={`tag ${p.tagType === 'purple' ? 'tag-purple' : ''}`}>{t}</span>
                ))}
              </div>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { GraduationCap, Calendar, MapPin, Code2, Cpu, Wrench } from 'lucide-react'
import './Skills.css'

const skillGroups = [
  {
    icon: <Code2 size={20} />,
    label: 'Languages & Frontend',
    color: 'cyan',
    skills: [
      { name: 'Python', level: 80 },
      { name: 'JavaScript', level: 75 },
      { name: 'React.js', level: 78 },
      { name: 'Java', level: 60 },
      { name: 'R', level: 55 },
      { name: 'HTML / CSS', level: 90 },
    ]
  },
  {
    icon: <Cpu size={20} />,
    label: 'Data & ML',
    color: 'purple',
    skills: [
      { name: 'NumPy / Pandas', level: 72 },
      { name: 'Matplotlib / Seaborn', level: 68 },
      { name: 'Scikit-learn', level: 50 },
      { name: 'Supervised Learning', level: 60 },
      { name: 'Unsupervised Learning', level: 45 },
    ]
  },
  {
    icon: <Wrench size={20} />,
    label: 'Tools & Platforms',
    color: 'green',
    skills: [
      { name: 'Git / GitHub', level: 82 },
      { name: 'n8n AI Automation', level: 65 },
      { name: 'Jupyter Notebook', level: 75 },
    ]
  }
]

function SkillBar({ name, level, color, delay }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  return (
    <div ref={ref} className="skill-item">
      <div className="skill-header">
        <span className="skill-name">{name}</span>
        <span className={`skill-pct skill-pct--${color}`}>{level}%</span>
      </div>
      <div className="skill-track">
        <motion.div
          className={`skill-fill skill-fill--${color}`}
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ duration: 1, delay: delay * 0.12, ease: 'easeOut' }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="section skills-section">
      {/* Education block */}
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="edu-block card"
      >
        <div className="edu-icon"><GraduationCap size={28} /></div>
        <div>
          <div className="section-label">Education</div>
          <h3 className="edu-title">Bachelor's in Computer Science / IT</h3>
          <p className="edu-school">Techspire College</p>
          <div className="edu-meta">
            <span><MapPin size={13} /> Bhaktapur, Nepal</span>
            <span><Calendar size={13} /> Expected 2026</span>
          </div>
        </div>
      </motion.div>

      <div style={{ height: 64 }} />

      <div className="section-label">Technical Skills</div>
      <h2 className="section-title">My <span className="gradient-text">Arsenal</span></h2>
      <p style={{ color: 'var(--muted)', maxWidth: 520, marginBottom: 48, fontSize: '0.95rem' }}>
        A constantly evolving toolkit spanning full-stack development, data science, and AI/ML.
      </p>

      <div className="skills-grid">
        {skillGroups.map((group, gi) => (
          <motion.div
            key={group.label}
            className="card skill-group"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: gi * 0.15, duration: 0.6 }}
          >
            <div className={`skill-group-header skill-group-header--${group.color}`}>
              {group.icon}
              <span>{group.label}</span>
            </div>
            <div className="skill-bars">
              {group.skills.map((s, i) => (
                <SkillBar key={s.name} {...s} color={group.color} delay={i + gi * 2} />
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

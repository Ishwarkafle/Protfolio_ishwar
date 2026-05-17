import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Trophy, Heart, Zap } from 'lucide-react'
import './Achievements.css'

const achievements = [
  {
    icon: <Trophy size={24} />,
    year: '2024',
    title: 'Hackathon — Frontend Track',
    org: 'Techspire College',
    desc: 'Competed in a college-level hackathon and received a participation certificate. Developed a frontend application under time pressure, showcasing rapid prototyping and team collaboration.',
    color: 'yellow',
    tags: ['Frontend Dev', 'Rapid Prototyping', 'Team Work'],
  },
]

const interests = [
  { label: 'AI Agents', color: 'cyan' },
  { label: 'Machine Learning', color: 'purple' },
  { label: 'Full-Stack Web Dev', color: 'cyan' },
  { label: 'AI Automation (n8n)', color: 'green' },
  { label: 'Open Source', color: 'green' },
  { label: 'Python Ecosystem', color: 'purple' },
]

export default function Achievements() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="achievements" className="section">
      <div className="divider" style={{ marginBottom: 80 }} />
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <div className="section-label">Achievements</div>
        <h2 className="section-title">Wins & <span className="gradient-text-green">Interests</span></h2>
      </motion.div>

      <div className="achievements-layout">
        <div className="achievements-list">
          {achievements.map((a, i) => (
            <motion.div
              key={a.title}
              className={`achievement-card card achievement-card--${a.color}`}
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.15, duration: 0.6 }}
            >
              <div className={`ach-icon ach-icon--${a.color}`}>{a.icon}</div>
              <div>
                <div className="ach-year">{a.year}</div>
                <h3 className="ach-title">{a.title}</h3>
                <div className="ach-org">{a.org}</div>
                <p className="ach-desc">{a.desc}</p>
                <div className="project-tags" style={{ marginTop: 12 }}>
                  {a.tags.map(t => <span key={t} className="tag">{t}</span>)}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="interests-block card"
          initial={{ opacity: 0, x: 30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <div className="interests-header">
            <Heart size={20} style={{ color: '#f472b6' }} />
            <span>What I'm Passionate About</span>
          </div>
          <div className="interests-grid">
            {interests.map((it, i) => (
              <motion.div
                key={it.label}
                className={`interest-chip interest-chip--${it.color}`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.4 + i * 0.07 }}
                whileHover={{ scale: 1.05 }}
              >
                <Zap size={12} />
                {it.label}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

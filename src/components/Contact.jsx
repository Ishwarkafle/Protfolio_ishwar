import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Mail, Phone, MapPin, Send, Copy, Check } from 'lucide-react'
import { FiGithub as Github, FiLinkedin as Linkedin } from 'react-icons/fi'
import './Contact.css'

const contacts = [
  { icon: <Mail size={18}/>, label: 'Email', value: 'ishwarkafle5@gmail.com', href: 'mailto:ishwarkafle5@gmail.com' },
  { icon: <Phone size={18}/>, label: 'Phone', value: '9818847845', href: 'tel:9818847845' },
  { icon: <Github size={18}/>, label: 'GitHub', value: 'github.com/Ishwarkafle', href: 'https://github.com/Ishwarkafle' },
  { icon: <Linkedin size={18}/>, label: 'LinkedIn', value: 'ishwar-kafle', href: 'https://linkedin.com/in/ishwar-kafle-20788730b' },
  { icon: <MapPin size={18}/>, label: 'Location', value: 'New Thimi, Bhaktapur, Nepal', href: null },
]

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [copied, setCopied] = useState(false)

  const copyEmail = () => {
    navigator.clipboard.writeText('ishwarkafle5@gmail.com')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="contact" className="section">
      <div className="divider" style={{ marginBottom: 80 }} />
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="contact-cta"
      >
        <div className="section-label">Contact</div>
        <h2 className="section-title">Let's <span className="gradient-text">Connect</span></h2>
        <p className="contact-tagline">
          Open to internships, freelance projects, and collaboration. <br/>
          Drop a message — I'll get back to you quickly.
        </p>

        <div className="contact-email-hero">
          <span className="email-text">ishwarkafle5@gmail.com</span>
          <button className="copy-btn" onClick={copyEmail}>
            {copied ? <><Check size={14}/> Copied!</> : <><Copy size={14}/> Copy</>}
          </button>
        </div>

        <a href="mailto:ishwarkafle5@gmail.com" className="btn btn-primary contact-main-btn">
          <Send size={16} /> Send Email
        </a>
      </motion.div>

      <motion.div
        className="contact-cards"
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.25, duration: 0.6 }}
      >
        {contacts.map((c, i) => (
          <motion.div
            key={c.label}
            className="contact-item card"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 + i * 0.07 }}
          >
            <div className="ci-icon">{c.icon}</div>
            <div>
              <div className="ci-label">{c.label}</div>
              {c.href ? (
                <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="ci-value">{c.value}</a>
              ) : (
                <span className="ci-value ci-value--plain">{c.value}</span>
              )}
            </div>
          </motion.div>
        ))}
      </motion.div>

      <footer className="footer">
        <div className="footer-line" />
        <p>
          <span className="footer-name">Ishwar Kafle</span>
          {' '}&mdash; Built with React & ❤️ from Nepal
        </p>
        <p className="footer-copy">© {new Date().getFullYear()} All rights reserved.</p>
      </footer>
    </section>
  )
}

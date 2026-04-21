import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiMapPin, FiCalendar, FiCode, FiTarget, FiUsers, FiUser, FiMail, FiGlobe } from 'react-icons/fi'
import { personal } from '../data'
import './About.css'

const highlights = [
  { icon: <FiCalendar />, label: 'Experience', value: `${personal.yearsExp} Years` },
  { icon: <FiCode />, label: 'Projects Done', value: '15+' },
  { icon: <FiUsers />, label: 'Happy Clients', value: '10+' },
]

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="section about" id="about" ref={ref}>
      <div className="about__blob" />
      <div className="container">
        <div className="about__grid">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="about__text card">
              <div className="about__paragraphs">
                {personal.about.split('\n\n').map((para, i) => (
                  <p key={i} className="about__para">{para}</p>
                ))}
              </div>
              <a className="btn btn-primary" href={personal.resume} download style={{ marginTop: 24, alignSelf: 'flex-start' }}>
                Download Resume
              </a>
            </div>
          </motion.div>

          {/* Right: Highlights */}
          <motion.div
            className="about__highlights"
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            {highlights.map((h, i) => (
              <motion.div
                key={i}
                className="about__highlight card"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
              >
                <div className="about__highlight-icon">{h.icon}</div>
                <div>
                  <div className="about__highlight-value">{h.value}</div>
                  <div className="about__highlight-label">{h.label}</div>
                </div>
              </motion.div>
            ))}

            {/* Tech Pills removed */}
          </motion.div>
        </div>

        <motion.div
          className="about__personal-info"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <div className="about__info-item">
            <span className="about__info-label">
              <FiUser /> Name :
            </span>
            <span className="about__info-value">{personal.fullName}</span>
          </div>
          <div className="about__info-item">
            <span className="about__info-label">
              <FiMail /> Email :
            </span>
            <span className="about__info-value">{personal.email}</span>
          </div>
          <div className="about__info-item">
            <span className="about__info-label">
              <FiGlobe /> From :
            </span>
            <span className="about__info-value">India</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiAward } from 'react-icons/fi'
import { education } from '../data'
import './Education.css'

export default function Education() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="section education" id="education" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="section-tag">// Education</div>
          <h2 className="section-title">Academic <span>Background</span></h2>
        </motion.div>

        <div className="edu__grid">
          {education.map((edu, i) => (
            <motion.div
              key={i}
              className="edu__card card"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              <div className="edu__icon"><FiAward size={28} /></div>
              <div className="edu__content">
                <h3 className="edu__degree">{edu.degree}</h3>
                <div className="edu__institution">{edu.institution}</div>
                <div className="edu__meta">
                  <span className="badge badge-primary">{edu.duration}</span>
                  <span className="badge badge-accent">GPA: {edu.gpa}</span>
                </div>
                <ul className="edu__highlights">
                  {edu.highlights.map((h, hi) => (
                    <li key={hi}><span>✓</span> {h}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

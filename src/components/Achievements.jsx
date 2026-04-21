import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { achievements } from '../data'
import './Achievements.css'

export default function Achievements() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="section achievements" id="achievements" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="section-tag">// Achievements</div>
          <h2 className="section-title">Certifications & <span>Awards</span></h2>
          <p className="section-desc">Milestones, certifications, and recognitions I've earned.</p>
        </motion.div>

        <div className="ach__grid">
          {achievements.map((item, i) => (
            <motion.div
              key={i}
              className="ach__card card"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <div className="ach__icon">{item.icon}</div>
              <div className="ach__content">
                <h3 className="ach__title">{item.title}</h3>
                <div className="ach__issuer">{item.issuer}</div>
                <span className="badge badge-primary">{item.year}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

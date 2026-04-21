import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiBriefcase, FiCalendar, FiMapPin } from 'react-icons/fi'
import { experience } from '../data'
import './Experience.css'

export default function Experience() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="section experience" id="experience" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="section-tag">// Experience</div>
          <h2 className="section-title">Work <span>History</span></h2>
          <p className="section-desc">My professional journey and the impact I've made.</p>
        </motion.div>

        <div className="exp__timeline">
          {experience.map((job, i) => (
            <motion.div
              key={i}
              className="exp__item"
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              <div className="exp__dot">
                <FiBriefcase />
              </div>
              <div className="exp__card card">
                <div className="exp__card-top">
                  <div>
                    <h3 className="exp__role">{job.role}</h3>
                    <div className="exp__company">{job.company}</div>
                  </div>
                  <div className="exp__badges">
                    <span className="badge badge-primary">{job.type}</span>
                  </div>
                </div>
                <div className="exp__meta">
                  <span><FiCalendar /> {job.duration}</span>
                  <span><FiMapPin /> {job.location}</span>
                </div>
                <p className="exp__desc">{job.description}</p>
                <ul className="exp__achievements">
                  {job.achievements.map((a, ai) => (
                    <li key={ai}><span className="exp__bullet">▹</span> {a}</li>
                  ))}
                </ul>
                <div className="exp__tech">
                  {job.tech.map(t => (
                    <span key={t} className="projects__tech-tag">{t}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { FiGithub, FiExternalLink, FiChevronRight } from 'react-icons/fi'
import { projects } from '../data'
import './Projects.css'

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [active, setActive] = useState(null)

  return (
    <section className="section projects" id="projects" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="section-tag">// Projects</div>
          <h2 className="section-title">What I've <span>Built</span></h2>
          <p className="section-desc">A selection of projects that demonstrate my skills and passion for building great software.</p>
        </motion.div>

        <div className="projects__grid">
          {projects.map((proj, i) => (
            <motion.div
              key={proj.id}
              className={`projects__card card${proj.featured ? ' projects__card--featured' : ''}`}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              style={{ '--card-color': proj.color }}
              onClick={() => setActive(active === proj.id ? null : proj.id)}
            >
              <div className="projects__card-glow" />
              <div className="projects__card-top">
                <div className="projects__card-meta">
                  {proj.featured && <span className="badge badge-accent">Featured</span>}
                  <div className="projects__card-actions">
                    <a href={proj.github} target="_blank" rel="noopener noreferrer" className="projects__icon-btn" onClick={e => e.stopPropagation()} aria-label="GitHub">
                      <FiGithub />
                    </a>
                    <a href={proj.live} target="_blank" rel="noopener noreferrer" className="projects__icon-btn" onClick={e => e.stopPropagation()} aria-label="Live Demo">
                      <FiExternalLink />
                    </a>
                  </div>
                </div>
                <h3 className="projects__title">{proj.name}</h3>
                <p className="projects__tagline">{proj.tagline}</p>
              </div>

              <p className="projects__desc">{proj.description}</p>

              <AnimatePresence>
                {active === proj.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="projects__expanded"
                  >
                    <p className="projects__problem">{proj.problem}</p>
                    <ul className="projects__features">
                      {proj.features.map((f, fi) => (
                        <li key={fi}><FiChevronRight className="projects__check" /> {f}</li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="projects__footer">
                <div className="projects__tech">
                  {proj.tech.map(t => (
                    <span key={t} className="projects__tech-tag">{t}</span>
                  ))}
                </div>
                <button className="projects__expand-btn">
                  {active === proj.id ? 'Less' : 'More'} <FiChevronRight style={{ transform: active === proj.id ? 'rotate(90deg)' : 'rotate(0)', transition: 'transform 0.3s' }} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

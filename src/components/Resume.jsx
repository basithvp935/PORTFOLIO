import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiBriefcase, FiBookOpen, FiCalendar, FiMapPin } from 'react-icons/fi'
import { personal, experience, education } from '../data'
import './Resume.css'

export default function Resume() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="section resume" id="resume" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="section-tag">// Resume</div>
          <h2 className="section-title">Professional <span>Story</span></h2>
        </motion.div>

        {/* Professional Summary Card */}
        <motion.div 
          className="resume__summary card"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="resume__summary-header">
            <h3 className="resume__summary-title">Professional Summary</h3>
            <div className="resume__summary-name">Abdul Basith</div>
          </div>
          <p className="resume__summary-text">
            Creative and detail-oriented Software Developer with expertise in JavaScript, CSS, HTML, and PHP. Skilled at building responsive websites, dynamic web applications, and delivering clean, efficient, and maintainable code. Passionate about problem-solving, learning new technologies, and creating seamless user experiences.
          </p>
        </motion.div>

        <div className="resume__grid">
          {/* Education Column */}
          <div className="resume__column">
            <div className="resume__column-header">
              <FiBookOpen className="resume__column-icon" />
              <h3>Education</h3>
            </div>
            <div className="resume__timeline">
              <div className="resume__list">
                {education.slice(0, 2).map((edu, i) => (
                  <motion.div
                    key={i}
                    className="resume__item"
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.3 + (i * 0.1) }}
                  >
                    <div className="resume__item-card">
                      <span className="resume__item-date"><FiCalendar /> {edu.duration}</span>
                      <h4 className="resume__item-title">{edu.degree}</h4>
                      <p className="resume__item-subtitle">{edu.institution}</p>
                      {edu.gpa && <span className="resume__item-tag badge">{edu.gpa}</span>}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Experience Column */}
          <div className="resume__column">
            <div className="resume__column-header">
              <FiBriefcase className="resume__column-icon" />
              <h3>Experience</h3>
            </div>
            <div className="resume__timeline">
              <div className="resume__list">
                {/* Experience 1 */}
                <motion.div
                  className="resume__item"
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  <div className="resume__item-card">
                    <span className="resume__item-date"><FiCalendar /> {experience[0].duration}</span>
                    <h4 className="resume__item-title">{experience[0].role}</h4>
                    <p className="resume__item-subtitle">{experience[0].company}</p>
                    <ul className="resume__item-details">
                      {experience[0].achievements.map((a, ai) => (
                        <li key={ai}>{a}</li>
                      ))}
                    </ul>
                  </div>
                </motion.div>

                {/* Experience 2 */}
                <motion.div
                  className="resume__item"
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 }}
                >
                  <div className="resume__item-card">
                    <span className="resume__item-date"><FiCalendar /> {experience[1].duration}</span>
                    <h4 className="resume__item-title">{experience[1].role}</h4>
                    <p className="resume__item-subtitle">{experience[1].company}</p>
                    <ul className="resume__item-details">
                      {experience[1].achievements.map((a, ai) => (
                        <li key={ai}>{a}</li>
                      ))}
                    </ul>
                  </div>
                </motion.div>

                {/* Internship (Moved back to Experience) */}
                <motion.div
                  className="resume__item"
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.5 }}
                >
                  <div className="resume__item-card">
                    <span className="resume__item-date"><FiCalendar /> {education[2].duration}</span>
                    <h4 className="resume__item-title">{education[2].degree}</h4>
                    <p className="resume__item-subtitle">{education[2].institution}</p>
                    {education[2].highlights && (
                      <ul className="resume__item-details">
                        {education[2].highlights.map((h, hi) => (
                          <li key={hi}>{h}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

import { useRef, useState, useEffect } from 'react'
import { motion, useInView, animate } from 'framer-motion'
import { FiCheck } from 'react-icons/fi'
import { skillsData } from '../data'
import './Skills.css'

const AnimatedCounter = ({ from, to, duration = 1.5, delay = 0.5, inView }) => {
  const [count, setCount] = useState(from)
  
  useEffect(() => {
    if (inView) {
      const controls = animate(from, to, {
        duration,
        delay,
        ease: "easeOut",
        onUpdate: (value) => setCount(Math.round(value))
      })
      return () => controls.stop()
    }
  }, [inView, from, to, duration, delay])

  return <span>{count}</span>
}

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const cardVariants = {
    hover: {
      y: -10,
      rotateX: 2,
      rotateY: 2,
      scale: 1.02,
      transition: { duration: 0.4, ease: "easeOut" }
    }
  }

  const CircularProgress = ({ level, name }) => (
    <div className="skills__circular">
      <div className="skills__circular-box">
        <svg viewBox="0 0 100 100">
          <circle className="circle-bg" cx="50" cy="50" r="45" />
          <motion.circle
            className="circle-fill"
            cx="50"
            cy="50"
            r="45"
            initial={{ pathLength: 0 }}
            animate={inView ? { pathLength: level / 100 } : {}}
            transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
          />
        </svg>
        <div className="skills__circular-pct">
          <AnimatedCounter from={0} to={level} inView={inView} />%
        </div>
      </div>
      <span className="skills__circular-name">{name}</span>
    </div>
  )

  const DotProgress = ({ level, name }) => (
    <div className="skills__dot-item">
      <span className="skills__dot-name">{name}</span>
      <div className="skills__dots">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className={`skills__dot${i < level ? ' active' : ''}`}
            initial={{ scale: 0, opacity: 0 }}
            animate={inView ? { scale: 1, opacity: 1 } : {}}
            transition={{ duration: 0.3, delay: 0.3 + i * 0.05 }}
          />
        ))}
      </div>
    </div>
  )

  return (
    <section className="section skills" id="skills" ref={ref}>
      <div className="skills__blob" />
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="section-tag">// Professional Skills</div>
          <h2 className="section-title">Technical <span>Proficiency</span></h2>
          <p className="section-desc">Specialized expertise across development, design, and technical management.</p>
        </motion.div>

        <div className="skills__main-grid">
          {/* Knowledge Section */}
          <motion.div
            className="skills__block skills__block--knowledge"
            variants={cardVariants}
            whileHover="hover"
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="skills__block-title">Knowledge</h3>
            <div className="skills__knowledge-list">
              {skillsData.knowledge.map((item, i) => (
                <motion.div 
                  key={i} 
                  className="skills__knowledge-item"
                  initial={{ opacity: 0, x: -20, y: 10 }}
                  animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
                  transition={{ 
                    type: "spring",
                    stiffness: 100,
                    damping: 10,
                    delay: 0.5 + i * 0.08 
                  }}
                  whileHover={{ x: 5, color: "var(--primary)" }}
                >
                  <motion.div
                    initial={{ scale: 0, rotate: -45 }}
                    animate={inView ? { scale: 1, rotate: 0 } : {}}
                    transition={{ delay: 0.8 + i * 0.1, type: "spring" }}
                  >
                    <FiCheck className="skills__check-icon" />
                  </motion.div>
                  <span>{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Coding Skills Section */}
          <motion.div
            className="skills__block skills__block--coding"
            variants={cardVariants}
            whileHover="hover"
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="skills__block-title">Coding Skills</h3>
            <div className="skills__coding-grid">
              {skillsData.coding.map((skill, i) => (
                <CircularProgress key={i} {...skill} />
              ))}
            </div>
          </motion.div>

          {/* Languages Skills Section */}
          <motion.div
            className="skills__block skills__block--languages"
            variants={cardVariants}
            whileHover="hover"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="skills__block-title">Languages Skills</h3>
            <div className="skills__languages-grid">
              {skillsData.languages.map((skill, i) => (
                <DotProgress key={i} {...skill} />
              ))}
            </div>
          </motion.div>

          {/* Design Skills Section */}
          <motion.div
            className="skills__block skills__block--design"
            variants={cardVariants}
            whileHover="hover"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <h3 className="skills__block-title">Design Skills</h3>
            <div className="skills__design-list">
              {skillsData.design.map((skill, i) => (
                <div key={i} className="skills__design-item">
                  <div className="skills__design-info">
                    <span className="skills__design-name">{skill.name}</span>
                    <span className="skills__design-pct">
                      <AnimatedCounter from={0} to={skill.level} inView={inView} delay={0.8} />%
                    </span>
                  </div>
                  <div className="skills__bar">
                    <motion.div
                      className="skills__bar-fill"
                      initial={{ width: 0 }}
                      animate={inView ? { width: `${skill.level}%` } : {}}
                      transition={{ duration: 1.2, delay: 0.8 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

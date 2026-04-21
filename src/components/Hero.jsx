import { useRef, useState, useEffect } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { FiArrowRight, FiMail, FiGithub, FiLinkedin, FiInstagram } from 'react-icons/fi'
import { personal } from '../data'
import profile from '../assets/profile.jpg'
import './Hero.css'

const floatAnim = {
  initial: { y: 0 },
  animate: { y: [-12, 12, -12], transition: { duration: 5, repeat: Infinity, ease: 'easeInOut' } }
}

export default function Hero() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    if (!personal.roles) return
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % personal.roles.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const scrollTo = (id) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section className="hero" id="hero" ref={ref}>
      {/* Background glow blobs */}
      <div className="hero__blob hero__blob--1" />
      <div className="hero__blob hero__blob--2" />

      <div className="container hero__inner">
        <div className="hero__content">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="hero__greeting"
          >
            <span className="hero__wave">👋</span> Hi there, I'm
          </motion.div>

          <motion.h1
            className="hero__name"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            {personal.fullName}
          </motion.h1>

          <motion.div
            className="hero__title-row"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="hero__typewriter">
              <span className="hero__title-prefix">Specialized in</span>
              <div className="hero__roles">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={roleIndex}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4 }}
                    className="hero__role"
                  >
                    {personal.roles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
              <span className="hero__cursor">|</span>
            </div>
          </motion.div>



          <motion.div
            className="hero__stats"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <div className="hero__stat">
              <span className="hero__stat-num">{personal.yearsExp}</span>
              <span className="hero__stat-label">Years Exp.</span>
            </div>
            <div className="hero__stat-divider" />
            <div className="hero__stat">
              <span className="hero__stat-num">15+</span>
              <span className="hero__stat-label">Projects</span>
            </div>
            <div className="hero__stat-divider" />
            <div className="hero__stat">
              <span className="hero__stat-num">10+</span>
              <span className="hero__stat-label">Happy Clients</span>
            </div>
          </motion.div>

          <motion.div
            className="hero__actions"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.5 }}
          >
            <div className="hero__cta">
              <button className="btn btn-primary" onClick={() => scrollTo('#projects')}>
                View Projects <FiArrowRight />
              </button>
              <button className="btn btn-outline" onClick={() => scrollTo('#contact')}>
                <FiMail /> Contact Me
              </button>
            </div>
          </motion.div>
        </div>

        {/* Right: Animated Avatar Card */}
        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3, type: 'spring', stiffness: 100 }}
        >
          <motion.div
            className="hero__avatar-ring"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          />
          <div className="hero__avatar-core">
            <img src={profile} alt={personal.fullName} className="hero__avatar-img" />
          </div>


        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="hero__scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <div className="hero__scroll-mouse">
          <div className="hero__scroll-wheel" />
        </div>
        <span>Scroll Down</span>
      </motion.div>
    </section>
  )
}

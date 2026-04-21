import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMenu, FiX, FiDownload, FiSun, FiMoon, FiCode, FiGithub, FiLinkedin, FiInstagram, FiMail, FiGrid } from 'react-icons/fi'
import { personal } from '../data'
import './Navbar.css'

const links = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Resume', href: '#resume' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar({ theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#hero')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (href) => {
    setActive(href)
    setOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <motion.header
        className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="navbar__inner">
          <div className="navbar__pill navbar__pill--logo">
            <a className="navbar__logo" href="#hero" onClick={() => handleNav('#hero')}>
              <div className="navbar__logo-icon">
                <FiGrid size={16} />
              </div>
              <span className="navbar__logo-text">{personal.fullName}</span>
            </a>
          </div>

          <div className="navbar__pill navbar__pill--links">
            <div className="navbar__pill-icon">
              <FiCode size={18} />
            </div>
            <nav className="navbar__links">
              {links.map((l) => (
                <a
                  key={l.href}
                  className={`navbar__link${active === l.href ? ' active' : ''}`}
                  href={l.href}
                  onClick={(e) => { e.preventDefault(); handleNav(l.href) }}
                >
                  {l.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="navbar__pill navbar__pill--actions">
            <div className="navbar__socials">
              <a href={personal.github} target="_blank" rel="noopener noreferrer" className="navbar__social-btn" aria-label="GitHub">
                <FiGithub size={18} />
              </a>
              <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="navbar__social-btn" aria-label="LinkedIn">
                <FiLinkedin size={18} />
              </a>
              <a href={personal.instagram} target="_blank" rel="noopener noreferrer" className="navbar__social-btn" aria-label="Instagram">
                <FiInstagram size={18} />
              </a>
            </div>
            
            <div className="navbar__divider" />

            <button 
              className="navbar__theme-toggle-btn" 
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <FiSun size={18} /> : <FiMoon size={18} />}
            </button>

            <a
              className="navbar__resume-btn"
              href={personal.resume}
              download
            >
              <FiDownload size={16} /> <span>Resume</span>
            </a>

            <button
              className="navbar__hamburger"
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
            >
              {open ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="navbar__mobile"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
          >
            <nav className="navbar__mobile-links">
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  className="navbar__mobile-link"
                  href={l.href}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                  onClick={(e) => { e.preventDefault(); handleNav(l.href) }}
                >
                  {l.label}
                </motion.a>
              ))}
              <a className="btn btn-primary" href={personal.resume} download>
                <FiDownload /> Download Resume
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

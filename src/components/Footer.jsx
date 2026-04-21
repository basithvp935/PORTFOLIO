import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiInstagram, FiMail, FiHeart } from 'react-icons/fi'
import { personal } from '../data'
import './Footer.css'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

const socials = [
  { icon: <FiGithub />, href: personal.github },
  { icon: <FiLinkedin />, href: personal.linkedin },
  { icon: <FiInstagram />, href: personal.instagram },
  { icon: <FiMail />, href: `mailto:${personal.email}` },
]

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="footer">
      <div className="footer__glow" />
      <div className="container footer__inner">
        <div className="footer__brand">
          <a className="footer__logo" href="#hero" onClick={scrollToTop}>
            {personal.fullName}
          </a>
          <p className="footer__tagline">Building the web, one component at a time ✨</p>
          <div className="footer__socials">
            {socials.map((s, i) => (
              <a key={i} href={s.href} target="_blank" rel="noopener noreferrer" className="hero__social">
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        <div className="footer__nav">
          <h4 className="footer__nav-title">Quick Links</h4>
          <nav>
            {links.map(l => (
              <a key={l.href} href={l.href} className="footer__nav-link">
                {l.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="footer__cta">
          <h4 className="footer__cta-title">Open to Work</h4>
          <p className="footer__cta-text">Looking for full-time, freelance, or remote opportunities.</p>
          <a href={`mailto:${personal.email}`} className="btn btn-primary" style={{ padding: '10px 24px', fontSize: '0.9rem' }}>
            <FiMail /> Hire Me
          </a>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p className="footer__copy">
            © {new Date().getFullYear()} {personal.fullName}. All rights reserved.
          </p>
          <p className="footer__made">
            Made with <FiHeart className="footer__heart" /> using React & Framer Motion
          </p>
          <button className="footer__scroll-top" onClick={scrollToTop} aria-label="Scroll to top">
            ↑
          </button>
        </div>
      </div>
    </footer>
  )
}

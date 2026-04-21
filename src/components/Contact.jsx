import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiMail, FiPhone, FiMapPin, FiSend, FiGithub, FiLinkedin, FiInstagram } from 'react-icons/fi'
import { personal } from '../data'
import './Contact.css'

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState('')

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus('sending')
    
    // Format the message for WhatsApp
    const whatsappMessage = `*New Portfolio Message*%0A%0A` +
      `*Name:* ${form.name}%0A` +
      `*Email:* ${form.email}%0A` +
      `*Subject:* ${form.subject}%0A` +
      `*Message:* ${form.message}`;
    
    const whatsappUrl = `https://wa.me/917902246520?text=${whatsappMessage}`;
    
    // Open WhatsApp in a new tab after a brief delay
    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
      setStatus('sent');
      setForm({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus(''), 3000);
    }, 800);
  }

  const contacts = [
    { icon: <FiMail />, label: 'Email', value: personal.email, href: `mailto:${personal.email}` },
    { icon: <FiPhone />, label: 'Phone', value: personal.phone, href: `tel:${personal.phone}` },
    { icon: <FiMapPin />, label: 'Location', value: personal.location, href: '#' },
  ]

  const socials = [
    { icon: <FiGithub size={20} />, href: personal.github, label: 'GitHub' },
    { icon: <FiLinkedin size={20} />, href: personal.linkedin, label: 'LinkedIn' },
    { icon: <FiInstagram size={20} />, href: personal.instagram, label: 'Instagram' },
    { icon: <FiMail size={20} />, href: `mailto:${personal.email}`, label: 'Email' },
  ]

  return (
    <section className="section contact" id="contact" ref={ref}>
      <div className="contact__blob" />
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="section-tag">// Contact</div>
          <h2 className="section-title">Let's <span>Connect</span></h2>
          <p className="section-desc">Have a project in mind or just want to say hi? I'd love to hear from you.</p>
        </motion.div>

        <div className="contact__grid">
          {/* Left: Info */}
          <motion.div
            className="contact__info"
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="card contact__info-card">
              <h3 className="contact__info-title">Get in touch</h3>
              <p className="contact__info-text">
                I'm currently open to new opportunities and exciting projects. Whether you have a question, a proposal, or just want to connect — my inbox is always open!
              </p>
              <div className="contact__details">
                {contacts.map((c, i) => (
                  <a key={i} href={c.href} className="contact__detail">
                    <div className="contact__detail-icon">{c.icon}</div>
                    <div>
                      <div className="contact__detail-label">{c.label}</div>
                      <div className="contact__detail-value">{c.value}</div>
                    </div>
                  </a>
                ))}
              </div>
              <div className="contact__socials">
                <div className="contact__socials-label">Follow me</div>
                <div className="contact__social-icons">
                  {socials.map((s, i) => (
                    <a key={i} href={s.href} target="_blank" rel="noopener noreferrer" className="hero__social" aria-label={s.label}>
                      {s.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <form className="card contact__form" onSubmit={handleSubmit} id="contact-form">
              <h3 className="contact__form-title">Send a Message</h3>
              <div className="contact__form-row">
                <div className="contact__field">
                  <label htmlFor="name">Your Name</label>
                  <input
                    id="name" name="name" type="text"
                    placeholder="John Doe"
                    value={form.name} onChange={handleChange} required
                  />
                </div>
                <div className="contact__field">
                  <label htmlFor="email">Email Address</label>
                  <input
                    id="email" name="email" type="email"
                    placeholder="john@example.com"
                    value={form.email} onChange={handleChange} required
                  />
                </div>
              </div>
              <div className="contact__field">
                <label htmlFor="subject">Subject</label>
                <input
                  id="subject" name="subject" type="text"
                  placeholder="Project Proposal"
                  value={form.subject} onChange={handleChange} required
                />
              </div>
              <div className="contact__field">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message" name="message"
                  placeholder="Tell me about your project..."
                  value={form.message} onChange={handleChange} required
                  rows={5}
                />
              </div>
              <button
                type="submit"
                className="btn btn-primary contact__submit"
                disabled={status === 'sending'}
              >
                {status === 'sending' ? (
                  <span className="contact__spinner" />
                ) : status === 'sent' ? (
                  '✅ Message Sent!'
                ) : (
                  <><FiSend /> Send Message</>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

import { useState } from 'react'
import { PROFILE } from '../data/portfolioData'
import {
  ArrowRight,
  ArrowUpRight,
  CheckIcon,
  CopyIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from './Icons'
import { Reveal } from './Reveal'

export function Contact() {
  const [copied, setCopied] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [formNotice, setFormNotice] = useState('')

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    } catch {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    }
  }

  const handleFormChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (formNotice) setFormNotice('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const trimmedName = formData.name.trim()
    const trimmedEmail = formData.email.trim()
    const trimmedMessage = formData.message.trim()

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setFormNotice('Please complete your name, email, and message before continuing.')
      return
    }

    const subject = encodeURIComponent(`Portfolio inquiry from ${trimmedName}`)
    const body = encodeURIComponent(
      `Hi Manogna,\n\n${trimmedMessage}\n\nBest regards,\n${trimmedName}\n${trimmedEmail}`,
    )
    window.location.href = `mailto:${PROFILE.contact.email}?subject=${subject}&body=${body}`
    setFormNotice('Your email app is opening with your message draft ready to send.')
  }

  return (
    <section id="contact" className="section section-cream">
      <div className="container">
        <Reveal className="section-header">
          <p className="section-kicker">
            <span className="kicker-num">06</span>
            <span>Contact</span>
          </p>
          <div className="section-rule" aria-hidden="true" />
        </Reveal>

        <div className="contact-grid">
          <Reveal delay={60} className="contact-info-col">
            <h2 className="section-title">
              Let&apos;s <em>connect</em>
            </h2>
            <p className="section-subtitle">
              Whether you&apos;d like to talk about data analytics, share a beginner-friendly
              learning resource, or simply say hello, I&apos;d be happy to hear from you.
            </p>

            <div className="contact-links">
              <div className="contact-card">
                <a href={`mailto:${PROFILE.contact.email}`} className="contact-card-link">
                  <span className="contact-icon-wrap" aria-hidden="true">
                    <MailIcon size={18} />
                  </span>
                  <span className="contact-card-text">
                    <span className="contact-card-label">Email</span>
                    <span className="contact-card-value">{PROFILE.contact.email}</span>
                  </span>
                </a>
                <button
                  type="button"
                  className={`copy-email-btn ${copied ? 'is-copied' : ''}`}
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                >
                  {copied ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <a
                href={PROFILE.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card contact-card-hover"
              >
                <span className="contact-icon-wrap" aria-hidden="true">
                  <LinkedInIcon size={18} />
                </span>
                <span className="contact-card-text">
                  <span className="contact-card-label">LinkedIn</span>
                  <span className="contact-card-value">{PROFILE.contact.linkedinLabel}</span>
                </span>
                <span className="contact-ext-arrow" aria-hidden="true">
                  <ArrowUpRight size={16} />
                </span>
              </a>

              <a
                href={PROFILE.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card contact-card-hover"
              >
                <span className="contact-icon-wrap" aria-hidden="true">
                  <GitHubIcon size={18} />
                </span>
                <span className="contact-card-text">
                  <span className="contact-card-label">GitHub</span>
                  <span className="contact-card-value">{PROFILE.contact.githubLabel}</span>
                </span>
                <span className="contact-ext-arrow" aria-hidden="true">
                  <ArrowUpRight size={16} />
                </span>
              </a>
            </div>

            <p className="contact-placeholder-note">
              Replace the placeholder email, LinkedIn, and GitHub links in{' '}
              <code>src/data/portfolioData.js</code> with your personal accounts before publishing.
            </p>
          </Reveal>

          <Reveal delay={140} className="contact-form-card">
            <h3 className="contact-form-title">Write a short note</h3>
            <p className="contact-form-sub">
              This opens your default email app with a pre-filled draft — no account required.
            </p>

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-field">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleFormChange}
                  autoComplete="name"
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-email">Your Email</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleFormChange}
                  autoComplete="email"
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="4"
                  placeholder="Say hello or share what's on your mind..."
                  value={formData.message}
                  onChange={handleFormChange}
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary contact-submit-btn">
                <span>Compose Email</span>
                <ArrowRight size={15} />
              </button>

              {formNotice && (
                <p className="form-notice" role="status">
                  {formNotice}
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

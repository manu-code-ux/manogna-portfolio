import { NAV_LINKS, PROFILE } from '../data/portfolioData'
import { ArrowUp, GitHubIcon, LinkedInIcon, MailIcon } from './Icons'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  const scrollTo = (event, id) => {
    event.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-top">
          <div className="footer-brand-block">
            <a
              href="#home"
              className="footer-wordmark"
              onClick={(event) => scrollTo(event, 'home')}
            >
              {PROFILE.firstName} <em>{PROFILE.lastName}</em>
            </a>
            <p className="footer-tagline">
              {PROFILE.role} · {PROFILE.degreeShort}
            </p>
            <p className="footer-college">{PROFILE.college}</p>
          </div>

          <div className="footer-nav-col">
            <p className="footer-col-label">Explore</p>
            <ul className="footer-links">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`} onClick={(event) => scrollTo(event, link.id)}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-connect-col">
            <p className="footer-col-label">Connect</p>
            <div className="footer-socials">
              <a
                href={`mailto:${PROFILE.contact.email}`}
                className="footer-social-btn"
                aria-label="Email Gadde Manogna"
              >
                <MailIcon size={17} />
              </a>
              <a
                href={PROFILE.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn"
                aria-label="LinkedIn profile"
              >
                <LinkedInIcon size={17} />
              </a>
              <a
                href={PROFILE.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn"
                aria-label="GitHub profile"
              >
                <GitHubIcon size={17} />
              </a>
            </div>
            <button
              type="button"
              className="footer-top-btn"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <span>Back to top</span>
              <ArrowUp size={14} />
            </button>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">© {CURRENT_YEAR} {PROFILE.fullName}. All rights reserved.</p>
          <p className="footer-note">Learning data analytics, one thoughtful step at a time.</p>
        </div>
      </div>
    </footer>
  )
}

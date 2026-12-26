import { useEffect, useState } from 'react'
import { NAV_LINKS, PROFILE } from '../data/portfolioData'
import { CloseIcon, DownloadIcon, MenuIcon } from './Icons'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState('home')
  const [scrollProgress, setScrollProgress] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY
      setScrolled(y > 32)

      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(maxScroll > 0 ? Math.min(100, (y / maxScroll) * 100) : 0)

      // Determine active section based on viewport anchor
      const anchor = y + 180
      let current = 'home'
      for (const link of NAV_LINKS) {
        const section = document.getElementById(link.id)
        if (section && section.offsetTop <= anchor) {
          current = link.id
        }
      }
      setActiveId(current)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  const scrollToSection = (event, id) => {
    event.preventDefault()
    setMenuOpen(false)
    const target = document.getElementById(id)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setActiveId(id)
    }
  }

  return (
    <>
      <div className="scroll-progress-track" aria-hidden="true">
        <div className="scroll-progress-bar" style={{ width: `${scrollProgress}%` }} />
      </div>

      <header className={`navbar-outer ${scrolled ? 'is-scrolled' : ''}`}>
        {menuOpen && (
          <div
            className="mobile-drawer-scrim"
            aria-hidden="true"
            onClick={() => setMenuOpen(false)}
          />
        )}
        <nav className="navbar-inner" aria-label="Primary navigation">
          <a
            href="#home"
            className="nav-brand"
            onClick={(event) => scrollToSection(event, 'home')}
            aria-label={`${PROFILE.fullName} — back to top`}
          >
            <span className="nav-monogram">{PROFILE.monogram}</span>
            <span className="nav-brand-text">
              <span className="nav-brand-name">{PROFILE.fullName}</span>
            </span>
          </a>

          <ul className="nav-links">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={`nav-link ${activeId === link.id ? 'is-active' : ''}`}
                  onClick={(event) => scrollToSection(event, link.id)}
                  aria-current={activeId === link.id ? 'true' : undefined}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="nav-actions">
            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              className="nav-resume-btn"
            >
              <DownloadIcon size={14} />
              <span>Resume</span>
            </a>

            <button
              type="button"
              className="nav-menu-toggle"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {menuOpen ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
            </button>
          </div>
        </nav>

        <div
          id="mobile-nav-drawer"
          className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`}
          aria-hidden={!menuOpen}
        >
          <ul className="mobile-drawer-links">
            {NAV_LINKS.map((link, index) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={`mobile-drawer-link ${activeId === link.id ? 'is-active' : ''}`}
                  onClick={(event) => scrollToSection(event, link.id)}
                  tabIndex={menuOpen ? 0 : -1}
                >
                  <span className="mobile-drawer-index">0{index + 1}</span>
                  <span>{link.label}</span>
                </a>
              </li>
            ))}
          </ul>
          <a
            href={PROFILE.resumeUrl}
            download={PROFILE.resumeFileName}
            className="btn btn-primary mobile-drawer-resume"
            tabIndex={menuOpen ? 0 : -1}
            onClick={() => setMenuOpen(false)}
          >
            <DownloadIcon size={15} />
            <span>Download Resume</span>
          </a>
        </div>
      </header>
    </>
  )
}

import { PROFILE } from '../data/portfolioData'
import { ArrowDown, DownloadIcon, SparkStar } from './Icons'

export function Hero() {
  const handleViewProjects = (event) => {
    event.preventDefault()
    const target = document.getElementById('projects')
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section id="home" className="hero-section">
      <div className="hero-bg-wash" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-content">
          <p className="hero-eyebrow hero-stagger hero-s1">
            <SparkStar size={11} className="hero-eyebrow-star" />
            <span>{PROFILE.role}</span>
            <span className="eyebrow-dot" aria-hidden="true" />
            <span>{PROFILE.degreeShort}</span>
          </p>

          <h1 className="hero-title hero-stagger hero-s2">
            <span className="hero-title-first">{PROFILE.firstName}</span>
            <span className="hero-title-last">
              <em>{PROFILE.lastName}</em>
              <svg
                className="hero-underline-svg"
                viewBox="0 0 280 18"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M3 13.5C68 4.2 184 2.5 277 10.5"
                  stroke="#C48F8A"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="hero-intro hero-stagger hero-s3">{PROFILE.heroIntro}</p>

          <div className="hero-actions hero-stagger hero-s4">
            <a href="#projects" className="btn btn-primary" onClick={handleViewProjects}>
              <span>View Projects</span>
              <ArrowDown size={15} />
            </a>
            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              className="btn btn-secondary"
            >
              <DownloadIcon size={15} />
              <span>Download Resume</span>
            </a>
          </div>

          <div className="hero-footnote hero-stagger hero-s5">
            <span className="hero-footnote-line" aria-hidden="true" />
            <span>{PROFILE.college}</span>
          </div>
        </div>

        <div className="hero-visual hero-stagger hero-s3">
          <div className="portrait-stage">
            <div className="portrait-mat" aria-hidden="true" />
            <div className="portrait-frame-outline" aria-hidden="true" />
            <figure className="portrait-figure">
              <img
                src={PROFILE.photoUrl}
                alt={`Portrait of ${PROFILE.fullName}`}
                className="portrait-image"
                loading="eager"
                decoding="async"
              />
            </figure>

            <div className="portrait-caption-card">
              <span className="portrait-caption-dot" aria-hidden="true" />
              <div>
                <p className="portrait-caption-label">Currently Exploring</p>
                <p className="portrait-caption-text">Python · SQL · Excel · Power BI</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="hero-scroll-cue"
        onClick={(event) => {
          event.preventDefault()
          document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
        }}
        aria-label="Scroll to About Me section"
      >
        <span className="hero-scroll-label">Scroll</span>
        <span className="hero-scroll-line" aria-hidden="true" />
      </a>
    </section>
  )
}

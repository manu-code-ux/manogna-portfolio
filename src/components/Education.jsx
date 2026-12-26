import { EDUCATION } from '../data/portfolioData'
import { GraduationCapIcon, SparkStar } from './Icons'
import { Reveal } from './Reveal'

export function Education() {
  return (
    <section id="education" className="section section-cream">
      <div className="container">
        <Reveal className="section-header">
          <p className="section-kicker">
            <span className="kicker-num">02</span>
            <span>Education</span>
          </p>
          <div className="section-rule" aria-hidden="true" />
        </Reveal>

        <div className="education-layout">
          <Reveal delay={60} className="education-heading-col">
            <h2 className="section-title">
              Academic <em>Foundation</em>
            </h2>
            <p className="section-subtitle">
              Where my curiosity for artificial intelligence, machine learning, and data analytics
              continues to take shape.
            </p>
          </Reveal>

          <Reveal delay={140} className="education-card">
            <div className="education-card-top">
              <div className="education-icon-wrap" aria-hidden="true">
                <GraduationCapIcon size={24} />
              </div>
              <span className="pill pill-rose">{EDUCATION.status}</span>
            </div>

            <div className="education-main">
              <h3 className="education-degree">{EDUCATION.degree}</h3>
              <p className="education-degree-full">{EDUCATION.degreeFull}</p>
              <p className="education-college">{EDUCATION.institution}</p>
            </div>

            <div className="education-divider" aria-hidden="true" />

            <p className="education-overview">{EDUCATION.overview}</p>

            <div className="education-focus">
              <p className="education-focus-label">Key Academic Areas</p>
              <ul className="education-focus-list">
                {EDUCATION.focusAreas.map((area) => (
                  <li key={area} className="education-focus-item">
                    <SparkStar size={9} className="education-star" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

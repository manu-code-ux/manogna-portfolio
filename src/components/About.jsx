import { PROFILE } from '../data/portfolioData'
import { Reveal } from './Reveal'

export function About() {
  return (
    <section id="about" className="section section-ivory">
      <div className="container">
        <Reveal className="section-header">
          <p className="section-kicker">
            <span className="kicker-num">01</span>
            <span>About Me</span>
          </p>
          <div className="section-rule" aria-hidden="true" />
        </Reveal>

        <div className="about-grid">
          <Reveal delay={60} className="about-lead-col">
            <h2 className="about-lead">
              {PROFILE.aboutLead.split('clear, thoughtful stories.')[0]}
              <em>clear, thoughtful stories.</em>
            </h2>
            <p className="about-signature">
              <span className="about-signature-dash" aria-hidden="true" />
              <span>{PROFILE.heroNote}</span>
            </p>
          </Reveal>

          <Reveal delay={140} className="about-body-col">
            {PROFILE.aboutParagraphs.map((paragraph, index) => (
              <p key={index} className="about-paragraph">
                {paragraph}
              </p>
            ))}
          </Reveal>
        </div>

        <div className="principles-grid">
          {PROFILE.guidingPrinciples.map((item, index) => (
            <Reveal key={item.index} delay={100 + index * 90} className="principle-card">
              <span className="principle-index">{item.index}</span>
              <h3 className="principle-title">{item.title}</h3>
              <p className="principle-text">{item.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

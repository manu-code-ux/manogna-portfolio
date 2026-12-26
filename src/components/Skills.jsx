import { useState } from 'react'
import { SKILLS } from '../data/portfolioData'
import { SparkStar } from './Icons'
import { Reveal } from './Reveal'

export function Skills() {
  const [selectedId, setSelectedId] = useState(SKILLS[0].id)

  return (
    <section id="skills" className="section section-ivory">
      <div className="container">
        <Reveal className="section-header">
          <p className="section-kicker">
            <span className="kicker-num">03</span>
            <span>Skills</span>
          </p>
          <div className="section-rule" aria-hidden="true" />
        </Reveal>

        <Reveal delay={60} className="section-intro-row">
          <div>
            <h2 className="section-title">
              Tools I&apos;m <em>Currently Learning</em>
            </h2>
          </div>
          <p className="section-subtitle section-intro-copy">
            I&apos;m building my data analytics foundation step by step. Every skill listed below
            is actively in progress as I practice the essentials honestly and consistently.
          </p>
        </Reveal>

        <div className="skills-grid">
          {SKILLS.map((skill, index) => {
            const isSelected = selectedId === skill.id
            return (
              <Reveal key={skill.id} delay={90 + index * 75}>
                <article
                  className={`skill-card ${isSelected ? 'is-selected' : ''}`}
                  onClick={() => setSelectedId(skill.id)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      setSelectedId(skill.id)
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                >
                  <div className="skill-card-top">
                    <span className="skill-symbol" aria-hidden="true">
                      {skill.symbol}
                    </span>
                    <span className="pill pill-rose">
                      <span className="status-pulse-dot" aria-hidden="true" />
                      {skill.status}
                    </span>
                  </div>

                  <p className="skill-category">{skill.category}</p>
                  <h3 className="skill-name">{skill.name}</h3>
                  <p className="skill-summary">{skill.summary}</p>

                  <div className="skill-stage-row">
                    <span className="skill-stage-label">{skill.stage}</span>
                    <div className="skill-dots" aria-label="Learning stage: foundation in progress">
                      <span className="skill-dot is-filled" />
                      <span className="skill-dot is-soft" />
                      <span className="skill-dot" />
                      <span className="skill-dot" />
                    </div>
                  </div>

                  <ul className="skill-topics">
                    {skill.focusTopics.map((topic) => (
                      <li key={topic} className="skill-topic">
                        <SparkStar size={8} className="skill-topic-star" />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

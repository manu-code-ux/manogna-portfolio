import { EDUCATION, PROFILE, PROJECTS, SKILLS } from '../data/portfolioData'
import { DownloadIcon, PrinterIcon, SparkStar } from './Icons'
import { Reveal } from './Reveal'

export function Resume() {
  const handlePrint = () => {
    window.print()
  }

  return (
    <section id="resume" className="section section-ivory">
      <div className="container">
        <Reveal className="section-header">
          <p className="section-kicker">
            <span className="kicker-num">05</span>
            <span>Resume</span>
          </p>
          <div className="section-rule" aria-hidden="true" />
        </Reveal>

        <div className="resume-layout">
          <Reveal delay={60} className="resume-intro-col">
            <h2 className="section-title">
              A concise <em>snapshot</em>
            </h2>
            <p className="section-subtitle">
              Download a clean, print-ready single-page PDF resume summarizing my education, the
              data analytics tools I&apos;m currently learning, and my projects.
            </p>

            <div className="resume-actions">
              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                className="btn btn-primary"
              >
                <DownloadIcon size={16} />
                <span>Download Resume (PDF)</span>
              </a>

              <button type="button" className="btn btn-secondary" onClick={handlePrint}>
                <PrinterIcon size={16} />
                <span>Print Preview</span>
              </button>
            </div>

            <p className="resume-helper-note">
              <SparkStar size={9} className="education-star" />
              <span>
                Single-page A4 format · Includes placeholders for your Email, LinkedIn &amp; GitHub
                to update before sending.
              </span>
            </p>
          </Reveal>

          <Reveal delay={140} className="resume-sheet-wrap">
            <article className="resume-sheet" aria-label="Resume preview for Gadde Manogna">
              <div className="resume-sheet-accent" aria-hidden="true" />
              <div className="resume-sheet-header">
                <div>
                  <h3 className="resume-sheet-name">{PROFILE.fullName}</h3>
                  <p className="resume-sheet-role">{PROFILE.role}</p>
                </div>
                <span className="resume-sheet-badge">PDF Ready</span>
              </div>

              <div className="resume-sheet-divider" aria-hidden="true" />

              <div className="resume-sheet-section">
                <p className="resume-sheet-label">Education</p>
                <p className="resume-sheet-item-title">{EDUCATION.degree}</p>
                <p className="resume-sheet-item-sub">{EDUCATION.institution}</p>
              </div>

              <div className="resume-sheet-section">
                <p className="resume-sheet-label">Skills · Currently Learning</p>
                <div className="resume-sheet-chips">
                  {SKILLS.map((skill) => (
                    <span key={skill.id} className="resume-chip">
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>

              <div className="resume-sheet-section">
                <p className="resume-sheet-label">Projects</p>
                <ul className="resume-sheet-projects">
                  {PROJECTS.map((project) => (
                    <li key={project.id}>
                      <span className="resume-proj-title">{project.title}</span>
                      <span className="resume-proj-tag">{project.tags.join(' · ')}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

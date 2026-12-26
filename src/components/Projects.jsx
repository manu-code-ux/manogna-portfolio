import { useEffect, useState } from 'react'
import { PROJECTS } from '../data/portfolioData'
import { ArrowUpRight, CloseIcon, SparkStar } from './Icons'
import { Reveal } from './Reveal'

function CodeProjectArtwork() {
  return (
    <div className="project-art project-art-code" aria-hidden="true">
      <div className="art-window">
        <div className="art-window-bar">
          <span className="art-dot art-dot-rose" />
          <span className="art-dot art-dot-sand" />
          <span className="art-dot art-dot-brown" />
          <span className="art-window-label">comment_generator.py</span>
        </div>
        <div className="art-code-body">
          <div className="art-comment-line">
            <span className="art-hash">#</span>
            <span className="art-bar art-bar-rose w-72" />
          </div>
          <div className="art-code-row">
            <span className="art-bar art-bar-brown w-24" />
            <span className="art-bar art-bar-muted w-40" />
          </div>
          <div className="art-code-row indent-1">
            <span className="art-bar art-bar-muted w-56" />
          </div>
          <div className="art-comment-line indent-1">
            <span className="art-hash">#</span>
            <span className="art-bar art-bar-rose w-60" />
          </div>
          <div className="art-code-row indent-1">
            <span className="art-bar art-bar-brown w-32" />
            <span className="art-bar art-bar-sand w-32" />
          </div>
        </div>
      </div>
      <div className="art-nlp-badge">NLP → Readable Docs</div>
    </div>
  )
}

function LoanProjectArtwork() {
  return (
    <div className="project-art project-art-loan" aria-hidden="true">
      <svg viewBox="0 0 360 176" className="art-loan-svg" fill="none">
        <defs>
          <linearGradient id="loanArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#C48F8A" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#C48F8A" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        {/* Subtle horizontal ledger lines */}
        <line x1="28" y1="38" x2="332" y2="38" stroke="#3B2A24" strokeOpacity="0.09" strokeDasharray="3 5" />
        <line x1="28" y1="78" x2="332" y2="78" stroke="#3B2A24" strokeOpacity="0.09" strokeDasharray="3 5" />
        <line x1="28" y1="118" x2="332" y2="118" stroke="#3B2A24" strokeOpacity="0.09" strokeDasharray="3 5" />
        <line x1="28" y1="146" x2="332" y2="146" stroke="#3B2A24" strokeOpacity="0.16" />

        {/* Soft feature bars */}
        <rect x="44" y="102" width="22" height="44" rx="5" fill="#E8DDD0" />
        <rect x="92" y="84" width="22" height="62" rx="5" fill="#DFD1C1" />
        <rect x="140" y="94" width="22" height="52" rx="5" fill="#E8DDD0" />
        <rect x="188" y="64" width="22" height="82" rx="5" fill="#D5B2AE" />
        <rect x="236" y="72" width="22" height="74" rx="5" fill="#DFD1C1" />
        <rect x="284" y="46" width="22" height="100" rx="5" fill="#C48F8A" />

        {/* Smooth analytical curve */}
        <path
          d="M55 104 C90 82, 125 96, 151 86 C182 74, 210 56, 247 64 C272 69, 286 48, 295 44 L295 146 L55 146 Z"
          fill="url(#loanArea)"
        />
        <path
          d="M55 104 C90 82, 125 96, 151 86 C182 74, 210 56, 247 64 C272 69, 286 48, 295 44"
          stroke="#9E6662"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="55" cy="104" r="4" fill="#FFFDF9" stroke="#9E6662" strokeWidth="2" />
        <circle cx="151" cy="86" r="4" fill="#FFFDF9" stroke="#9E6662" strokeWidth="2" />
        <circle cx="247" cy="64" r="4" fill="#FFFDF9" stroke="#9E6662" strokeWidth="2" />
        <circle cx="295" cy="44" r="5" fill="#3B2A24" stroke="#FFFDF9" strokeWidth="2" />
      </svg>
      <div className="art-nlp-badge">Classification · ML</div>
    </div>
  )
}

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby={`modal-title-${project.id}`}
      onClick={onClose}
    >
      <div className="modal-card" onClick={(event) => event.stopPropagation()}>
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close project details"
        >
          <CloseIcon size={18} />
        </button>

        <div className="modal-art-wrap">
          {project.theme === 'code' ? <CodeProjectArtwork /> : <LoanProjectArtwork />}
        </div>

        <div className="modal-body">
          <div className="modal-meta">
            <span className="project-number">Project {project.number}</span>
            <div className="project-tags">
              {project.tags.map((tag) => (
                <span key={tag} className="pill pill-sand">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <h3 id={`modal-title-${project.id}`} className="modal-title">
            {project.title}
          </h3>
          <p className="modal-subtitle">{project.subtitle}</p>
          <p className="modal-description">{project.description}</p>

          <div className="modal-highlights">
            <p className="education-focus-label">What This Project Explores</p>
            <ul className="modal-highlight-list">
              {project.highlights.map((item) => (
                <li key={item}>
                  <SparkStar size={9} className="education-star" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="modal-takeaway">
            <span className="modal-takeaway-label">Key Takeaway</span>
            <p>{project.learningTakeaway}</p>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-primary" onClick={onClose}>
              Back to Projects
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export function Projects() {
  const [activeProject, setActiveProject] = useState(null)

  return (
    <section id="projects" className="section section-cream">
      <div className="container">
        <Reveal className="section-header">
          <p className="section-kicker">
            <span className="kicker-num">04</span>
            <span>Projects</span>
          </p>
          <div className="section-rule" aria-hidden="true" />
        </Reveal>

        <Reveal delay={60} className="section-intro-row">
          <div>
            <h2 className="section-title">
              Selected <em>Work</em>
            </h2>
          </div>
          <p className="section-subtitle section-intro-copy">
            Two academic projects reflecting my foundation in natural language processing,
            full-stack development, and machine learning.
          </p>
        </Reveal>

        <div className="projects-grid">
          {PROJECTS.map((project, index) => (
            <Reveal key={project.id} delay={100 + index * 110}>
              <article className="project-card">
                <div className="project-card-visual">
                  {project.theme === 'code' ? <CodeProjectArtwork /> : <LoanProjectArtwork />}
                </div>

                <div className="project-card-body">
                  <div className="project-card-meta">
                    <span className="project-number">Project {project.number}</span>
                    <div className="project-tags">
                      {project.tags.map((tag) => (
                        <span key={tag} className="pill pill-sand">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-summary">{project.summary}</p>

                  <div className="project-card-footer">
                    <button
                      type="button"
                      className="project-explore-btn"
                      onClick={() => setActiveProject(project)}
                    >
                      <span>Explore Details</span>
                      <span className="project-arrow-circle" aria-hidden="true">
                        <ArrowUpRight size={15} />
                      </span>
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {activeProject && (
        <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
      )}
    </section>
  )
}

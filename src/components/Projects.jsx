import { projects } from '../data/portfolio';
import { ArrowUpRight } from './Icons';
import ProjectVisual from './ProjectVisual';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import TiltCard from './TiltCard';

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="shell">
        <Reveal>
          <SectionHeading
            index="03"
            kicker="WORK"
            title="Selected"
            accent="Projects"
            meta="BUILD.ARCHIVE"
            description="Security research and offensive-lab work — built to understand how systems fail, and how to detect it before attackers do."
          />
        </Reveal>

        <div className="projects-list">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={index * 120}>
              <TiltCard className={`project-card project-card--${project.accent}`}>
                <div className="project-card__body">
                  <div className="project-card__meta">
                    <span className="project-card__index">{project.index}</span>
                    <span className="project-card__type">{project.type}</span>
                    <span className="project-card__period">{project.period}</span>
                  </div>

                  <h3 className="project-card__title">{project.title}</h3>
                  <p className="project-card__subtitle">{project.subtitle}</p>

                  <ul className="bullet-list project-card__bullets">
                    {project.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>

                  <ul className="tag-list project-card__tags" aria-label={`${project.title} technologies`}>
                    {project.tags.map((tag) => (
                      <li className="tag" key={tag}>
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <a
                    className="project-card__link"
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {project.linkLabel}
                    <ArrowUpRight size={14} />
                  </a>
                </div>

                <div className="project-card__visual">
                  <div className="visual-chrome">
                    <span>{project.visual === 'graph' ? 'graph_analysis.svg' : 'network_scan.sh'}</span>
                    <span className="visual-chrome__live">
                      <i /> LIVE
                    </span>
                  </div>

                  <ProjectVisual type={project.visual} />

                  <div className="visual-chrome visual-chrome--bottom">
                    <span>{project.visual === 'graph' ? 'TPNE + SELF-SUPERVISED' : 'SCOPE · AUTHORIZED'}</span>
                    <span>{project.visual === 'graph' ? '3-MODEL ENSEMBLE' : 'CVSS PRIORITIZED'}</span>
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

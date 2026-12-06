import { experience } from '../data/portfolio';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="shell">
        <Reveal>
          <SectionHeading
            index="02"
            kicker="EXPERIENCE"
            title="Career"
            accent="Log"
            meta="ROLE_HISTORY"
            accentColor="cyan"
            description="Production experience across enterprise data integration and full-stack engineering — two roles, one constant: reliable systems and clean execution."
          />
        </Reveal>

        <div className="timeline">
          {experience.map((job, index) => (
            <Reveal key={job.company} className="timeline__item" delay={index * 120}>
              <article className="timeline__card">
                <div className="timeline__rail">
                  <span className="timeline__node">{String(index + 1).padStart(2, '0')}</span>
                </div>

                <div className="timeline__body">
                  <div className="timeline__meta">
                    <span className="tag tag--green">{job.tag}</span>
                    <span className="timeline__period">{job.period}</span>
                  </div>

                  <h3 className="timeline__role">{job.role}</h3>
                  <p className="timeline__company">
                    <span aria-hidden="true">@</span> {job.company}
                  </p>
                  <p className="timeline__summary">{job.summary}</p>

                  <ul className="bullet-list">
                    {job.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>

                  <ul className="tag-list" aria-label={`${job.company} technologies`}>
                    {job.tags.map((tag) => (
                      <li className="tag" key={tag}>
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

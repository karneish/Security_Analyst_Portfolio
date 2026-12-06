import { education } from '../data/portfolio';
import { GraduationCap } from './Icons';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function Education() {
  const [featured, ...secondary] = education;

  return (
    <section id="education" className="section">
      <div className="shell">
        <Reveal>
          <SectionHeading
            index="06"
            kicker="EDUCATION"
            title="Academic"
            accent="Path"
            meta="LEARN.PATH"
            description="A computer science foundation with a consistent record of academic performance."
          />
        </Reveal>

        <div className="education-grid">
          <Reveal className="education-feature">
            <article className="edu-hero">
              <div className="edu-hero__content">
                <span className="tag tag--violet">DEGREE // IN PROGRESS</span>
                <h3 className="edu-hero__degree">{featured.degree}</h3>
                <p className="edu-hero__school">{featured.institution}</p>
                <p className="edu-hero__meta">
                  {featured.location} · {featured.period}
                </p>
              </div>

              <div className="edu-hero__score">
                <span className="edu-hero__score-label">{featured.scoreLabel}</span>
                <span className="edu-hero__score-value">
                  {featured.score}
                  <span>{featured.scoreSuffix}</span>
                </span>
                <span className="edu-hero__score-note">ACADEMIC RECORD</span>
              </div>
            </article>
          </Reveal>

          <div className="education-secondary">
            {secondary.map((item, index) => (
              <Reveal key={item.degree} delay={index * 100}>
                <article className="edu-card">
                  <span className="edu-card__icon">
                    <GraduationCap size={20} />
                  </span>
                  <div className="edu-card__content">
                    <h3>{item.degree}</h3>
                    <p>{item.institution}</p>
                    <span>{item.location}</span>
                  </div>
                  <div className="edu-card__score">
                    <strong>
                      {item.score}
                      <span>{item.scoreSuffix}</span>
                    </strong>
                    <small>{item.scoreLabel}</small>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

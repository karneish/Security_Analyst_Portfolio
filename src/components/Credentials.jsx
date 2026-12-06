import { achievements, certifications } from '../data/portfolio';
import { Award, BadgeCheck, Trophy } from './Icons';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function Credentials() {
  return (
    <section id="credentials" className="section">
      <div className="shell">
        <Reveal>
          <SectionHeading
            index="05"
            kicker="CREDENTIALS"
            title="Verified"
            accent="Signals"
            meta="TRUST.LAYER"
            accentColor="cyan"
            description="Simulated security operations with Deloitte and DATACOM, plus recognition for competitive execution and teamwork."
          />
        </Reveal>

        <div className="credentials-grid">
          <div className="credential-column">
            <Reveal>
              <div className="credential-column__head">
                <span>CERTS.LOG</span>
                <span>02 ENTRIES</span>
              </div>
            </Reveal>

            {certifications.map((cert, index) => (
              <Reveal key={cert.title} delay={index * 100}>
                <article className="credential-card credential-card--cert">
                  <span className="credential-card__icon">
                    <BadgeCheck size={21} />
                  </span>
                  <div className="credential-card__content">
                    <div className="credential-card__top">
                      <span className="credential-card__kicker">{cert.kind}</span>
                      <span className="credential-card__date">{cert.date}</span>
                    </div>
                    <h3 className="credential-card__title">{cert.title}</h3>
                    <p className="credential-card__issuer">{cert.issuer}</p>
                  </div>
                  <span className="credential-card__status">VERIFIED</span>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="credential-column">
            <Reveal>
              <div className="credential-column__head">
                <span>HONORS.LOG</span>
                <span>02 ENTRIES</span>
              </div>
            </Reveal>

            {achievements.map((item, index) => (
              <Reveal key={item.title} delay={index * 100}>
                <article className="credential-card credential-card--award">
                  <span className="credential-card__icon">
                    {item.kind === 'Award' ? <Trophy size={21} /> : <Award size={21} />}
                  </span>
                  <div className="credential-card__content">
                    <div className="credential-card__top">
                      <span className="credential-card__kicker">{item.kind}</span>
                      <span className="credential-card__date">{item.date}</span>
                    </div>
                    <h3 className="credential-card__title">{item.title}</h3>
                    <p className="credential-card__issuer">{item.context}</p>
                    {item.org !== item.context ? (
                      <p className="credential-card__org">{item.org}</p>
                    ) : null}
                  </div>
                  <span className="credential-card__status">RECORDED</span>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

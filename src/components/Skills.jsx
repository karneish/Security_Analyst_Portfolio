import { skillGroups } from '../data/portfolio';
import { BookOpen, Code, Layers, Monitor, Network, Shield, Wrench } from './Icons';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const ICONS = {
  shield: Shield,
  network: Network,
  wrench: Wrench,
  monitor: Monitor,
  code: Code,
  layers: Layers,
  book: BookOpen,
};

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="shell">
        <Reveal>
          <SectionHeading
            index="04"
            kicker="SKILLS"
            title="Capability"
            accent="Matrix"
            meta="STACK.MANIFEST"
            accentColor="violet"
            description="The toolkit behind the work — fundamentals, networking, tooling, systems, code, and the frameworks that tie it all together."
          />
        </Reveal>

        <div className="skills-grid">
          {skillGroups.map((group, index) => {
            const Icon = ICONS[group.icon];
            return (
              <Reveal key={group.title} className="skill-cell" delay={index * 60}>
                <article className={`skill-card skill-card--${group.accent}`}>
                  <div className="skill-card__head">
                    <span className="skill-card__icon">
                      <Icon size={19} />
                    </span>
                    <span className="skill-card__index">SKL_{String(index + 1).padStart(2, '0')}</span>
                  </div>

                  <h3 className="skill-card__title">{group.title}</h3>

                  <ul className="skill-card__tags" aria-label={`${group.title} skills`}>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

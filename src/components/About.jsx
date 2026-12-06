import { profile } from '../data/portfolio';
import { Crosshair } from './Icons';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const profileRows = [
  ['handle', 'karneish'],
  ['role', 'cybersecurity_analyst'],
  ['email', 'karneish.sk@gmail.com'],
  ['github', 'karneish'],
  ['location', 'puducherry, in'],
  ['nationality', 'indian'],
  ['education', 'b.tech cse @ rgce&t'],
  ['graduation', '2027'],
  ['focus', 'soc · vapt · ir'],
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="shell">
        <Reveal>
          <SectionHeading
            index="01"
            kicker="ABOUT"
            title="Operator"
            accent="Profile"
            meta="PROFILE.SYS"
            description="Security-first thinking backed by production engineering experience — comfortable across monitoring, investigation, assessment, and remediation."
          />
        </Reveal>

        <div className="about-grid">
          <Reveal className="about-main">
            <p className="about-lead">
              Cybersecurity-focused professional with a foundation in <strong>information security</strong>,{' '}
              <strong>network security</strong>, <strong>security operations</strong>, <strong>threat analysis</strong>,{' '}
              <strong>vulnerability management</strong>, and <strong>incident response</strong>. Hands-on exposure
              through projects involving SIEM implementation, security monitoring, log analysis, network investigation,
              and security assessment using industry-relevant tools and frameworks.
            </p>

            <div className="about-focus">
              <p className="about-focus__label">// FOCUS AREAS</p>
              <ul className="focus-list">
                {profile.focus.map((item) => (
                  <li className="focus-chip" key={item}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="about-note glass-panel">
              <span className="about-note__icon">
                <Crosshair size={20} />
              </span>
              <div>
                <p className="about-note__label">CURRENTLY</p>
                <p className="about-note__text">
                  Pursuing B.Tech CSE at Rajiv Gandhi College of Engineering and Technology, Puducherry — expected
                  graduation 2027.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={130} className="about-side">
            <div className="profile-card">
              <div className="profile-card__bar">
                <span className="profile-card__file">
                  <i /> profile.json
                </span>
                <span>UTF-8 · READ_ONLY</span>
              </div>
              <div className="profile-card__body">
                <span className="profile-card__brace">{'{'}</span>
                {profileRows.map(([key, value]) => (
                  <div className="profile-card__row" key={key}>
                    <span className="profile-card__key">"{key}"</span>
                    <span className="profile-card__colon">:</span>
                    <span className={`profile-card__value ${key === 'focus' ? 'is-accent' : ''}`}>"{value}"</span>
                    <span className="profile-card__comma">,</span>
                  </div>
                ))}
                <span className="profile-card__brace">{'}'}</span>
              </div>
              <div className="profile-card__foot">
                <span className="profile-card__status">
                  <span className="status-dot" /> status: open_to_work
                </span>
                <span>SEC//01</span>
              </div>
            </div>

            <div className="method-card">
              <div className="method-card__head">
                <span>METHOD.LOOP</span>
                <span>04 STAGES</span>
              </div>
              <ol className="method-card__steps">
                {[
                  ['Observe', 'TELEMETRY'],
                  ['Detect', 'SIGNALS'],
                  ['Assess', 'IMPACT'],
                  ['Harden', 'CONTROLS'],
                ].map(([step, tag], index) => (
                  <li key={step}>
                    <span className="method-card__num">{String(index + 1).padStart(2, '0')}</span>
                    <span className="method-card__step">{step}</span>
                    <span className="method-card__tag">{tag}</span>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

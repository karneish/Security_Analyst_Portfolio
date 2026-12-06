import { profile, stats } from '../data/portfolio';
import { ArrowUpRight, Download, Github, Linkedin, Mail } from './Icons';
import Reveal from './Reveal';
import TerminalCard from './TerminalCard';

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="shell hero__inner">
        <div className="hero__content">
          <Reveal delay={40}>
            <div className="hero__meta">
              <span className="status-pill">
                <span className="status-pill__dot" />
                {profile.status}
              </span>
              <span className="hero__meta-text">PUDUCHERRY, IN · 11.94°N 79.81°E</span>
            </div>
          </Reveal>

          <Reveal delay={90}>
            <p className="hero__eyebrow">[ CYBERSECURITY ANALYST // SECURITY CONSOLE ]</p>
          </Reveal>

          <Reveal delay={140}>
            <h1 className="hero__title" id="hero-title">
              <span className="glitch hero__name" data-text="KARNEISH">
                KARNEISH
              </span>
              <span className="hero__title-row">
                <span className="hero__initial">
                  S<span className="hero__dot">.</span>
                </span>
                <span className="hero__role">
                  <span className="hero__role-line">CYBERSECURITY</span>
                  <span className="hero__role-line">ANALYST</span>
                </span>
              </span>
            </h1>
          </Reveal>

          <Reveal delay={210}>
            <p className="hero__lead">
              <span className="hero__lead-strong">
                Security operations, threat detection, and vulnerability assessment
              </span>{' '}
              — built through hands-on labs, research, and real-world engineering.
            </p>
          </Reveal>

          <Reveal delay={270}>
            <div className="hero__actions">
              <a className="btn btn--primary" href="#projects">
                View projects <ArrowUpRight size={15} />
              </a>
              <a className="btn btn--ghost" href={profile.resume} download={profile.resumeName}>
                <Download size={15} /> Download résumé
              </a>
            </div>
          </Reveal>

          <Reveal delay={330}>
            <div className="hero__socials">
              <span className="hero__socials-label">CONNECT //</span>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <Linkedin size={13} /> LinkedIn
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer">
                <Github size={13} /> GitHub
              </a>
              <a href={`mailto:${profile.email}`}>
                <Mail size={13} /> Email
              </a>
            </div>
          </Reveal>

          <Reveal delay={390}>
            <dl className="hero__stats">
              {stats.map((stat) => (
                <div className="hero__stat" key={stat.label}>
                  <dt className="hero__stat-label">{stat.label}</dt>
                  <dd className="hero__stat-value">
                    {stat.value}
                    {stat.suffix ? <span>{stat.suffix}</span> : null}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div className="hero__aside">
          <span className="hero__side-label" aria-hidden="true">
            SEC // PORTFOLIO — 2026
          </span>
          <span className="hero__crosshair" aria-hidden="true">
            +
          </span>

          <Reveal delay={260} className="hero__terminal">
            <TerminalCard />
          </Reveal>

          <span className="floating-chip floating-chip--one" aria-hidden="true">
            [ SOC // ACTIVE ]
          </span>
          <span className="floating-chip floating-chip--two" aria-hidden="true">
            MITRE ATT&amp;CK
          </span>
        </div>
      </div>

      <a className="hero__scroll" href="#about">
        <span>SCROLL TO DECRYPT</span>
        <span className="hero__scroll-line" aria-hidden="true" />
      </a>
    </section>
  );
}

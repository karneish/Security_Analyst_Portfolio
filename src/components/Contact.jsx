import { useEffect, useRef, useState } from 'react';
import { profile } from '../data/portfolio';
import { ArrowUpRight, Check, Copy, Download, Github, Linkedin, MapPin } from './Icons';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const resetTimer = useRef(null);

  useEffect(
    () => () => {
      if (resetTimer.current) window.clearTimeout(resetTimer.current);
    },
    [],
  );

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      if (resetTimer.current) window.clearTimeout(resetTimer.current);
      resetTimer.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="section section--contact">
      <div className="shell">
        <Reveal>
          <SectionHeading
            index="07"
            kicker="CONTACT"
            title="Get in"
            accent="Touch"
            meta="COMMS.OPEN"
            description="Open to cybersecurity analyst roles, SOC internships, and security research collaborations."
          />
        </Reveal>

        <Reveal delay={80}>
          <div className="contact-panel">
            <div className="contact-panel__main">
              <p className="contact-panel__kicker">[ OPEN CHANNEL // RESPONSE READY ]</p>
              <h3 className="contact-panel__title">
                Let&apos;s secure <span>something.</span>
              </h3>
              <p className="contact-panel__copy">
                Based in Puducherry, available remotely. Whether it&apos;s defending systems, investigating traffic, or
                assessing exposure — I&apos;m ready to get to work.
              </p>

              <div className="contact-panel__email">
                <a className="contact-panel__email-link" href={`mailto:${profile.email}`}>
                  {profile.email}
                </a>
                <button
                  type="button"
                  className={`copy-btn ${copied ? 'is-copied' : ''}`}
                  onClick={copyEmail}
                  aria-label={copied ? 'Email address copied' : 'Copy email address'}
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="contact-panel__actions">
                <a className="btn btn--primary" href={`mailto:${profile.email}`}>
                  Initiate contact <ArrowUpRight size={15} />
                </a>
                <a className="btn btn--ghost" href={profile.resume} download={profile.resumeName}>
                  <Download size={15} /> Résumé
                </a>
              </div>
            </div>

            <div className="contact-panel__side">
              <a className="contact-link" href={profile.linkedin} target="_blank" rel="noreferrer">
                <span className="contact-link__icon">
                  <Linkedin size={17} />
                </span>
                <span className="contact-link__content">
                  <span className="contact-link__label">LINKEDIN</span>
                  <span className="contact-link__value">{profile.linkedinLabel}</span>
                </span>
                <ArrowUpRight size={15} className="contact-link__arrow" />
              </a>

              <a className="contact-link" href={profile.github} target="_blank" rel="noreferrer">
                <span className="contact-link__icon">
                  <Github size={17} />
                </span>
                <span className="contact-link__content">
                  <span className="contact-link__label">GITHUB</span>
                  <span className="contact-link__value">{profile.githubLabel}</span>
                </span>
                <ArrowUpRight size={15} className="contact-link__arrow" />
              </a>

              <div className="contact-link contact-link--static">
                <span className="contact-link__icon">
                  <MapPin size={17} />
                </span>
                <span className="contact-link__content">
                  <span className="contact-link__label">LOCATION</span>
                  <span className="contact-link__value">{profile.location}</span>
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

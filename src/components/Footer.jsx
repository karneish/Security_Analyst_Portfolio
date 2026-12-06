import { useEffect, useState } from 'react';
import { navLinks, profile } from '../data/portfolio';
import { Github, Linkedin, Mail } from './Icons';

function formatIST() {
  return new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
    timeZone: 'Asia/Kolkata',
  }).format(new Date());
}

function LocalClock() {
  const [time, setTime] = useState(formatIST);

  useEffect(() => {
    const timer = window.setInterval(() => setTime(formatIST()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return <span>{time} IST</span>;
}

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="site-footer__top">
          <a className="footer-brand" href="#top">
            <span className="brand__mark">KS</span>
            <span className="footer-brand__text">
              <strong>KARNEISH S</strong>
              <span>CYBERSECURITY ANALYST</span>
            </span>
          </a>

          <nav className="footer-nav" aria-label="Footer navigation">
            {navLinks.map((link) => (
              <a key={link.id} href={`#${link.id}`}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="footer-socials">
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <Linkedin size={17} />
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <Github size={17} />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email Karneish">
              <Mail size={17} />
            </a>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>© {new Date().getFullYear()} KARNEISH S · ALL SYSTEMS NOMINAL</p>
          <p className="footer-status">
            <span className="status-dot" /> AVAILABLE FOR OPPORTUNITIES
          </p>
          <p className="footer-time">
            <LocalClock /> · PUDUCHERRY, IN
          </p>
        </div>
      </div>
    </footer>
  );
}

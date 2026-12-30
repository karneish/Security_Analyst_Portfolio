import { useEffect, useState } from 'react';
import { navLinks, profile } from '../data/portfolio';
import { Close, Download, Github, Linkedin, Mail, Menu } from './Icons';
import ScrollProgress from './ScrollProgress';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);

      const probe = window.scrollY + window.innerHeight * 0.32;
      let current = '';

      for (const link of navLinks) {
        const section = document.getElementById(link.id);
        if (!section) continue;
        const top = section.getBoundingClientRect().top + window.scrollY;
        if (top <= probe) current = link.id;
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 120) {
        current = 'contact';
      }

      setActive(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <ScrollProgress />
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="shell nav-shell">
          <nav className="nav-pill" aria-label="Primary navigation">
            <a href="#top" className="brand" onClick={() => setOpen(false)}>
              <span className="brand__mark">KS</span>
              <span className="brand__text">
                KARNEISH<span>//SEC</span>
              </span>
            </a>

            <ul className="nav-links">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className={active === link.id ? 'is-active' : ''}
                    aria-current={active === link.id ? 'true' : undefined}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <a className="nav-resume" href={profile.resume} download={profile.resumeName}>
              <Download size={14} />
              <span>Résumé</span>
            </a>

            <ThemeToggle />

            <button
              type="button"
              className="nav-toggle"
              aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <Close size={20} /> : <Menu size={20} />}
            </button>
          </nav>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`mobile-menu ${open ? 'is-open' : ''}`}
        inert={!open}
      >
        <div className="mobile-menu__inner shell">
          <p className="mobile-menu__kicker">[ NAVIGATION // ALL ROUTES ]</p>
          <ul className="mobile-menu__links">
            {navLinks.map((link, index) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={() => setOpen(false)}
                  style={{ transitionDelay: open ? `${100 + index * 40}ms` : '0ms' }}
                >
                  <span className="mobile-menu__index">{String(index + 1).padStart(2, '0')}</span>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="mobile-menu__footer">
            <a className="btn btn--primary" href={profile.resume} download={profile.resumeName}>
              <Download size={15} /> Download résumé
            </a>
            <div className="mobile-menu__socials">
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <Linkedin size={18} />
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <Github size={18} />
              </a>
              <a href={`mailto:${profile.email}`} aria-label="Email">
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

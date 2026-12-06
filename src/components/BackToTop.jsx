import { useEffect, useState } from 'react';
import { ArrowUp } from './Icons';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      href="#top"
      className={`back-to-top ${visible ? 'is-visible' : ''}`}
      aria-label="Back to top"
    >
      <ArrowUp size={17} />
    </a>
  );
}

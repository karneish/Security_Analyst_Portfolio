import { useEffect, useRef } from 'react';

export default function CursorGlow() {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    if (!window.matchMedia('(pointer: fine)').matches) return undefined;

    let frame = 0;

    const onMove = (event) => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        node.style.transform = `translate3d(${event.clientX - 300}px, ${event.clientY - 300}px, 0)`;
        frame = 0;
      });
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={ref} className="cursor-glow" aria-hidden="true" />;
}

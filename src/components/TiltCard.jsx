import { useRef } from 'react';

export default function TiltCard({ children, className = '', max = 4 }) {
  const ref = useRef(null);

  const handleMove = (event) => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const rect = node.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    node.style.setProperty('--tilt-x', `${(0.5 - py) * max}deg`);
    node.style.setProperty('--tilt-y', `${(px - 0.5) * max}deg`);
    node.style.setProperty('--spot-x', `${px * 100}%`);
    node.style.setProperty('--spot-y', `${py * 100}%`);
  };

  const handleLeave = () => {
    const node = ref.current;
    if (!node) return;
    node.style.setProperty('--tilt-x', '0deg');
    node.style.setProperty('--tilt-y', '0deg');
  };

  return (
    <div
      ref={ref}
      className={`tilt-card ${className}`.trim()}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      {children}
    </div>
  );
}

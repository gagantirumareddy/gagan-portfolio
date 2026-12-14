import { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [visible, setVisible] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReduced) return;

    const handleMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!visible) setVisible(true);
      const target = e.target.closest('a, button, input, textarea, [role="button"]');
      setHoveringInteractive(Boolean(target));
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 hidden lg:block"
    >
      <div
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#B7FF4A]/45 transition-transform duration-150 ease-out"
        style={{
          left: pos.x,
          top: pos.y,
          width: hoveringInteractive ? 40 : 26,
          height: hoveringInteractive ? 40 : 26,
          backgroundColor: hoveringInteractive
            ? 'rgba(183, 255, 74, 0.08)'
            : 'transparent',
        }}
      />
      <div
        className="absolute h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#B7FF4A]"
        style={{ left: pos.x, top: pos.y }}
      />
    </div>
  );
}

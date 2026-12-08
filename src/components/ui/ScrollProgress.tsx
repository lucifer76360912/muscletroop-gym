import React, { useEffect, useState } from 'react';

export const ScrollProgress: React.FC = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setProgress(ratio);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className="fixed top-0 left-0 right-0 z-[60] h-[2.5px] bg-[#090A0C]/5 pointer-events-none"
      aria-hidden="true"
    >
      <div
        className="h-full bg-[#C6FF38] origin-left transition-transform duration-75 shadow-[0_0_8px_rgba(198,255,54,0.6)]"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
};

'use client';

import { useEffect, useRef } from 'react';

export default function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      if (barRef.current) {
        barRef.current.style.width = `${Math.min(progress, 100).toFixed(2)}%`;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    // Run once initially to set correct progress if scrolled on mount
    onScroll();

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return <div className="scroll-progress-bar" ref={barRef} style={{ width: '0%' }} />;
}

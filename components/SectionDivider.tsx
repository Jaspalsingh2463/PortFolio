'use client';

import { useEffect, useRef, useState } from 'react';

export default function SectionDivider() {
  const ref = useRef<HTMLDivElement>(null);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimate(true);
          if (ref.current) {
            observer.unobserve(ref.current);
          }
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={ref} className={`section-divider ${animate ? 'animate' : ''}`}>
      <div className="section-divider-line" />
      <div className="section-divider-dot" />
    </div>
  );
}

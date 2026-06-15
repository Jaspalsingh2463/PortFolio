'use client';

import { useEffect } from 'react';

export default function RevealObserver() {
  useEffect(() => {
    document.querySelectorAll('section').forEach(section => {
      section.querySelectorAll<HTMLElement>('.fade-in').forEach((el, index) => {
        el.style.setProperty('--stagger-delay', `${index * 80}ms`);
      });
    });

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return null;
}

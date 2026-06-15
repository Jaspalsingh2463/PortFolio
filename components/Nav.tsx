'use client';

import { useEffect, useState } from 'react';

const navItems = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#exploring', label: 'Exploring' },
  { href: '#blog', label: 'Blog' },
  { href: '#contact', label: 'Contact' }
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('portfolio-theme') as 'dark' | 'light' | null;
    const initial = saved || 'dark';
    setTheme(initial);
    document.body.classList.toggle('light-mode', initial === 'light');
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('section[id]'));
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 768) setOpen(false);
    };

    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    document.body.classList.toggle('light-mode', next === 'light');
    localStorage.setItem('portfolio-theme', next);
  };

  const renderLinks = (className: string) => (
    <div className={className}>
      {navItems.map(item => (
        <a
          key={item.href}
          href={item.href}
          className={activeSection === item.href.slice(1) ? 'active' : ''}
          onClick={() => setOpen(false)}
        >
          {item.label}
        </a>
      ))}
    </div>
  );

  return (
    <>
      <nav>
        <div className="nav-logo">
          <span>~/ </span>jaspal-singh<span>.dev</span>
        </div>
        <div className="nav-actions">
          {renderLinks('nav-links')}
          <button
            className="theme-toggle"
            type="button"
            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            onClick={toggleTheme}
          >
            {theme === 'light' ? '◐' : '☀'}
          </button>
          <button
            className={`nav-toggle${open ? ' active' : ''}`}
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="nav-overlay"
            onClick={() => setOpen(value => !value)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      <div
        className={`nav-overlay${open ? ' open' : ''}`}
        id="nav-overlay"
        aria-hidden={!open}
        onClick={event => {
          if (event.target === event.currentTarget) setOpen(false);
        }}
      >
        {renderLinks('nav-overlay-links')}
      </div>
    </>
  );
}

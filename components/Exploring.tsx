'use client';

import { useRef } from 'react';
import { useInView } from '@/hooks/useInView';

const domains = [
  {
    icon: '🤖',
    color: 'var(--purple)',
    border: 'rgba(176,111,255,0.3)',
    title: 'Artificial Intelligence & Machine Learning',
    desc: 'Just started exploring AI/ML concepts, tools, and practical ways intelligent systems can solve real problems.',
    progress: 15,
    status: 'Just Started'
  },
  {
    icon: '⚡',
    color: 'var(--amber)',
    border: 'rgba(255,183,0,0.3)',
    title: 'Data Structures & Algorithms',
    desc: 'Learning problem-solving patterns, core data structures, and algorithmic thinking through regular practice.',
    progress: 50,
    status: 'Mid Way'
  },
  {
    icon: '🔗',
    color: 'var(--cyan)',
    border: 'rgba(0,212,255,0.3)',
    title: 'App Development',
    desc: 'Beginner-level app development with Flutter, focusing on fundamentals, layouts, and simple user flows.',
    progress: 30,
    status: 'Beginner'
  },
  {
    icon: '🧬',
    color: 'var(--green)',
    border: 'rgba(0,255,157,0.3)',
    title: 'Self-Growth & Personal Development',
    desc: 'Forever learning better habits, clearer thinking, consistency, and ways to grow as a person and developer.',
    progress: 100,
    status: 'Forever Learning'
  }
];

export default function Exploring() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { threshold: 0.2 });

  return (
    <section id="exploring">
      <div className="section-label fade-in">05 · Currently Exploring</div>
      <p className="explore-intro fade-in">New domains I'm diving into — part curiosity, part consistent learning.</p>
      <div className="explore-grid fade-in" ref={ref}>
        {domains.map(domain => (
          <div
            className="explore-card"
            data-tag={domain.icon}
            style={{ borderColor: domain.border }}
            key={domain.title}
          >
            <div className="explore-icon">{domain.icon}</div>
            <div className="explore-domain" style={{ color: domain.color }}>{domain.title}</div>
            <div className="explore-desc">{domain.desc}</div>
            <div className="explore-progress">
              <div className="progress-label"><span>Progress</span><span>{domain.progress}%</span></div>
              <div className="progress-bar-wrap">
                <div
                  className="progress-fill"
                  style={{
                    background: domain.color,
                    transform: visible ? `scaleX(${domain.progress / 100})` : 'scaleX(0)'
                  }}
                />
              </div>
            </div>
            <span className="explore-status" style={{ color: domain.color, borderColor: domain.color }}>
              {domain.status}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

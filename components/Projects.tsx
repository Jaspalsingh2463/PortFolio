'use client';

import { MouseEvent, useMemo, useState } from 'react';

const projects = [
  {
    id: 'PRJ-001',
    title: 'Portfolio Site',
    desc: 'A personal terminal-style portfolio built to showcase my learning journey, skills, projects, and contact links.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Portfolio'],
    links: [
      { href: '#hero', label: '// live →' },
      { href: 'https://github.com/Jaspalsingh2463', label: '// github →' }
    ],
    featured: true
  },
  {
    id: 'PRJ-002',
    title: 'AlgoQuest — DSAverse 3D',
    desc: 'A 3D open-world learning game built for HackMol 7.0. Explore a procedural terrain, drive to themed city blocks (Arrays, Graphs, Trees), and learn DSA through interactive 3D environments. Team project — my contributions: frontend arrays section + team coordination.',
    tags: ['React', 'Three.js', 'Game Dev', 'DSA', 'Hackathon'],
    links: [
      { href: 'https://the-dominators-hackmol-7-0.vercel.app', label: '// live →' },
      { href: 'https://github.com/Jaspalsingh2463/ALGOQUEST_HACKMOL_7.0', label: '// github →' }
    ],
    featured: true
  },
  {
    id: 'PRJ-003',
    title: 'AI Health Risk Assessment',
    desc: 'Symptom-based disease prediction web app. Select symptoms, age, and city — get an AI diagnosis (Decision Tree ML), risk level (High/Moderate/Low), confidence score, and nearby hospital recommendations across 6 Indian states.',
    tags: ['Python', 'Flask', 'Machine Learning', 'AI', 'Healthcare'],
    links: [
      { href: 'https://github.com/Jaspalsingh2463/HealthCare-App', label: '// github →' }
    ],
    featured: false
  },
  {
    id: 'PRJ-004',
    title: 'RouteIQ — Smart Delivery Predictor',
    desc: 'AI-powered last-mile delivery optimization system built for HackHelix 2025. Predicts delivery failure probability using XGBoost ML models, scores customer reliability, and re-optimizes routes in real-time via WebSockets and Twilio SMS alerts. Targets reducing delivery failures from 18–22% to under 6%.',
    tags: ['Python', 'FastAPI', 'XGBoost', 'React', 'WebSocket', 'Hackathon'],
    links: [
      { href: 'https://github.com/Jaspalsingh2463/hackhelix-routeiq', label: '// github →' }
    ],
    featured: false
  }
];

export default function Projects() {
  const [filter, setFilter] = useState('all');
  const filters = useMemo(() => {
    const counts = new Map<string, number>();
    projects.forEach(project => project.tags.forEach(tag => counts.set(tag, (counts.get(tag) || 0) + 1)));
    return [
      { label: 'All', value: 'all', count: projects.length },
      ...Array.from(counts.entries())
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([label, count]) => ({ label, value: label.toLowerCase(), count }))
    ];
  }, []);

  const visibleCount = projects.filter(project =>
    filter === 'all' || project.tags.map(tag => tag.toLowerCase()).includes(filter)
  ).length;

  return (
    <section id="projects">
      <div className="section-label fade-in">03 · Projects</div>
      <div className="project-filters fade-in" aria-label="Project filters">
        {filters.map(item => (
          <button
            className={`filter-btn${filter === item.value ? ' active' : ''}`}
            type="button"
            data-filter={item.value}
            key={item.value}
            onClick={() => setFilter(item.value)}
          >
            {item.label} ({item.count})
          </button>
        ))}
      </div>
      <div className={`projects-empty${visibleCount === 0 ? ' visible' : ''}`}>
        // no projects found for this filter
      </div>
      <div className="projects-grid fade-in">
        {projects.map(project => {
          const visible = filter === 'all' || project.tags.map(tag => tag.toLowerCase()).includes(filter);
          return <ProjectCard project={project} visible={visible} key={project.id} />;
        })}
      </div>
    </section>
  );
}

function ProjectCard({ project, visible }: { project: (typeof projects)[number]; visible: boolean }) {
  const onMove = (event: MouseEvent<HTMLDivElement>) => {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    const rotateY = ((event.clientX - rect.left) / rect.width - 0.5) * 10;
    const rotateX = ((event.clientY - rect.top) / rect.height - 0.5) * -10;

    card.style.setProperty('--mx', `${x.toFixed(1)}%`);
    card.style.setProperty('--my', `${y.toFixed(1)}%`);
    card.style.transition = 'border-color 0.3s, transform 0.08s ease';
    card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
  };

  const onLeave = (event: MouseEvent<HTMLDivElement>) => {
    event.currentTarget.style.transition = 'border-color 0.3s, transform 0.4s ease';
    event.currentTarget.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
  };

  return (
    <div
      className={`project-card${visible ? '' : ' filtered-out'}`}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {project.featured && <div className="featured-badge">Featured</div>}
      <div className="project-id">{project.id}</div>
      <div className="project-title">{project.title}</div>
      <div className="project-desc">{project.desc}</div>
      <div className="project-tags">
        {project.tags.map(tag => (
          <span className="tag" key={tag}>{tag}</span>
        ))}
      </div>
      <div className="project-links">
        {project.links.map(link => (
          <a href={link.href} className="project-link" key={link.label}>
            {link.label}
          </a>
        ))}
      </div>
    </div>
  );
}

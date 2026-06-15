'use client';

import { useState, useEffect, useRef } from 'react';

interface Skill {
  name: string;
  value: number;
}

interface SkillCategory {
  label: string;
  color: string;
  colorHex: string;
  skills: Skill[];
}

const skillCategories: SkillCategory[] = [
  {
    label: 'Frontend',
    color: 'var(--cyan)',
    colorHex: '#00d4ff',
    skills: [
      { name: 'HTML', value: 55 },
      { name: 'CSS Basics', value: 40 },
      { name: 'JavaScript', value: 30 },
      { name: 'Responsive Design', value: 35 }
    ]
  },
  {
    label: 'Backend',
    color: 'var(--green)',
    colorHex: '#00ff9d',
    skills: [
      { name: 'Python Core', value: 60 },
      { name: 'C', value: 50 },
      { name: 'C++', value: 50 },
      { name: 'Backend Basics', value: 25 }
    ]
  },
  {
    label: 'AI / ML',
    color: 'var(--purple)',
    colorHex: '#b06fff',
    skills: [
      { name: 'AI Concepts', value: 20 },
      { name: 'ML Basics', value: 15 },
      { name: 'Python for AI', value: 25 },
      { name: 'Automation', value: 20 }
    ]
  },
  {
    label: 'DevOps & Tools',
    color: 'var(--amber)',
    colorHex: '#ffb700',
    skills: [
      { name: 'Git / GitHub', value: 40 },
      { name: 'Flutter', value: 30 },
      { name: 'VS Code', value: 45 },
      { name: 'Linux / Terminal', value: 30 }
    ]
  }
];

const rgbaColors: Record<string, string> = {
  'Frontend': 'rgba(0, 212, 255, 0.15)',
  'Backend': 'rgba(0, 255, 157, 0.15)',
  'AI / ML': 'rgba(176, 111, 255, 0.15)',
  'DevOps & Tools': 'rgba(255, 183, 0, 0.15)'
};

export default function Skills() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [triggerBarAnimation, setTriggerBarAnimation] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const activeCategory = skillCategories[activeIndex];

  // Transition bars on category change
  useEffect(() => {
    setTriggerBarAnimation(false);
    const timer = setTimeout(() => setTriggerBarAnimation(true), 50);
    return () => clearTimeout(timer);
  }, [activeIndex]);

  // Render canvas chart
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const drawChart = (easedProgress: number) => {
      // Clear
      ctx.clearRect(0, 0, 420, 420);

      const cx = 210;
      const cy = 210;
      const radius = 160;
      const skills = activeCategory.skills;

      // 1. Draw background grid (5 levels)
      for (let i = 1; i <= 5; i++) {
        const levelRadius = (i / 5) * radius;
        ctx.beginPath();
        for (let j = 0; j < 4; j++) {
          const angle = (2 * Math.PI * j / 4) - (Math.PI / 2);
          const x = cx + levelRadius * Math.cos(angle);
          const y = cy + levelRadius * Math.sin(angle);
          if (j === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.closePath();
        ctx.strokeStyle = '#1a2e3d';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // 2. Draw axis lines
      ctx.beginPath();
      for (let j = 0; j < 4; j++) {
        const angle = (2 * Math.PI * j / 4) - (Math.PI / 2);
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + radius * Math.cos(angle), cy + radius * Math.sin(angle));
      }
      ctx.strokeStyle = '#1a2e3d';
      ctx.lineWidth = 1;
      ctx.stroke();

      // 3. Draw axis labels
      ctx.font = '12px "JetBrains Mono", monospace';
      ctx.fillStyle = '#5a7a8a';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (let j = 0; j < 4; j++) {
        const angle = (2 * Math.PI * j / 4) - (Math.PI / 2);
        const x = cx + 184 * Math.cos(angle);
        const y = cy + 184 * Math.sin(angle);
        ctx.fillText(skills[j].name, x, y);
      }

      // 4. Draw data polygon
      ctx.beginPath();
      const points: { x: number; y: number }[] = [];
      for (let j = 0; j < 4; j++) {
        const angle = (2 * Math.PI * j / 4) - (Math.PI / 2);
        const targetValue = skills[j].value;
        const currentValue = targetValue * easedProgress;
        const x = cx + (currentValue / 100 * radius) * Math.cos(angle);
        const y = cy + (currentValue / 100 * radius) * Math.sin(angle);
        points.push({ x, y });
        if (j === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.closePath();
      ctx.fillStyle = rgbaColors[activeCategory.label];
      ctx.fill();
      ctx.strokeStyle = activeCategory.colorHex;
      ctx.lineWidth = 2;
      ctx.stroke();

      // Draw outer-ringed vertices
      const bg2Color = getComputedStyle(document.body).getPropertyValue('--bg2').trim() || '#0a1218';
      points.forEach(pt => {
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 5, 0, 2 * Math.PI);
        ctx.fillStyle = activeCategory.colorHex;
        ctx.fill();
        ctx.strokeStyle = bg2Color;
        ctx.lineWidth = 2;
        ctx.stroke();
      });

      // 5. Draw percentage labels along the right axis (angle = 0)
      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.fillStyle = '#3a5a6a';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'bottom';
      for (let i = 1; i <= 5; i++) {
        const levelRadius = (i / 5) * radius;
        ctx.fillText(`${i * 20}%`, cx + levelRadius + 4, cy - 4);
      }
    };

    // Sharp rendering scale handler
    const dpr = window.devicePixelRatio || 1;
    canvas.width = 420 * dpr;
    canvas.height = 420 * dpr;
    ctx.scale(dpr, dpr);

    let startTime: number | null = null;
    const animate = (time: number) => {
      if (!startTime) startTime = time;
      const elapsed = time - startTime;
      const progress = Math.min(1, elapsed / 900);
      const easedProgress = 1 - Math.pow(1 - progress, 3);

      drawChart(easedProgress);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      }
    };

    animationFrameId = requestAnimationFrame(animate);

    const handleResize = () => {
      drawChart(1);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [activeIndex]);

  return (
    <section id="skills">
      <div className="section-label fade-in">02 · Skills</div>

      <div className="skills-category-btns fade-in">
        {skillCategories.map((cat, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={cat.label}
              className={`skills-category-btn${isActive ? ' active' : ''}`}
              style={isActive ? { borderColor: cat.color, color: cat.color } : {}}
              onClick={() => setActiveIndex(idx)}
            >
              <span
                className="skills-cat-dot"
                style={{ background: cat.color }}
              />
              {cat.label}
            </button>
          );
        })}
      </div>

      <div className="skills-layout fade-in">
        <div className="skills-chart-wrap">
          <canvas ref={canvasRef} style={{ width: '420px', height: '420px' }} />
        </div>

        <div className="skills-legend">
          {activeCategory.skills.map((skill) => (
            <div className="skills-legend-item" key={skill.name}>
              <div className="skills-legend-label">
                <span className="skills-legend-name">{skill.name}</span>
                <span className="skills-legend-val">[{skill.value} / 100]</span>
              </div>
              <div className="skills-legend-track">
                <div
                  className="skills-legend-bar"
                  style={{
                    width: triggerBarAnimation ? `${skill.value}%` : '0%',
                    background: activeCategory.color
                  }}
                />
              </div>
            </div>
          ))}
          <div className="skills-legend-note">
            Values represent current learning progress, not years of experience.
          </div>
        </div>
      </div>
    </section>
  );
}

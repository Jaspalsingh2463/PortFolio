'use client';

import { useState, useEffect, MouseEvent } from 'react';

interface BlogPost {
  id: string;
  title: string;
  date: string;
  tags: string[];
  readTime: string;
  excerpt: string;
  content: string;
}

const blogPosts: BlogPost[] = [
  {
    id: 'post-001',
    title: 'Why I Started This Portfolio',
    date: 'June 2025',
    tags: ['Journey', 'Meta'],
    readTime: '3 min read',
    excerpt: 'The story behind building this terminal-style portfolio — what I wanted to say, and how I decided to say it in code.',
    content: `
      <p>Every developer needs a home on the internet. This is mine.</p>
      <p>I built this portfolio not just to list my skills, but to show how I think. The terminal aesthetic wasn't just for style — it reflects how I actually spend my time: in editors, in terminals, in documentation tabs.</p>
      <h3>Why terminal-style?</h3>
      <p>Most portfolio sites feel like resumes with animations. I wanted mine to feel like something I actually use. A place where the medium matches the message.</p>
      <h3>What's next</h3>
      <p>This blog is where I'll document what I'm learning — DSA, AI concepts, app development, and anything else that catches my attention. If even one post helps someone else, that's enough.</p>
    `
  },
  {
    id: 'post-002',
    title: 'What I Learned Building AlgoQuest at HackMol 7.0',
    date: 'May 2025',
    tags: ['Hackathon', 'Three.js', 'Learning'],
    readTime: '5 min read',
    excerpt: '24 hours, a team of strangers, and a 3D world built with React Three Fiber. Here is what actually happened.',
    content: `
      <p>HackMol 7.0 was my first serious hackathon. Our idea: a 3D open-world game where you learn Data Structures by physically exploring them.</p>
      <h3>The idea</h3>
      <p>Most DSA learning is abstract — arrays are boxes, trees are diagrams. We wanted to make them physical. Drive to the Arrays city. Walk into the Graphs district. Learn by doing, not watching.</p>
      <h3>What I built</h3>
      <p>My contributions included managing the frontend and handling all the array part. Working with React Three Fiber was new territory — the mental model of a 3D scene as a React component tree took a few hours to click.</p>
      <h3>The lesson</h3>
      <p>Hackathons are not about finishing. They are about learning what you can build under pressure. We shipped something real and I came out knowing Three.js exists and what it can do.</p>
    `
  }
];

export default function Blog() {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  useEffect(() => {
    if (selectedPost) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedPost]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedPost(null);
      }
    };
    if (selectedPost) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedPost]);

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
    <section id="blog">
      <div className="section-label fade-in">08 · Blog</div>
      <p className="blog-intro fade-in">Thoughts, learnings, and notes from the journey.</p>

      <div className="blog-grid">
        {blogPosts.map((post) => (
          <div
            className="blog-card fade-in"
            key={post.id}
            onClick={() => setSelectedPost(post)}
            onMouseMove={onMove}
            onMouseLeave={onLeave}
          >
            <div className="blog-card-date">{post.date}</div>
            <div className="blog-card-title">{post.title}</div>
            <div className="blog-card-tags">
              {post.tags.map((tag) => (
                <span className="tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
            <div className="blog-card-meta">{post.readTime}</div>
            <div className="blog-card-excerpt">{post.excerpt}</div>
            <button
              className="project-link blog-read-more"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedPost(post);
              }}
            >
              // read more →
            </button>
          </div>
        ))}
      </div>

      {selectedPost && (
        <div className="blog-modal-overlay" onClick={() => setSelectedPost(null)}>
          <div className="blog-modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="blog-modal-header">
              <h2 className="blog-modal-title">{selectedPost.title}</h2>
              <div className="blog-modal-meta">
                {selectedPost.date} · {selectedPost.tags.join(', ')} · {selectedPost.readTime}
              </div>
              <button
                className="blog-modal-close"
                onClick={() => setSelectedPost(null)}
              >
                ×
              </button>
            </div>
            <div
              className="blog-modal-content"
              dangerouslySetInnerHTML={{ __html: selectedPost.content }}
            />
          </div>
        </div>
      )}
    </section>
  );
}

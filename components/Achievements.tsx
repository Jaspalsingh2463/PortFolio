const commits = [
  {
    hash: 'a3f9b12',
    date: '2026 · Present',
    msg: 'Building my personal portfolio',
    detail: 'Creating a terminal-inspired portfolio to showcase my learning journey, technical interests, and contact links.',
    prefix: 'feat:'
  },
  {
    hash: 'c8d2e45',
    date: '2026 · Present',
    msg: 'Learning app development and DSA',
    detail: 'Practicing core programming concepts while exploring Flutter app development and data structures.',
    prefix: 'feat:'
  },
  {
    hash: 'f1a0c73',
    date: '2026 · Present',
    msg: 'Exploring AI and automation',
    detail: 'Starting with AI/ML basics and looking for practical ways to turn ideas into useful solutions.',
    prefix: 'feat:'
  },
  {
    hash: '72be910',
    date: '2025 · 2026',
    msg: 'Attended 3+ hackathons',
    detail: 'Participated in technical competitions to learn faster, collaborate with peers, and solve real-world problems.',
    prefix: 'feat:'
  },
  {
    hash: '39ac114',
    date: '2025 · Present',
    msg: 'Started growing as a student developer',
    detail: 'Building core knowledge in Python, C, C++, HTML, and app development while staying open to new domains.',
    prefix: 'init:'
  }
];

export default function Achievements() {
  return (
    <section id="achievements">
      <div className="section-label fade-in">04 · Achievements</div>
      <p className="fade-in mb-2 mt-2 text-xs text-muted">
        <span className="text-green">git log</span> --all --achievements --author="Jaspal singh"
      </p>
      <div className="timeline fade-in">
        {commits.map(commit => (
          <div className="commit" key={commit.hash}>
            <div className="commit-meta">
              <div className="commit-dot" />
              <div className="commit-hash">{commit.hash}</div>
            </div>
            <div className="commit-body">
              <div className="commit-date">{commit.date}</div>
              <div className="commit-msg">
                <span className="feat">{commit.prefix}</span> {commit.msg}
              </div>
              <div className="commit-detail">{commit.detail}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

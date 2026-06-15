import type { GitHubStats } from '@/lib/github';

const repoAccentColors = ['var(--cyan)', 'var(--green)', 'var(--purple)'];

function truncate(value: string | null, limit = 60) {
  const text = value || 'No description yet';
  return text.length > limit ? `${text.slice(0, limit - 1)}…` : text;
}

export default function About({ stats }: { stats: GitHubStats }) {
  return (
    <section id="about">
      <div className="section-label fade-in">01 · About</div>
      <div className="about-grid fade-in">
        <div className="terminal-card">
          <div className="terminal-header">
            <div className="t-dot t-red" />
            <div className="t-dot t-yellow" />
            <div className="t-dot t-green" />
            <span className="terminal-title">about.json</span>
          </div>
          <div className="terminal-body">
            <div className="t-line">
              <span className="t-prompt">$</span>
              <span className="t-cmd">cat about.json</span>
            </div>
            <br />
            <div className="text-dim">{'{'}</div>
            <div className="pl-4">
              <div><span className="t-key">"name"</span>: <span className="t-val">"Jaspal singh"</span>,</div>
              <div><span className="t-key">"location"</span>: <span className="t-val">"Jalandhar, Punjab"</span>,</div>
              <div><span className="t-key">"role"</span>: <span className="t-val">"2nd year IT student"</span>,</div>
              <div><span className="t-key">"university"</span>: <span className="t-accent">"Dr. B. R. Ambedkar National Institute of Technology Jalandhar"</span>,</div>
              <div><span className="t-key">"email"</span>: <span className="t-val">"jaspalsingh2463@gmail.com"</span>,</div>
              <div><span className="t-key">"interests"</span>: [</div>
              <div className="pl-4">
                <div><span className="t-val">"AI & Automation"</span>, <span className="t-val">"Web Development"</span>,</div>
                <div><span className="t-val">"Open Source Contributions"</span>, <span className="t-val">"Hackathons & Technical Competitions"</span></div>
              </div>
              <div>],</div>
              <div><span className="t-key">"available"</span>: <span className="t-green-text">true</span></div>
            </div>
            <div className="text-dim">{'}'}</div>
          </div>
        </div>

        <div>
          <div className="terminal-card mb-6">
            <div className="terminal-header">
              <div className="t-dot t-red" />
              <div className="t-dot t-yellow" />
              <div className="t-dot t-green" />
              <span className="terminal-title">quick_stats.sh</span>
            </div>
            <div className="terminal-body">
              <div className="grid grid-cols-2 gap-6">
                <Stat value={stats.publicRepos} label="Public Repos" color="var(--cyan)" />
                <Stat value={stats.totalStars} label="Total Stars" color="var(--green)" />
                <Stat value={stats.followers} label="Followers" color="var(--purple)" />
                <Stat value="∞" label="Cups of Tea" color="var(--amber)" />
              </div>
            </div>
          </div>

          <div className="terminal-card">
            <div className="terminal-header">
              <div className="t-dot t-red" />
              <div className="t-dot t-yellow" />
              <div className="t-dot t-green" />
              <span className="terminal-title">currently.sh</span>
            </div>
            <div className="terminal-body text-xs">
              <Line label="Building" value="New projects + deepening skills" color="var(--cyan)" />
              <Line label="Learning" value="App dev + DSA" color="var(--green)" />
              <Line label="Reading" value="Atomic Habits" color="var(--purple)" />
              <Line label="Open to" value="AI & Automation, Web Development, Open Source, Hackathons" color="var(--amber)" />
            </div>
          </div>

          <div className="terminal-card mt-6">
            <div className="terminal-header">
              <div className="t-dot t-red" />
              <div className="t-dot t-yellow" />
              <div className="t-dot t-green" />
              <span className="terminal-title">top_repos.sh</span>
            </div>
            <div className="terminal-body text-xs">
              <div className="t-line">
                <span className="t-prompt">$</span>
                <span className="t-cmd">github top --limit 3</span>
              </div>
              <br />
              <div className="repo-list">
                {stats.topRepos.map((repo, index) => (
                  <div className="repo-item" key={repo.name}>
                    <div className="repo-head">
                      <span className="repo-name">{repo.name}</span>
                      <span className="repo-stars">★ {repo.stars}</span>
                    </div>
                    <div className="repo-desc">{truncate(repo.description)}</div>
                    <span className="repo-lang">
                      <span
                        className="repo-lang-dot"
                        style={{ background: repoAccentColors[index % repoAccentColors.length] }}
                      />
                      {repo.language || 'Unknown'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label, color }: { value: number | string; label: string; color: string }) {
  return (
    <div>
      <div className="font-display text-3xl font-extrabold" style={{ color }}>
        {value}
      </div>
      <div className="text-[11px] text-muted">{label}</div>
    </div>
  );
}

function Line({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="t-line">
      <span className="t-prompt">▶</span>
      <span className="ml-1.5 text-text">
        {label}: <span style={{ color }}>{value}</span>
      </span>
    </div>
  );
}

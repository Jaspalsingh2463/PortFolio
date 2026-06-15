const statuses = [
  ['☕', 'Fuel Level', '97%', 'var(--amber)'],
  ['🎯', 'Current Mode', 'Learning and exploring', 'var(--green)'],
  ['🌐', 'Availability', 'Open for work anytime', 'var(--cyan)'],
  ['🎵', 'Coding Soundtrack', 'Melodious', 'var(--purple)'],
  ['📍', 'Location', 'Jalandhar, Punjab', 'var(--text)'],
  ['🔋', 'Energy', 'Learning charged', 'var(--green)']
] as const;

export default function SystemStatus() {
  return (
    <section id="status" className="!min-h-0">
      <div className="section-label fade-in">06 · System Status</div>
      <div className="status-grid fade-in">
        {statuses.map(([icon, key, value, color]) => (
          <div className="status-card" key={key}>
            <div className="status-icon">{icon}</div>
            <div className="status-key">{key}</div>
            <div className="status-val" style={{ color }}>{value}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

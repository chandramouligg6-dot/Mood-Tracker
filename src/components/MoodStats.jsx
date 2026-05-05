import './MoodStats.css';

function MoodStats({ stats }) {
  if (stats.total === 0) {
    return (
      <div className="stats-card">
        <h3>📊 Mood Statistics</h3>
        <p className="empty-stats">No data yet. Pick a mood above!</p>
      </div>
    );
  }

  return (
    <div className="stats-card">
      <h3>📊 Your Mood Stats</h3>
      <div className="stats-grid">
        <div className="stat">
          <span className="stat-value">{stats.total}</span>
          <span className="stat-label">Total logs</span>
        </div>
        <div className="stat">
          <span className="stat-value">{stats.averageScore}/5</span>
          <span className="stat-label">Avg. happiness</span>
        </div>
        <div className="stat">
          <span className="stat-value">{stats.mostCommonMood || '—'}</span>
          <span className="stat-label">Most common</span>
        </div>
      </div>
    </div>
  );
}

export default MoodStats;
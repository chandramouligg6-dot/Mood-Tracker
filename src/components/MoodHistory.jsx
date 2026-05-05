import './MoodHistory.css';

function MoodHistory({ history, onClear }) {
  if (history.length === 0) {
    return (
      <div className="history-container">
        <h3>📜 Recent entries</h3>
        <p className="empty">No moods recorded yet.</p>
      </div>
    );
  }

  return (
    <div className="history-container">
      <div className="history-header">
        <h3>📜 Recent entries</h3>
        <button onClick={onClear} className="clear-btn">Clear all</button>
      </div>
      <ul className="history-list">
        {history.map((entry, idx) => (
          <li key={idx}>
            <span className="history-mood">{entry.mood}</span>
            <span className="history-date">{entry.date}</span>
            <span className="history-time">{entry.time}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default MoodHistory;
import './MoodSelector.css';

function MoodSelector({ moods, onSelectMood, currentMood }) {
  return (
    <div className="mood-selector">
      <h2>🎭 How do you feel?</h2>
      <div className="mood-grid">
        {moods.map((mood) => (
          <button
            key={mood.name}
            className={`mood-btn ${currentMood === mood.name ? 'active' : ''}`}
            style={{ backgroundColor: mood.color }}
            onClick={() => onSelectMood(mood.name)}
          >
            <span className="mood-emoji">{mood.emoji}</span>
            <span className="mood-name">{mood.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default MoodSelector;
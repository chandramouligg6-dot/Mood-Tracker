import './App.css';
import MoodSelector from './components/MoodSelector';
import MoodCard from './components/MoodCard';
import MoodStats from './components/MoodStats';
import MoodHistory from './components/MoodHistory';
import { useMoodTracker } from '../hooks/useMoodTracker';

function App() {
  const { currentMood, history, addMood, clearHistory, stats, MOODS, getMoodObject } = useMoodTracker();

  return (
    <div className="app">
      <header>
        <h1>🌙 Mood Tracker</h1>
        <p className="tagline">Understand your emotions, one tap at a time.</p>
      </header>

      <MoodSelector moods={MOODS} onSelectMood={addMood} currentMood={currentMood} />

      <div className="grid-2col">
        <div>
          <MoodCard mood={currentMood} getMoodObject={getMoodObject} />
          <MoodStats stats={stats} />
        </div>
        <div>
          <MoodHistory history={history} onClear={clearHistory} />
        </div>
      </div>

      <footer>
        <small>💾 Your mood history is saved in your browser (localStorage). Data stays private.</small>
      </footer>
    </div>
  );
}

export default App;
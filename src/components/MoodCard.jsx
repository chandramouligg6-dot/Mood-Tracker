import './MoodCard.css';

const moodMessages = {
  'Happy': 'Keep shining! 😊 Share your smile.',
  'Sad': 'It’s okay. Feelings pass. You’re strong. 🌈',
  'Angry': 'Pause. Breathe. You’ve got this. 🧘',
  'Calm': 'Stillness is your superpower. 🌊',
  'Excited': 'Channel that energy! 🚀',
  'Tired': 'Rest now. Recharge. ✨',
  'Neutral': 'Balanced and aware. ⚖️',
  'Loved': 'You are valued. Spread the love. 💖'
};

function MoodCard({ mood, getMoodObject }) {
  const moodObj = getMoodObject(mood);
  const message = moodMessages[mood] || 'Thanks for checking in.';

  return (
    <div className="mood-card" style={{ borderColor: moodObj.color }}>
      <div className="mood-icon-large">{moodObj.emoji}</div>
      <div className="mood-title">{mood}</div>
      <div className="mood-message">{message}</div>
      <div className="mood-tip">Tip: Log your mood daily to see patterns ✨</div>
    </div>
  );
}

export default MoodCard;
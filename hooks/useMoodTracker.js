import { useState, useEffect } from 'react';

const MOODS = [
  { name: 'Happy', emoji: '😊', color: '#f9d56e', score: 5 },
  { name: 'Sad', emoji: '😢', color: '#8cc9f0', score: 1 },
  { name: 'Angry', emoji: '😠', color: '#e98a7c', score: 2 },
  { name: 'Calm', emoji: '😌', color: '#a8e6cf', score: 4 },
  { name: 'Excited', emoji: '🤩', color: '#ffb347', score: 5 },
  { name: 'Tired', emoji: '😴', color: '#b0aac0', score: 2 },
  { name: 'Neutral', emoji: '😐', color: '#d4cfc4', score: 3 },
  { name: 'Loved', emoji: '🥰', color: '#f8b0c0', score: 5 },
];

export function useMoodTracker() {
  const [currentMood, setCurrentMood] = useState(() => {
    const saved = localStorage.getItem('currentMood');
    return saved || 'Neutral';
  });
  const [history, setHistory] = useState(() => {
    const savedHistory = localStorage.getItem('moodHistory');
    return savedHistory ? JSON.parse(savedHistory) : [];
  });

  useEffect(() => {
    localStorage.setItem('currentMood', currentMood);
  }, [currentMood]);

  useEffect(() => {
    localStorage.setItem('moodHistory', JSON.stringify(history));
  }, [history]);

  const addMood = (moodName) => {
    setCurrentMood(moodName);
    const newEntry = {
      mood: moodName,
      timestamp: new Date().toISOString(),
      date: new Date().toLocaleDateString(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setHistory(prev => [newEntry, ...prev.slice(0, 19)]);
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('moodHistory');
  };

  const getMoodObject = (name) => MOODS.find(m => m.name === name) || MOODS[6];

  const stats = {
    total: history.length,
    averageScore: history.length 
      ? (history.reduce((sum, h) => sum + (getMoodObject(h.mood).score || 3), 0) / history.length).toFixed(1)
      : 0,
    mostCommonMood: (() => {
      if (!history.length) return null;
      const freq = {};
      history.forEach(h => freq[h.mood] = (freq[h.mood] || 0) + 1);
      return Object.keys(freq).reduce((a, b) => freq[a] > freq[b] ? a : b);
    })()
  };

  return { currentMood, history, addMood, clearHistory, stats, MOODS, getMoodObject };
}
'use client';

import { useState } from 'react';

export default function PuzzleGeneratorPage() {
  const [topic, setTopic] = useState('');
  const [puzzleType, setPuzzleType] = useState('crossword');
  const [difficulty, setDifficulty] = useState('medium');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;
    setLoading(true);
    setResult('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, puzzleType, difficulty }),
      });
      const data = await res.json();
      setResult(data.result || data.error || 'An error occurred.');
    } catch {
      setResult('Failed to generate puzzle. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-gray-100 flex flex-col">
      <header className="border-b border-orange-500/20 px-6 py-5">
        <div className="max-w-5xl mx-auto flex items-center gap-3">
          <span className="text-3xl">🧩</span>
          <div>
            <h1 className="text-xl font-bold text-orange-400">Crossword Clue & Puzzle Generator</h1>
            <p className="text-xs text-gray-400">AI-powered puzzle creator for enthusiasts</p>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-5xl mx-auto w-full px-6 py-8 flex flex-col gap-8">
        <form onSubmit={handleSubmit} className="bg-gray-900/60 border border-orange-500/20 rounded-2xl p-6 flex flex-col gap-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-orange-300">Puzzle Topic / Theme</label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g. Ancient Rome, 1970s Music, Marine Biology"
                className="bg-gray-800 border border-orange-500/30 rounded-lg px-4 py-3 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500/50"
                required
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-orange-300">Puzzle Type</label>
              <select
                value={puzzleType}
                onChange={(e) => setPuzzleType(e.target.value)}
                className="bg-gray-800 border border-orange-500/30 rounded-lg px-4 py-3 text-gray-100 focus:outline-none focus:ring-2 focus:ring-orange-500/50"
              >
                <option value="crossword">Crossword Clues (Across & Down)</option>
                <option value="wordsearch">Word Search Grid</option>
                <option value="fillblank">Fill-in-the-Blank</option>
                <option value="cryptic">Cryptic Clues</option>
                <option value="trivia">Trivia Questions</option>
              </select>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-orange-300">Difficulty Level</label>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="bg-gray-800 border border-orange-500/30 rounded-lg px-4 py-3 text-gray-100 focus:outline-none focus:ring-2 focus:ring-orange-500/50"
            >
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
              <option value="expert">Expert</option>
            </select>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="bg-orange-600 hover:bg-orange-500 disabled:bg-orange-800 text-white font-semibold py-3 rounded-lg transition-colors"
          >
            {loading ? 'Generating Puzzles…' : '🎯 Generate Puzzle'}
          </button>
        </form>

        {result && (
          <div className="bg-gray-900/60 border border-orange-500/20 rounded-2xl p-6">
            <h2 className="text-sm font-bold text-orange-300 mb-4 uppercase tracking-wider">Generated Puzzle</h2>
            <div className="text-gray-300 whitespace-pre-wrap leading-relaxed">{result}</div>
          </div>
        )}
      </main>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { Shuffle, Check, X, RefreshCw, Lightbulb } from 'lucide-react';
import { VocabItem } from '../types';

interface ScrambleViewProps {
  vocab: VocabItem[];
}

const ScrambleView: React.FC<ScrambleViewProps> = ({ vocab }) => {
  const [currentQuestion, setCurrentQuestion] = useState<VocabItem | null>(null);
  const [scrambledWord, setScrambledWord] = useState('');
  const [userInput, setUserInput] = useState('');
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' | 'info' } | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [revealedHint, setRevealedHint] = useState(false);

  const scrambleText = (text: string) => {
    const chars = text.split('').filter(c => c !== ' '); // Remove spaces for shuffling
    // Fisher-Yates shuffle
    for (let i = chars.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [chars[i], chars[j]] = [chars[j], chars[i]];
    }
    return chars.join('  '); // Add spacing for readability
  };

  const nextQuestion = () => {
    const randomItem = vocab[Math.floor(Math.random() * vocab.length)];
    setCurrentQuestion(randomItem);
    setScrambledWord(scrambleText(randomItem.bm));
    setUserInput('');
    setMessage(null);
    setRevealedHint(false);
  };

  useEffect(() => {
    nextQuestion();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentQuestion) return;

    const normalizedInput = userInput.toLowerCase().trim();
    const normalizedAnswer = currentQuestion.bm.toLowerCase().trim();

    if (normalizedInput === normalizedAnswer) {
      const points = revealedHint ? 5 : 10;
      setScore(s => s + points);
      setStreak(s => s + 1);
      setMessage({ text: `Correct! (+${points})`, type: 'success' });
      
      setTimeout(() => {
        nextQuestion();
      }, 1500);
    } else {
      setStreak(0);
      setMessage({ text: 'Not quite right. Try again!', type: 'error' });
    }
  };

  const handleHint = () => {
    if (!currentQuestion || revealedHint) return;
    setRevealedHint(true);
    // Show first letter
    setUserInput(currentQuestion.bm.charAt(0));
  };

  if (!currentQuestion) return <div>Loading...</div>;

  return (
    <div className="max-w-xl mx-auto">
      <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="bg-slate-800 p-4 text-white flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Shuffle className="w-5 h-5 text-indigo-400" />
            <h2 className="font-bold">Word Scramble</h2>
          </div>
          <div className="flex gap-4 text-sm font-medium">
            <div className="bg-slate-700 px-3 py-1 rounded-full">
              Streak: <span className="text-orange-400">{streak} 🔥</span>
            </div>
            <div className="bg-slate-700 px-3 py-1 rounded-full">
              Score: <span className="text-emerald-400">{score}</span>
            </div>
          </div>
        </div>

        <div className="p-8">
          <div className="text-center mb-8">
            <p className="text-sm text-slate-500 uppercase tracking-wider font-semibold mb-2">Unscramble this word</p>
            <div className="text-3xl font-mono font-bold text-indigo-600 bg-indigo-50 p-6 rounded-xl border-2 border-indigo-100 tracking-widest break-words shadow-inner">
              {scrambledWord}
            </div>
            <p className="mt-4 text-slate-600 font-medium bg-slate-50 inline-block px-4 py-2 rounded-lg border border-slate-200">
              Hint: {currentQuestion.zh}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <input
                type="text"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                className={`w-full p-4 text-lg text-center font-bold rounded-xl border-2 outline-none transition-all ${
                  message?.type === 'success' ? 'border-emerald-500 bg-emerald-50 text-emerald-700' :
                  message?.type === 'error' ? 'border-red-500 bg-red-50 text-red-700' :
                  'border-slate-300 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10'
                }`}
                placeholder="Type the correct word..."
                autoFocus
              />
              {message?.type === 'success' && (
                <Check className="absolute right-4 top-1/2 -translate-y-1/2 text-emerald-500 w-6 h-6 animate-bounce" />
              )}
              {message?.type === 'error' && (
                <X className="absolute right-4 top-1/2 -translate-y-1/2 text-red-500 w-6 h-6" />
              )}
            </div>

            {message && (
              <div className={`text-center text-sm font-medium ${
                message.type === 'success' ? 'text-emerald-600' : 
                message.type === 'error' ? 'text-red-600' : 'text-slate-600'
              } animate-fade-in`}>
                {message.text}
              </div>
            )}

            <div className="grid grid-cols-2 gap-3 pt-2">
               <button
                type="button"
                onClick={handleHint}
                disabled={revealedHint || message?.type === 'success'}
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-yellow-200 bg-yellow-50 text-yellow-700 font-medium hover:bg-yellow-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Lightbulb className="w-4 h-4" />
                {revealedHint ? 'Hint Used' : 'Get Hint'}
              </button>

              <button
                type="submit"
                disabled={!userInput.trim() || message?.type === 'success'}
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-indigo-600 text-white font-bold hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md active:scale-95"
              >
                Check Answer
              </button>
            </div>
            
            <button 
              type="button" 
              onClick={nextQuestion}
              className="w-full mt-2 text-slate-400 text-sm hover:text-slate-600 py-2"
            >
              Skip Word
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ScrambleView;
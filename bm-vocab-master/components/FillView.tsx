import React, { useState, useEffect } from 'react';
import { ArrowRight, RefreshCw, Check, X } from 'lucide-react';
import { VocabItem, QuestionFill } from '../types';

interface FillViewProps {
  vocab: VocabItem[];
}

const FillView: React.FC<FillViewProps> = ({ vocab }) => {
  const [questions, setQuestions] = useState<QuestionFill[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [userInput, setUserInput] = useState('');
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);

  const shuffle = <T,>(array: T[]): T[] => {
    return [...array].sort(() => Math.random() - 0.5);
  };

  const generateQuestions = () => {
    const qs = shuffle<VocabItem>(vocab).slice(0, 8).map(item => ({
      id: item.id,
      bm: item.bm,
      answer: item.zh
    }));
    setQuestions(qs);
    setCurrentIndex(0);
    setScore(0);
    setFinished(false);
    setUserInput('');
    setFeedback(null);
  };

  useEffect(() => {
    generateQuestions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (feedback !== null) return; // Prevent double submit

    const currentQ = questions[currentIndex];
    // Normalize logic: remove punctuation, lowercase, trim
    const normalize = (s: string) => s.toLowerCase().replace(/[.,/#!$%^&*;:{}=\-_`~()]/g,"").trim();
    
    // Check if the user's input matches any part of the answer (splitting by /)
    const possibleAnswers = currentQ.answer.split('/').map(normalize);
    const userNormalized = normalize(userInput);
    
    const isCorrect = possibleAnswers.some(ans => ans === userNormalized) || userNormalized === normalize(currentQ.answer);

    if (isCorrect) {
      setScore(s => s + 1);
      setFeedback('correct');
    } else {
      setFeedback('incorrect');
    }

    setTimeout(() => {
      if (currentIndex < questions.length - 1) {
        setCurrentIndex(prev => prev + 1);
        setUserInput('');
        setFeedback(null);
      } else {
        setFinished(true);
      }
    }, 2000);
  };

  if (questions.length === 0) return <div>Loading...</div>;

  if (finished) {
    return (
      <div className="text-center p-8 bg-white rounded-2xl shadow-sm border border-slate-200 max-w-lg mx-auto">
        <h2 className="text-2xl font-bold text-slate-800 mb-4">Practice Complete!</h2>
        <p className="text-slate-600 mb-6 text-lg">
          Final Score: <span className="font-bold text-indigo-600">{score}</span> / {questions.length}
        </p>
        <button 
          onClick={generateQuestions}
          className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
          Restart
        </button>
      </div>
    );
  }

  const currentQ = questions[currentIndex];

  return (
    <div className="max-w-xl mx-auto">
      <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
        <div className="bg-indigo-600 p-6 text-white text-center">
          <p className="text-indigo-200 text-sm font-medium mb-1 uppercase tracking-wider">Translate to Chinese</p>
          <h2 className="text-3xl font-bold">{currentQ.bm}</h2>
        </div>

        <div className="p-8">
          <form onSubmit={handleSubmit}>
            <div className="mb-6">
              <label className="block text-slate-600 text-sm font-medium mb-2">
                Meaning (Chinese):
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  className={`w-full p-4 text-lg rounded-xl border-2 outline-none transition-colors ${
                    feedback === 'correct' ? 'border-emerald-500 bg-emerald-50 text-emerald-800' :
                    feedback === 'incorrect' ? 'border-red-500 bg-red-50 text-red-800' :
                    'border-slate-200 focus:border-indigo-500'
                  }`}
                  placeholder="Type answer here..."
                  autoFocus
                  disabled={feedback !== null}
                />
                <div className="absolute right-4 top-1/2 -translate-y-1/2">
                   {feedback === 'correct' && <Check className="text-emerald-500 w-6 h-6" />}
                   {feedback === 'incorrect' && <X className="text-red-500 w-6 h-6" />}
                </div>
              </div>
              
              {feedback === 'incorrect' && (
                <div className="mt-3 text-red-600 bg-red-50 p-3 rounded-lg text-sm animate-fade-in">
                  Correct answer: <span className="font-bold">{currentQ.answer}</span>
                </div>
              )}
            </div>

            <div className="flex justify-between items-center">
              <div className="text-slate-400 text-sm font-medium">
                {currentIndex + 1} / {questions.length}
              </div>
              <button
                type="submit"
                disabled={!userInput.trim() || feedback !== null}
                className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md hover:shadow-lg"
              >
                {feedback ? 'Next Question...' : 'Submit Answer'}
                {!feedback && <ArrowRight className="w-4 h-4" />}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default FillView;
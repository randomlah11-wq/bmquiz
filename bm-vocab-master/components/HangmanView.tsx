import React, { useState, useEffect } from 'react';
import { Heart, RefreshCw, HelpCircle, Trophy, Ghost } from 'lucide-react';
import { VocabItem } from '../types';

interface HangmanViewProps {
  vocab: VocabItem[];
}

const HangmanView: React.FC<HangmanViewProps> = ({ vocab }) => {
  const [currentWord, setCurrentWord] = useState<VocabItem | null>(null);
  const [guessedLetters, setGuessedLetters] = useState<Set<string>>(new Set());
  const [lives, setLives] = useState(6);
  const [gameStatus, setGameStatus] = useState<'playing' | 'won' | 'lost'>('playing');
  const [streak, setStreak] = useState(0);

  const ALPHABET = 'abcdefghijklmnopqrstuvwxyz'.split('');
  const MAX_LIVES = 6;

  const initGame = () => {
    const randomItem = vocab[Math.floor(Math.random() * vocab.length)];
    setCurrentWord(randomItem);
    setGuessedLetters(new Set());
    setLives(MAX_LIVES);
    setGameStatus('playing');
  };

  useEffect(() => {
    initGame();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleGuess = (letter: string) => {
    if (gameStatus !== 'playing' || !currentWord || guessedLetters.has(letter)) return;

    const newGuessed = new Set(guessedLetters);
    newGuessed.add(letter);
    setGuessedLetters(newGuessed);

    const normalizedWord = currentWord.bm.toLowerCase();
    
    // Check if letter exists in word
    if (!normalizedWord.includes(letter)) {
      const newLives = lives - 1;
      setLives(newLives);
      if (newLives === 0) {
        setGameStatus('lost');
        setStreak(0);
      }
    } else {
      // Check for win
      const isWon = normalizedWord
        .split('')
        .filter(char => char !== ' ' && char !== '-') // Ignore spaces/hyphens for win condition
        .every(char => newGuessed.has(char));
      
      if (isWon) {
        setGameStatus('won');
        setStreak(s => s + 1);
      }
    }
  };

  if (!currentWord) return <div>Loading...</div>;

  const wordDisplay = currentWord.bm.split('').map((char, idx) => {
    const isSpecial = char === ' ' || char === '-';
    const isGuessed = guessedLetters.has(char.toLowerCase());
    const show = isSpecial || isGuessed || gameStatus === 'lost';
    
    return (
      <span 
        key={idx}
        className={`
          flex items-center justify-center w-8 h-10 sm:w-10 sm:h-12 
          border-b-4 mx-1 text-2xl sm:text-3xl font-bold transition-all
          ${isSpecial ? 'border-transparent' : show ? 'border-indigo-600 text-slate-800' : 'border-slate-300 text-transparent'}
          ${gameStatus === 'lost' && !isGuessed && !isSpecial ? 'text-red-500' : ''}
        `}
      >
        {isSpecial ? char : (show ? char : '_')}
      </span>
    );
  });

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
        
        {/* Header / Stats */}
        <div className="bg-indigo-900 text-white p-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Ghost className="w-5 h-5 text-indigo-300" />
            <span className="font-bold">Word Guess</span>
          </div>
          <div className="flex gap-4">
             <div className="flex items-center gap-1">
               <Trophy className="w-4 h-4 text-yellow-400" />
               <span className="font-mono">{streak}</span>
             </div>
             <div className="flex items-center gap-1">
               {Array.from({ length: MAX_LIVES }).map((_, i) => (
                 <Heart 
                   key={i} 
                   className={`w-4 h-4 transition-colors ${i < lives ? 'text-red-500 fill-red-500' : 'text-indigo-700'}`} 
                 />
               ))}
             </div>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          {/* Clue Section */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 text-sm text-slate-500 bg-slate-100 px-3 py-1 rounded-full mb-3">
              <HelpCircle className="w-3 h-3" />
              <span>Translation / Meaning</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-indigo-700 mb-2">{currentWord.zh}</h2>
          </div>

          {/* Word Display */}
          <div className="flex flex-wrap justify-center mb-10 min-h-[3rem]">
            {wordDisplay}
          </div>

          {/* Game Over Messages */}
          {gameStatus !== 'playing' && (
            <div className={`text-center mb-8 p-4 rounded-xl ${gameStatus === 'won' ? 'bg-emerald-50 text-emerald-800' : 'bg-red-50 text-red-800'} animate-fade-in`}>
              <h3 className="text-xl font-bold mb-1">
                {gameStatus === 'won' ? 'Excellent! 🎉' : 'Game Over 😔'}
              </h3>
              <p className="mb-4">
                The word was: <span className="font-bold">{currentWord.bm}</span>
              </p>
              <button 
                onClick={initGame}
                className={`inline-flex items-center gap-2 px-6 py-2 rounded-lg text-white font-medium transition-transform active:scale-95 ${gameStatus === 'won' ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-red-600 hover:bg-red-700'}`}
              >
                <RefreshCw className="w-4 h-4" />
                Play Again
              </button>
            </div>
          )}

          {/* Keyboard */}
          <div className="flex flex-wrap justify-center gap-2">
            {ALPHABET.map((char) => {
              const isGuessed = guessedLetters.has(char);
              const isInWord = currentWord.bm.toLowerCase().includes(char);
              
              let btnClass = "w-8 h-10 sm:w-10 sm:h-12 rounded-lg font-bold text-lg uppercase transition-all duration-200 transform active:scale-95 ";
              
              if (isGuessed) {
                if (isInWord) {
                  btnClass += "bg-emerald-500 text-white border-emerald-600 cursor-not-allowed";
                } else {
                  btnClass += "bg-slate-200 text-slate-400 border-slate-200 cursor-not-allowed opacity-50";
                }
              } else if (gameStatus !== 'playing') {
                 btnClass += "bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed";
              } else {
                btnClass += "bg-white text-slate-700 border-2 border-b-4 border-slate-200 hover:bg-indigo-50 hover:border-indigo-300 hover:text-indigo-600";
              }

              return (
                <button
                  key={char}
                  onClick={() => handleGuess(char)}
                  disabled={isGuessed || gameStatus !== 'playing'}
                  className={btnClass}
                >
                  {char}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HangmanView;
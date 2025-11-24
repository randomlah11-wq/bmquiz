import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw, Repeat } from 'lucide-react';
import { VocabItem } from '../types';

interface FlashcardViewProps {
  vocab: VocabItem[];
}

const FlashcardView: React.FC<FlashcardViewProps> = ({ vocab }) => {
  const [cards, setCards] = useState<VocabItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  useEffect(() => {
    setCards([...vocab]);
  }, [vocab]);

  const handleNext = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % cards.length);
    }, 150);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + cards.length) % cards.length);
    }, 150);
  };

  const handleShuffle = () => {
    const shuffled = [...cards].sort(() => Math.random() - 0.5);
    setCards(shuffled);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  if (cards.length === 0) return <div>Loading...</div>;

  const currentCard = cards[currentIndex];

  return (
    <div className="max-w-xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-slate-800">Flashcards</h2>
        <div className="text-sm font-medium text-slate-500 bg-white px-3 py-1 rounded-full border border-slate-200">
          Card {currentIndex + 1} / {cards.length}
        </div>
      </div>

      {/* Card Container */}
      <div 
        onClick={handleFlip}
        className="group perspective-1000 w-full h-80 cursor-pointer mb-8"
      >
        <div className={`relative w-full h-full transition-all duration-500 transform-style-3d ${isFlipped ? '[transform:rotateY(180deg)]' : ''}`}>
          
          {/* Front Face (Malay) */}
          <div className="absolute w-full h-full backface-hidden bg-white rounded-2xl shadow-lg border border-indigo-100 flex flex-col items-center justify-center p-8 hover:shadow-xl transition-shadow">
            <span className="text-sm uppercase tracking-widest text-indigo-400 font-semibold mb-4">Bahasa Melayu</span>
            <h3 className="text-4xl font-bold text-slate-800 text-center">{currentCard.bm}</h3>
            <p className="absolute bottom-6 text-slate-400 text-sm">Click to flip</p>
          </div>

          {/* Back Face (Chinese) */}
          <div className="absolute w-full h-full backface-hidden bg-indigo-600 rounded-2xl shadow-lg flex flex-col items-center justify-center p-8 [transform:rotateY(180deg)]">
            <span className="text-sm uppercase tracking-widest text-indigo-200 font-semibold mb-4">Meaning</span>
            <h3 className="text-3xl font-bold text-white text-center">{currentCard.zh}</h3>
            <p className="absolute bottom-6 text-indigo-300 text-sm">Click to flip back</p>
          </div>

        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-4">
        <button 
          onClick={handlePrev}
          className="p-3 rounded-full bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-indigo-600 transition-colors shadow-sm"
          title="Previous Card"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <button 
          onClick={handleShuffle}
          className="flex items-center gap-2 px-6 py-3 bg-slate-800 text-white rounded-xl hover:bg-slate-700 transition-colors font-medium shadow-md"
        >
          <Repeat className="w-4 h-4" />
          Shuffle
        </button>

        <button 
          onClick={() => {
            setIsFlipped(false);
            setTimeout(() => {
              setCurrentIndex(0);
            }, 150);
          }}
          className="p-3 rounded-full bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-indigo-600 transition-colors shadow-sm"
          title="Reset"
        >
          <RotateCcw className="w-5 h-5" />
        </button>

        <button 
          onClick={handleNext}
          className="p-3 rounded-full bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-indigo-600 transition-colors shadow-sm"
          title="Next Card"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      <style>{`
        .perspective-1000 { perspective: 1000px; }
        .transform-style-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
      `}</style>
    </div>
  );
};

export default FlashcardView;
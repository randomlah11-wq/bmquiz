import React, { useState, useEffect } from 'react';
import { RefreshCw, Trophy } from 'lucide-react';
import { VocabItem } from '../types';

interface MatchViewProps {
  vocab: VocabItem[];
}

interface CardItem {
  id: string; 
  vocabId: number;
  text: string;
  type: 'bm' | 'zh';
}

const MatchView: React.FC<MatchViewProps> = ({ vocab }) => {
  const [cards, setCards] = useState<CardItem[]>([]);
  const [selectedCards, setSelectedCards] = useState<CardItem[]>([]);
  const [matchedIds, setMatchedIds] = useState<number[]>([]);
  const [isWon, setIsWon] = useState(false);

  // Initialize Game
  const initGame = () => {
    // Select random 8 items if list is long, or all if short
    const subset = vocab.sort(() => 0.5 - Math.random()).slice(0, 8);
    
    const bmCards: CardItem[] = subset.map(v => ({
      id: `bm-${v.id}`,
      vocabId: v.id,
      text: v.bm,
      type: 'bm'
    }));

    const zhCards: CardItem[] = subset.map(v => ({
      id: `zh-${v.id}`,
      vocabId: v.id,
      text: v.zh,
      type: 'zh'
    }));

    const allCards = [...bmCards, ...zhCards].sort(() => 0.5 - Math.random());
    setCards(allCards);
    setMatchedIds([]);
    setSelectedCards([]);
    setIsWon(false);
  };

  useEffect(() => {
    initGame();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCardClick = (card: CardItem) => {
    // Ignore if already matched or if this specific card is already selected
    if (matchedIds.includes(card.vocabId)) return;
    if (selectedCards.find(c => c.id === card.id)) return;

    const newSelection = [...selectedCards, card];
    
    if (newSelection.length === 2) {
      setSelectedCards(newSelection);
      
      // Check match
      const [first, second] = newSelection;
      if (first.vocabId === second.vocabId) {
        // Match!
        setMatchedIds(prev => {
          const newMatched = [...prev, first.vocabId];
          if (newMatched.length * 2 === cards.length) {
            setTimeout(() => setIsWon(true), 500);
          }
          return newMatched;
        });
        setSelectedCards([]);
      } else {
        // No match - clear after delay
        setTimeout(() => {
          setSelectedCards([]);
        }, 1000);
      }
    } else {
      setSelectedCards(newSelection);
    }
  };

  if (isWon) {
    return (
      <div className="flex flex-col items-center justify-center p-12 bg-white rounded-2xl shadow-lg border border-slate-200">
        <div className="bg-yellow-100 p-4 rounded-full mb-6">
          <Trophy className="w-12 h-12 text-yellow-600" />
        </div>
        <h2 className="text-3xl font-bold text-slate-800 mb-2">Fantastic!</h2>
        <p className="text-slate-600 mb-8">You matched all the vocabulary words correctly.</p>
        <button 
          onClick={initGame}
          className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-lg"
        >
          <RefreshCw className="w-5 h-5" />
          Play Again
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-slate-700">Match the Pairs</h2>
        <button onClick={initGame} className="text-sm text-indigo-600 font-medium hover:underline flex items-center gap-1">
          <RefreshCw className="w-3 h-3" /> Reset
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {cards.map(card => {
          const isMatched = matchedIds.includes(card.vocabId);
          const isSelected = selectedCards.find(c => c.id === card.id);
          const isError = selectedCards.length === 2 && isSelected && selectedCards[0].vocabId !== selectedCards[1].vocabId;

          let cardClasses = "h-32 p-3 rounded-xl flex items-center justify-center text-center cursor-pointer transition-all duration-300 shadow-sm border-2 relative ";
          
          if (isMatched) {
            cardClasses += "bg-emerald-50 border-emerald-200 opacity-50 scale-95 cursor-default";
          } else if (isError) {
            cardClasses += "bg-red-50 border-red-400 text-red-800 animate-pulse";
          } else if (isSelected) {
            cardClasses += "bg-indigo-50 border-indigo-500 text-indigo-900 shadow-md scale-105 ring-2 ring-indigo-200";
          } else {
            cardClasses += "bg-white border-slate-200 text-slate-700 hover:border-indigo-300 hover:shadow-md";
          }

          return (
            <div 
              key={card.id} 
              onClick={() => handleCardClick(card)}
              className={cardClasses}
            >
              <span className="font-medium text-sm md:text-base select-none">
                {card.text}
              </span>
              {isMatched && (
                <div className="absolute top-2 right-2 text-emerald-500">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MatchView;
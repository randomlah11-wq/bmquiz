import React, { useState, useEffect } from 'react';
import { CheckCircle, XCircle, RefreshCw, HelpCircle } from 'lucide-react';
import { VocabItem, QuestionMCQ } from '../types';

interface MCQViewProps {
  vocab: VocabItem[];
}

const MCQView: React.FC<MCQViewProps> = ({ vocab }) => {
  const [questions, setQuestions] = useState<QuestionMCQ[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  // Fisher-Yates shuffle
  const shuffle = <T,>(array: T[]): T[] => {
    const newArr = [...array];
    for (let i = newArr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
    }
    return newArr;
  };

  const generateQuiz = () => {
    const quizSet = vocab.map(item => {
      // Get 3 random wrong answers
      const distractors = shuffle<VocabItem>(vocab.filter(v => v.id !== item.id))
        .slice(0, 3)
        .map(v => v.zh);
      
      const options = shuffle<string>([item.zh, ...distractors]);
      
      return {
        id: item.id,
        bm: item.bm,
        answer: item.zh,
        options
      };
    });

    setQuestions(shuffle(quizSet).slice(0, 10)); // Limit to 10 questions
    setCurrentIndex(0);
    setScore(0);
    setFinished(false);
    setSelectedOption(null);
    setShowFeedback(false);
  };

  useEffect(() => {
    generateQuiz();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleOptionClick = (option: string) => {
    if (showFeedback) return;

    setSelectedOption(option);
    setShowFeedback(true);

    const isCorrect = option === questions[currentIndex].answer;
    if (isCorrect) {
      setScore(prev => prev + 1);
    }

    // Auto advance after short delay
    setTimeout(() => {
      if (currentIndex < questions.length - 1) {
        setCurrentIndex(prev => prev + 1);
        setSelectedOption(null);
        setShowFeedback(false);
      } else {
        setFinished(true);
      }
    }, 1200);
  };

  if (questions.length === 0) return <div>Loading...</div>;

  if (finished) {
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <div className="text-center p-8 bg-white rounded-2xl shadow-sm border border-slate-200">
        <div className="mb-4 inline-flex items-center justify-center w-20 h-20 bg-indigo-50 rounded-full">
          {percentage >= 80 ? (
            <CheckCircle className="w-10 h-10 text-emerald-500" />
          ) : (
            <HelpCircle className="w-10 h-10 text-indigo-500" />
          )}
        </div>
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Quiz Complete!</h2>
        <p className="text-slate-600 mb-6">
          You scored <span className="font-bold text-indigo-600">{score}</span> out of <span className="font-bold">{questions.length}</span> ({percentage}%)
        </p>
        <button 
          onClick={generateQuiz}
          className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium shadow-md hover:shadow-lg"
        >
          <RefreshCw className="w-4 h-4" />
          Try Again
        </button>
      </div>
    );
  }

  const currentQ = questions[currentIndex];

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <div className="text-sm font-medium text-slate-500">
          Question {currentIndex + 1} of {questions.length}
        </div>
        <div className="text-sm font-medium text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
          Score: {score}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        {/* Progress Bar */}
        <div className="w-full bg-slate-100 h-1.5">
          <div 
            className="bg-indigo-600 h-1.5 transition-all duration-300"
            style={{ width: `${((currentIndex) / questions.length) * 100}%` }}
          />
        </div>

        <div className="p-8">
          <h3 className="text-xl text-slate-800 text-center mb-2">What is the meaning of:</h3>
          <div className="text-3xl font-bold text-indigo-700 text-center mb-8">
            "{currentQ.bm}"
          </div>

          <div className="space-y-3">
            {currentQ.options.map((option, idx) => {
              let btnClass = "w-full p-4 text-left rounded-xl border-2 transition-all duration-200 font-medium ";
              
              if (showFeedback) {
                if (option === currentQ.answer) {
                  btnClass += "bg-emerald-50 border-emerald-500 text-emerald-700";
                } else if (option === selectedOption) {
                  btnClass += "bg-red-50 border-red-500 text-red-700";
                } else {
                  btnClass += "bg-slate-50 border-slate-100 text-slate-400 opacity-50";
                }
              } else {
                btnClass += "bg-white border-slate-200 hover:border-indigo-400 hover:bg-indigo-50 text-slate-700";
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleOptionClick(option)}
                  disabled={showFeedback}
                  className={btnClass}
                >
                  <div className="flex items-center justify-between">
                    <span>{option}</span>
                    {showFeedback && option === currentQ.answer && <CheckCircle className="w-5 h-5 text-emerald-500" />}
                    {showFeedback && option === selectedOption && option !== currentQ.answer && <XCircle className="w-5 h-5 text-red-500" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MCQView;
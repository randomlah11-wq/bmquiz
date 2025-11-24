import React, { useState } from 'react';
import { Book, Edit3, Grid, Cpu, Layout, Menu, X, Layers, Shuffle, Ghost } from 'lucide-react';
import { AppMode } from './types';
import { VOCAB_LIST } from './constants';
import VocabList from './components/VocabList';
import MCQView from './components/MCQView';
import FillView from './components/FillView';
import MatchView from './components/MatchView';
import FlashcardView from './components/FlashcardView';
import ScrambleView from './components/ScrambleView';
import HangmanView from './components/HangmanView';
import GeminiPromptView from './components/GeminiPromptView';

const App: React.FC = () => {
  const [mode, setMode] = useState<AppMode>('learn');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems: { id: AppMode; label: string; icon: React.ReactNode }[] = [
    { id: 'learn', label: 'Study List', icon: <Book className="w-4 h-4" /> },
    { id: 'flashcards', label: 'Flashcards', icon: <Layers className="w-4 h-4" /> },
    { id: 'mcq', label: 'Quiz (MCQ)', icon: <Layout className="w-4 h-4" /> },
    { id: 'fill', label: 'Fill Blanks', icon: <Edit3 className="w-4 h-4" /> },
    { id: 'scramble', label: 'Scramble', icon: <Shuffle className="w-4 h-4" /> },
    { id: 'hangman', label: 'Hangman', icon: <Ghost className="w-4 h-4" /> },
    { id: 'match', label: 'Match Game', icon: <Grid className="w-4 h-4" /> },
    { id: 'gemini', label: 'AI Generator', icon: <Cpu className="w-4 h-4" /> },
  ];

  const renderContent = () => {
    switch (mode) {
      case 'learn': return <VocabList vocab={VOCAB_LIST} />;
      case 'flashcards': return <FlashcardView vocab={VOCAB_LIST} />;
      case 'mcq': return <MCQView vocab={VOCAB_LIST} />;
      case 'fill': return <FillView vocab={VOCAB_LIST} />;
      case 'scramble': return <ScrambleView vocab={VOCAB_LIST} />;
      case 'hangman': return <HangmanView vocab={VOCAB_LIST} />;
      case 'match': return <MatchView vocab={VOCAB_LIST} />;
      case 'gemini': return <GeminiPromptView vocab={VOCAB_LIST} />;
      default: return <VocabList vocab={VOCAB_LIST} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="bg-indigo-600 text-white p-2 rounded-lg">
                <Book className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-700 to-indigo-500">
                  BM Vocab Master
                </h1>
                <p className="text-xs text-slate-500 hidden sm:block">Bahasa Melayu Revision Tool</p>
              </div>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex space-x-1 overflow-x-auto pb-0">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setMode(item.id)}
                  className={`flex items-center gap-2 px-3 lg:px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                    mode === item.id
                      ? 'bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  {item.icon}
                  {item.label}
                </button>
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2 text-slate-600"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-slate-100 bg-white shadow-lg absolute w-full z-50">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setMode(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`flex w-full items-center gap-3 px-3 py-3 rounded-lg text-base font-medium ${
                    mode === item.id
                      ? 'bg-indigo-50 text-indigo-700'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {item.icon}
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="animate-fade-in">
          {renderContent()}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-auto py-8">
        <div className="max-w-6xl mx-auto px-4 text-center text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} BM Vocab Master.</p>
          <p className="mt-1">Designed for effective learning.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
import React from 'react';
import { BookOpen } from 'lucide-react';
import { VocabItem } from '../types';

interface VocabListProps {
  vocab: VocabItem[];
}

const VocabList: React.FC<VocabListProps> = ({ vocab }) => {
  return (
    <div className="animate-fade-in">
      <div className="flex items-center gap-2 mb-6 text-slate-700">
        <BookOpen className="w-6 h-6 text-indigo-600" />
        <h2 className="text-xl font-bold">Study List / Senarai Kosa Kata</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {vocab.map((item) => (
          <div 
            key={item.id} 
            className="group relative bg-white border border-slate-200 rounded-xl p-5 hover:shadow-lg transition-all duration-300 hover:border-indigo-200"
          >
            <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-100 transition-opacity">
              <span className="text-xs font-mono text-slate-400">#{item.id}</span>
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-1 group-hover:text-indigo-600 transition-colors">
              {item.bm}
            </h3>
            <p className="text-slate-500 font-medium text-sm">
              {item.zh}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VocabList;
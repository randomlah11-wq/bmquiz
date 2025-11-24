import React, { useState } from 'react';
import { Sparkles, Copy, Check } from 'lucide-react';
import { VocabItem } from '../types';
import { getGeminiPrompt } from '../constants';

interface GeminiPromptViewProps {
  vocab: VocabItem[];
}

const GeminiPromptView: React.FC<GeminiPromptViewProps> = ({ vocab }) => {
  const [copied, setCopied] = useState(false);
  const promptText = getGeminiPrompt(vocab);

  const handleCopy = () => {
    navigator.clipboard.writeText(promptText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-gradient-to-r from-indigo-600 to-violet-600 rounded-2xl p-8 mb-8 text-white shadow-xl">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
            <Sparkles className="w-8 h-8 text-yellow-300" />
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-2">Generate More Content with Gemini</h2>
            <p className="text-indigo-100 max-w-2xl">
              Use Google's Gemini AI to create unlimited practice questions based on this vocabulary list. 
              Simply copy the prompt below and paste it into Google AI Studio or the Gemini Chat.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 bg-slate-50 border-b border-slate-200">
          <span className="text-sm font-mono text-slate-500">prompt_generator.txt</span>
          <button
            onClick={handleCopy}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              copied 
                ? 'bg-emerald-100 text-emerald-700' 
                : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 hover:border-slate-400'
            }`}
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" /> Copied!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" /> Copy Prompt
              </>
            )}
          </button>
        </div>
        <div className="relative">
          <textarea
            readOnly
            value={promptText}
            className="w-full h-96 p-6 font-mono text-sm text-slate-600 bg-white resize-none outline-none focus:bg-slate-50 transition-colors"
          />
        </div>
      </div>
    </div>
  );
};

export default GeminiPromptView;
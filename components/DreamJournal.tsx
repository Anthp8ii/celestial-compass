import React, { useState, useCallback } from 'react';
import type { ZodiacSign } from '../types';
import { getDreamInterpretation } from '../services/geminiService';
import { useUser } from '../contexts/UserContext';
import { XP_VALUES } from '../services/gamificationService';
import { ShareAndDownload } from './ShareAndDownload';

interface DreamJournalProps {
  userSign: ZodiacSign;
}

const SimpleMarkdown: React.FC<{ text: string }> = React.memo(({ text }) => {
  const safeText = text || '';
  const html = safeText
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br />');
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
});

export const DreamJournal: React.FC<DreamJournalProps> = ({ userSign }) => {
  const { addXp } = useUser();
  const [dream, setDream] = useState<string>('');
  const [interpretation, setInterpretation] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const handleInterpretDream = useCallback(async () => {
    if (!dream.trim()) return;

    setIsLoading(true);
    setError('');
    setInterpretation('');

    try {
      addXp(XP_VALUES.interpretDream, "Interpreted a dream", 'interpretDream');
      const result = await getDreamInterpretation(dream, userSign.name);
      setInterpretation(result);
    } catch (err) {
      console.error(err);
      setError('A cosmic interference clouded the vision. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [dream, userSign, addXp]);

  const getContentForShare = () => {
    if (!interpretation) return '';
    const cleanInterpretation = interpretation.replace(/\*\*/g, '').replace(/<br \/>/g, '\n');
    return `
My Dream Interpretation:

My Dream:
${dream}

The Cosmos Says:
${cleanInterpretation}
    `.trim();
  };
  
  const handleShareAction = () => {
    addXp(XP_VALUES.shareOrDownload, 'Shared dream interpretation', 'shareOrDownload');
  };


  return (
    <div className="animate-fade-in p-6 sm:p-8 bg-white border border-slate-200 rounded-xl shadow-lg shadow-blue-500/10 h-full flex flex-col">
      <header className="text-center mb-6">
        <h2 className="text-3xl font-bold text-blue-700">AI Dream Journal</h2>
        <p className="text-slate-500 mt-2">Describe your dream and let the cosmos reveal its hidden meaning.</p>
      </header>

      {!interpretation && !isLoading && (
        <div className="flex-1 flex flex-col">
          <textarea
            value={dream}
            onChange={(e) => setDream(e.target.value)}
            placeholder="Last night, I dreamt of..."
            className="w-full flex-1 px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none custom-scrollbar"
            aria-label="Your Dream"
            rows={8}
          />
          <button
            onClick={handleInterpretDream}
            disabled={!dream.trim()}
            className="w-full mt-4 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:bg-blue-300 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:ring-blue-500"
          >
            Interpret Dream
          </button>
        </div>
      )}
      
      <div className="min-h-[10rem] mt-4">
        {isLoading && (
          <div className="text-center">
             <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
             <p className="mt-2 text-blue-600">Consulting the dreamscape...</p>
          </div>
        )}
        {error && <p className="text-center text-red-500">{error}</p>}
        {interpretation && (
          <div className="animate-fade-in">
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg prose prose-strong:text-blue-600 max-w-none">
              <SimpleMarkdown text={interpretation} />
            </div>
            
            <ShareAndDownload
              contentToShare={getContentForShare}
              downloadFileName={`Dream_Interpretation.txt`}
              shareTitle={`My Dream Interpretation`}
              onAction={handleShareAction}
            />

            <button
              onClick={() => { setInterpretation(''); setDream(''); }}
              className="w-full mt-2 px-6 py-2 bg-slate-200 text-slate-700 font-semibold rounded-lg hover:bg-slate-300 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:ring-blue-500"
            >
              Interpret Another Dream
            </button>
          </div>
        )}
      </div>

    </div>
  );
};
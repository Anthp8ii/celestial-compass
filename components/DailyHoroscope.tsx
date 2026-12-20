import React, { useState, useEffect, useCallback } from 'react';
import type { ZodiacSign } from '../types';
import { getDailyHoroscope } from '../services/geminiService';
import { ShareAndDownload } from './ShareAndDownload';
import { useUser } from '../contexts/UserContext';
import { XP_VALUES } from '../services/gamificationService';

interface DailyHoroscopeProps {
  userSign: ZodiacSign;
}

interface StoredHoroscope {
  horoscope: string;
  date: string;
}

const SimpleMarkdown: React.FC<{ text: string }> = React.memo(({ text }) => {
  const safeText = text || '';
  const html = safeText
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br />');
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
});

export const DailyHoroscope: React.FC<DailyHoroscopeProps> = ({ userSign }) => {
  const { addXp } = useUser();
  const [horoscope, setHoroscope] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [hasRevealed, setHasRevealed] = useState<boolean>(false);

  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    const storedData = localStorage.getItem('dailyHoroscope');
    if (storedData) {
      try {
        const reading: StoredHoroscope = JSON.parse(storedData);
        if (reading.date === today) {
          setHoroscope(reading.horoscope);
          setHasRevealed(true);
        }
      } catch (e) {
        console.error("Failed to parse stored horoscope data", e);
        localStorage.removeItem('dailyHoroscope');
      }
    }
  }, []);

  const handleRevealHoroscope = useCallback(async () => {
    setIsLoading(true);
    setError('');

    try {
      addXp(XP_VALUES.viewDailyHoroscope, "Viewed daily horoscope", 'viewDailyHoroscope');
      const reading = await getDailyHoroscope(userSign.name);
      setHoroscope(reading);
      setHasRevealed(true);

      const today = new Date().toISOString().split('T')[0];
      const newReading: StoredHoroscope = { horoscope: reading, date: today };
      localStorage.setItem('dailyHoroscope', JSON.stringify(newReading));

    } catch (err) {
      console.error(err);
      setError('The cosmic energies are unclear. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  }, [userSign, addXp]);

  const getContentForShare = () => {
    if (!horoscope) return '';
    const cleanHoroscope = horoscope.replace(/\*\*/g, '').replace(/<br \/>/g, '\n');
    return `
My Horoscope for ${new Date().toLocaleDateString()} (${userSign.name}):

${cleanHoroscope}
    `.trim();
  };

  const handleShareAction = () => {
    addXp(XP_VALUES.shareOrDownload, 'Shared daily horoscope', 'shareOrDownload');
  };

  return (
    <div className="animate-fade-in p-6 sm:p-8 bg-white border border-slate-200 rounded-xl shadow-lg shadow-lime-500/10">
      <header className="text-center mb-8">
        <h2 className="text-3xl font-bold text-lime-700">Daily Horoscope</h2>
        <p className="text-slate-500 mt-2">A personalized cosmic message, just for you today.</p>
      </header>
      
      <div className="text-center max-w-xl mx-auto">
        {!hasRevealed && !isLoading && (
          <div className="flex flex-col items-center">
            <p className="text-slate-500 mb-6">Let the stars illuminate your path for today. Your reading will be saved for the rest of the day.</p>
            <button
              onClick={handleRevealHoroscope}
              className="px-8 py-3 bg-lime-600 text-white font-semibold rounded-lg hover:bg-lime-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:ring-lime-500 text-lg"
            >
              Reveal Today's Message
            </button>
          </div>
        )}

        {isLoading && (
          <div className="text-center min-h-[10rem] flex flex-col items-center justify-center">
             <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-lime-500"></div>
             <p className="mt-2 text-lime-600">Receiving today's transmission...</p>
          </div>
        )}
        
        {error && <p className="text-red-500">{error}</p>}
        
        {hasRevealed && horoscope && (
          <div className="animate-fade-in">
             <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg prose prose-strong:text-lime-600 max-w-none">
                 <SimpleMarkdown text={horoscope} />
             </div>
             <ShareAndDownload
                 contentToShare={getContentForShare}
                 downloadFileName={`Horoscope_${new Date().toISOString().split('T')[0]}.txt`}
                 shareTitle={`My Daily Horoscope`}
                 onAction={handleShareAction}
             />
          </div>
        )}
      </div>
    </div>
  );
};
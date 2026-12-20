import React, { useState, useEffect, useCallback } from 'react';
import type { ZodiacSign, TarotCard } from '../types';
import { TAROT_DATA } from '../constants';
import { getGenerativeContent } from '../services/geminiService';
import { ShareAndDownload } from './ShareAndDownload';
import { useUser } from '../contexts/UserContext';
import { XP_VALUES } from '../services/gamificationService';
import { cosmicAudio } from '../services/audioService';

interface DailyTarotProps {
  userSign: ZodiacSign;
}

interface StoredReading {
  cardName: string;
  interpretation: string;
  date: string;
}

const SimpleMarkdown: React.FC<{ text: string }> = React.memo(({ text }) => {
  const safeText = text || '';
  const html = safeText
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br />');
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
});


export const DailyTarot: React.FC<DailyTarotProps> = ({ userSign }) => {
  const { addXp } = useUser();
  const [drawnCard, setDrawnCard] = useState<TarotCard | null>(null);
  const [interpretation, setInterpretation] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    const storedData = localStorage.getItem('dailyTarot');
    if (storedData) {
      try {
        const reading: StoredReading = JSON.parse(storedData);
        if (reading.date === today) {
          const card = TAROT_DATA.find(c => c.name === reading.cardName);
          if (card) {
            setDrawnCard(card);
            setInterpretation(reading.interpretation);
          }
        }
      } catch (e) {
        console.error("Failed to parse stored tarot data", e);
        localStorage.removeItem('dailyTarot');
      }
    }
  }, []);

  const handleDrawCard = useCallback(async () => {
    setIsLoading(true);
    setError('');

    const randomCard = TAROT_DATA[Math.floor(Math.random() * TAROT_DATA.length)];
    setDrawnCard(randomCard);
    cosmicAudio.playChime(528);

    try {
      addXp(XP_VALUES.dailyTarotDraw, "Drew daily tarot", 'dailyTarotDraw');
      const prompt = `I am a ${userSign.name}. Today, I drew the **${randomCard.name}** tarot card. Its general meaning is: "${randomCard.description}". Please provide a short, mystical, and uplifting interpretation of what this card might mean for me today. Use markdown for formatting.`;
      const reading = await getGenerativeContent(prompt);
      setInterpretation(reading);

      const today = new Date().toISOString().split('T')[0];
      const newReading: StoredReading = {
        cardName: randomCard.name,
        interpretation: reading,
        date: today,
      };
      localStorage.setItem('dailyTarot', JSON.stringify(newReading));
    } catch (err)
     {
      console.error(err);
      setError('The cards are shrouded in mystery. Please try drawing again.');
      setDrawnCard(null);
    } finally {
      setIsLoading(false);
    }
  }, [userSign, addXp]);

  const getContentForShare = () => {
    if (!interpretation || !drawnCard) return '';
    const cleanInterpretation = interpretation.replace(/\*\*/g, '').replace(/<br \/>/g, '\n');
    return `
My Daily Tarot Reading (${new Date().toLocaleDateString()})

Card Drawn: ${drawnCard.name}
Meaning: ${drawnCard.description}

My personal interpretation:
${cleanInterpretation}
    `.trim();
  };

  const handleShareAction = () => {
    addXp(XP_VALUES.shareOrDownload, 'Shared daily tarot', 'shareOrDownload');
  };

  return (
    <div className="animate-fade-in p-6 sm:p-8 bg-white border border-slate-200 rounded-xl shadow-lg shadow-amber-500/10">
      <header className="text-center mb-8">
        <h2 className="text-3xl font-bold text-amber-700">Daily Tarot Reading</h2>
      </header>
      
      <div className="text-center">
        {!drawnCard && !isLoading && (
          <div className="flex flex-col items-center">
            <p className="text-slate-500 mb-6 max-w-md">Focus your energy and draw a card for today's guidance. Your reading is unique to you and will be saved for the day.</p>
            <button
              onClick={handleDrawCard}
              className="px-8 py-3 bg-amber-600 text-white font-semibold rounded-lg hover:bg-amber-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:ring-amber-500 text-lg"
            >
              Draw Your Card
            </button>
          </div>
        )}

        {(isLoading || drawnCard) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center min-h-[20rem]">
            <div className={`transition-opacity duration-700 flex justify-center ${isLoading ? 'opacity-50' : 'opacity-100'}`}>
              {drawnCard ? (
                <div className="p-2 bg-slate-100 border-2 border-slate-300 rounded-xl shadow-lg transform hover:scale-105 transition-transform max-w-[250px]">
                  <img src={drawnCard.imageUrl} alt={drawnCard.name} className="w-full rounded-lg" />
                  <p className="mt-2 font-bold text-lg text-slate-800">{drawnCard.name}</p>
                </div>
              ) : (
                <div className="w-full max-w-[250px] aspect-[2/3] bg-slate-100 rounded-xl flex items-center justify-center">
                   <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500"></div>
                </div>
              )}
            </div>
            <div className="text-left">
              {isLoading && !interpretation && (
                 <p className="text-amber-600">Interpreting the cosmos for you...</p>
              )}
              {error && <p className="text-red-500">{error}</p>}
              {interpretation && (
                 <div className="animate-fade-in">
                    <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg prose prose-strong:text-amber-600 max-w-none">
                        <SimpleMarkdown text={interpretation} />
                    </div>
                    <ShareAndDownload
                        contentToShare={getContentForShare}
                        downloadFileName={`Tarot_Reading_${new Date().toISOString().split('T')[0]}.txt`}
                        shareTitle={`My Daily Tarot Reading`}
                        onAction={handleShareAction}
                    />
                 </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
import React, { useState, useCallback } from 'react';
import type { ZodiacSign, Rune } from '../types';
import { RUNE_DATA } from '../constants';
import { getRuneReading } from '../services/geminiService';
import { useUser } from '../contexts/UserContext';
import { XP_VALUES } from '../services/gamificationService';
import { ShareAndDownload } from './ShareAndDownload';

const SimpleMarkdown: React.FC<{ text: string }> = React.memo(({ text }) => {
  const safeText = text || '';
  const html = safeText
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br />');
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
});

type AnimationState = 'idle' | 'casting' | 'revealed';

export const RuneCasting: React.FC<{ userSign: ZodiacSign }> = ({ userSign }) => {
  const { addXp } = useUser();
  const [castRune, setCastRune] = useState<Rune | null>(null);
  const [interpretation, setInterpretation] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [animationState, setAnimationState] = useState<AnimationState>('idle');

  const handleCastRunes = useCallback(async () => {
    setAnimationState('casting');
    setError('');
    setInterpretation('');
    setCastRune(null);

    const randomRune = RUNE_DATA[Math.floor(Math.random() * RUNE_DATA.length)];
    
    setTimeout(async () => {
        setCastRune(randomRune);
        setAnimationState('revealed');
        setIsLoading(true);

        try {
            const today = new Date().toISOString().split('T')[0];
            const lastCastDate = localStorage.getItem('lastRuneCastDate');
            if (lastCastDate !== today) {
                addXp(XP_VALUES.castRune, "Cast the daily rune", 'castRune');
                localStorage.setItem('lastRuneCastDate', today);
            }
            
            const reading = await getRuneReading(randomRune.name, randomRune.keyword, userSign.name);
            setInterpretation(reading);
        } catch (err) {
            console.error(err);
            setError('The runes are shrouded in mystery. Please try casting again.');
        } finally {
            setIsLoading(false);
        }
    }, 2000); // Wait for the casting animation to finish

  }, [addXp, userSign.name]);

  const reset = () => {
    setAnimationState('idle');
    setCastRune(null);
    setInterpretation('');
    setError('');
  };
  
  const getContentForShare = () => {
    if (!interpretation || !castRune) return '';
    const cleanInterpretation = interpretation.replace(/\*\*/g, '').replace(/<br \/>/g, '\n');
    return `
My Rune Casting:

Rune: ${castRune.name} (${castRune.symbol}) - ${castRune.keyword}

My Interpretation:
${cleanInterpretation}
    `.trim();
  };

  const handleShareAction = () => {
    addXp(XP_VALUES.shareOrDownload, 'Shared rune casting', 'shareOrDownload');
  };

  return (
    <div className="animate-fade-in p-6 sm:p-8 bg-white border border-slate-200 rounded-xl shadow-lg shadow-zinc-500/10">
      <header className="text-center mb-4">
        <h2 className="text-3xl font-bold text-zinc-700">Rune Casting</h2>
        <p className="text-slate-500 mt-2">Focus your intent and cast the ancient runes for guidance.</p>
      </header>
      
      <div className="rune-casting-area">
        {animationState === 'idle' && (
           RUNE_DATA.map((rune, index) => {
            const angle = (index / RUNE_DATA.length) * 360;
            const radius = 110;
            const x = radius * Math.cos((angle * Math.PI) / 180);
            const y = radius * Math.sin((angle * Math.PI) / 180);
            return (
              <div
                key={rune.name}
                className="rune-stone"
                style={{ transform: `translate(${x}px, ${y}px)` }}
              >
                {rune.symbol}
              </div>
            );
          })
        )}
        {animationState === 'casting' && (
           RUNE_DATA.map((rune, index) => {
             const angle = (index / RUNE_DATA.length) * 360;
             const radius = 110;
             const x = radius * Math.cos((angle * Math.PI) / 180);
             const y = radius * Math.sin((angle * Math.PI) / 180);
             return (
               <div
                key={rune.name}
                className="rune-stone casting"
                style={{ 
                    '--start-transform': `translate(${x}px, ${y}px) rotateY(0deg)`,
                    animationDelay: `${Math.random() * 0.2}s`
                } as React.CSSProperties}
              >
                {rune.symbol}
               </div>
             );
           })
        )}
        {animationState === 'revealed' && castRune && (
          <div className="rune-stone selected-animation">{castRune.symbol}</div>
        )}
      </div>

      <div className="text-center min-h-[16rem]">
        {animationState === 'idle' && (
            <button
              onClick={handleCastRunes}
              className="px-8 py-3 bg-zinc-700 text-white font-semibold rounded-lg hover:bg-zinc-800 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:ring-zinc-500 text-lg"
            >
              Cast the Runes
            </button>
        )}
        
        {animationState === 'revealed' && (
            <div className="animate-fade-in">
                {castRune && (
                    <div className="mb-4">
                        <h3 className="text-2xl font-bold text-zinc-800">{castRune.name}</h3>
                        <p className="text-slate-500">{castRune.keyword}</p>
                    </div>
                )}
                {isLoading && (
                    <div className="flex justify-center items-center gap-2">
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-zinc-500"></div>
                        <p className="text-zinc-600">Interpreting the runes...</p>
                    </div>
                )}
                {error && <p className="text-red-500">{error}</p>}
                {interpretation && (
                    <>
                        <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg prose prose-strong:text-zinc-600 max-w-none">
                            <SimpleMarkdown text={interpretation} />
                        </div>
                         <ShareAndDownload
                            contentToShare={getContentForShare}
                            downloadFileName={`Rune_Casting_${new Date().toISOString().split('T')[0]}.txt`}
                            shareTitle={`My Rune Casting`}
                            onAction={handleShareAction}
                        />
                        <button
                          onClick={reset}
                          className="w-full sm:w-auto mt-2 px-6 py-2 bg-slate-200 text-slate-700 font-semibold rounded-lg hover:bg-slate-300 transition-colors"
                        >
                          Cast Again
                        </button>
                    </>
                )}
            </div>
        )}
      </div>

    </div>
  );
};
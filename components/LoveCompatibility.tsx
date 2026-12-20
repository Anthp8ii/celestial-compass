import React, { useState, useCallback } from 'react';
import type { ZodiacSign } from '../types';
import { ZODIAC_DATA } from '../constants';
import { getGenerativeContent } from '../services/geminiService';
import { ZodiacSymbol3D } from './ZodiacSymbol3D';
import { useUser } from '../contexts/UserContext';
import { ShareAndDownload } from './ShareAndDownload';
import { XP_VALUES } from '../services/gamificationService';

interface LoveCompatibilityProps {
  userSign: ZodiacSign;
}

const SimpleMarkdown: React.FC<{ text: string }> = React.memo(({ text }) => {
  const safeText = text || '';
  const html = safeText
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br />');
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
});

export const LoveCompatibility: React.FC<LoveCompatibilityProps> = ({ userSign }) => {
  const { user, addXp } = useUser();
  const [selectedSign, setSelectedSign] = useState<ZodiacSign | null>(null);
  const [result, setResult] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const otherSigns = ZODIAC_DATA.filter(sign => sign.name !== userSign.name);

  const handleCheckCompatibility = useCallback(async () => {
    if (!selectedSign) return;

    setIsLoading(true);
    setResult('');
    setError('');

    try {
      addXp(XP_VALUES.compatibilityCheck, `Checked ${userSign.name} + ${selectedSign.name}`, 'compatibilityCheck');
      const preferenceContext = user.sexualPreference ? `(User identifies as ${user.sexualPreference})` : '';
      
      const prompt = `Provide a short, insightful, and slightly mystical love compatibility reading between ${userSign.name} (as the primary person${preferenceContext}) and ${selectedSign.name}. Focus on their core dynamics, strengths, and potential challenges. Use gender-neutral language unless the specific pairing implies otherwise based on the user's preference context. Use markdown for formatting.`;
      const reading = await getGenerativeContent(prompt);
      setResult(reading);
    } catch (err) {
      console.error(err);
      setError('A cosmic interference prevented this reading. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [userSign, selectedSign, addXp, user.sexualPreference]);
  
  const handleSignSelect = (sign: ZodiacSign) => {
    setSelectedSign(sign);
    setResult(''); // Clear previous results
    setError('');
  };

  const getContentForShare = () => {
    if (!result || !selectedSign) return '';
    const cleanResult = result.replace(/\*\*/g, '').replace(/<br \/>/g, '\n');
    return `
Love Compatibility: ${userSign.name} + ${selectedSign.name}

${cleanResult}
    `.trim();
  };
  
  const handleShareAction = () => {
    addXp(XP_VALUES.shareOrDownload, `Shared compatibility reading`, 'shareOrDownload');
  };

  return (
    <div className="animate-fade-in p-6 sm:p-8 bg-white border border-slate-200 rounded-xl shadow-lg shadow-rose-500/10">
      <header className="text-center mb-8">
        <h2 className="text-3xl font-bold text-rose-700">Love Compatibility</h2>
        <p className="text-slate-500 mt-2">Select a sign to see how your energies align with others.</p>
      </header>

      <div className="flex justify-center items-center gap-4 my-8">
          <div className="p-4 rounded-lg bg-rose-100 border border-rose-200/80 text-center w-28 flex flex-col items-center">
            <ZodiacSymbol3D symbol={userSign.interpretations[0].symbol} animationType={user.animation} className="text-4xl text-rose-600" />
            <p className="font-bold text-sm mt-2">{userSign.name}</p>
          </div>
          <span className="text-2xl text-rose-500 font-light">+</span>
          <div className={`p-4 rounded-lg border text-center w-28 flex flex-col items-center transition-colors ${selectedSign ? 'bg-rose-100 border-rose-200/80' : 'bg-slate-100 border-slate-300'}`}>
            {selectedSign ? 
                <ZodiacSymbol3D symbol={selectedSign.interpretations[0].symbol} animationType={user.animation} className="text-4xl text-rose-600" /> :
                <span className="text-4xl text-slate-400">?</span>
            }
            <p className="font-bold text-sm mt-2 h-5">{selectedSign?.name || '...'}</p>
          </div>
        </div>

      {!result && !isLoading && (
        <div className="mt-8">
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
                {otherSigns.map((sign) => (
                    <button
                        key={sign.name}
                        onClick={() => handleSignSelect(sign)}
                        className={`group flex flex-col items-center p-3 border rounded-xl text-center transition-all duration-200 transform hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-offset-2 ${selectedSign?.name === sign.name ? 'bg-rose-100 border-rose-400 ring-2 ring-rose-500' : 'bg-white/50 border-slate-200 hover:border-rose-300 focus:ring-rose-500'}`}
                    >
                       <ZodiacSymbol3D symbol={sign.interpretations[0].symbol} animationType={user.animation} className="text-3xl text-rose-500" />
                        <h4 className="mt-2 font-bold text-sm text-slate-800">{sign.name}</h4>
                    </button>
                ))}
            </div>
            <button
                onClick={handleCheckCompatibility}
                disabled={!selectedSign || isLoading}
                className="w-full mt-8 px-6 py-3 bg-rose-600 text-white font-semibold rounded-lg hover:bg-rose-700 disabled:bg-rose-300 disabled:cursor-not-allowed disabled:text-slate-500 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:ring-rose-500"
              >
                {isLoading ? 'Reading the Stars...' : 'Reveal Compatibility'}
            </button>
        </div>
      )}

      <div className="min-h-[10rem] mt-8">
        {isLoading && (
          <div className="text-center">
             <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-rose-500"></div>
             <p className="mt-2 text-rose-600">Consulting the cosmos...</p>
          </div>
        )}
        {error && <p className="text-center text-red-500">{error}</p>}
        {result && (
          <div className="animate-fade-in">
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg prose prose-strong:text-rose-600 max-w-none">
              <SimpleMarkdown text={result} />
            </div>
            
            <ShareAndDownload
              contentToShare={getContentForShare}
              downloadFileName={`${userSign.name}_${selectedSign?.name}_Compatibility.txt`}
              shareTitle={`Love Compatibility: ${userSign.name} + ${selectedSign?.name}`}
              onAction={handleShareAction}
            />

            <button
              onClick={() => { setResult(''); setSelectedSign(null); }}
              className="w-full mt-2 px-6 py-2 bg-slate-200 text-slate-700 font-semibold rounded-lg hover:bg-slate-300 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:ring-rose-500"
            >
              Check Another Sign
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
import React, { useState, useCallback } from 'react';
import type { ZodiacSign } from '../types';
import { ZODIAC_DATA } from '../constants';
import { getSynastryReading } from '../services/geminiService';
import { ZodiacSymbol3D } from './ZodiacSymbol3D';
import { useUser } from '../contexts/UserContext';
import { ShareAndDownload } from './ShareAndDownload';
import { XP_VALUES } from '../services/gamificationService';

const SimpleMarkdown: React.FC<{ text: string }> = React.memo(({ text }) => {
  const safeText = text || '';
  const html = safeText
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br />');
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
});

export const SynastryChart: React.FC<{ userSign: ZodiacSign }> = ({ userSign }) => {
  const { user, addXp } = useUser();
  const [partnerSign, setPartnerSign] = useState<ZodiacSign | null>(null);
  const [result, setResult] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const otherSigns = ZODIAC_DATA;

  const handleGenerateChart = useCallback(async () => {
    if (!partnerSign) return;

    setIsLoading(true);
    setResult('');
    setError('');

    try {
      addXp(XP_VALUES.synastryChart, `Created Synastry: ${userSign.name} + ${partnerSign.name}`, 'synastryChart');
      const preferenceContext = user.sexualPreference ? `(User identifies as ${user.sexualPreference})` : '';
      
      const prompt = `You are an expert in synastry (relationship astrology). Provide a detailed and insightful compatibility reading between **${userSign.name}** (User${preferenceContext}) and **${partnerSign.name}**.

Analyze their dynamic across the following key areas:
- **Overall Harmony**: How do their core energies blend? What is the general feeling of this connection?
- **Strengths of the Union**: What are the best aspects of this partnership? Where do they shine together?
- **Potential Challenges**: Where might friction or misunderstanding arise? What should they be mindful of?
- **Cosmic Advice**: A short, positive piece of advice for this couple to help their relationship thrive.

Be mindful of the user's identity context when describing relationship dynamics. Keep the tone wise and encouraging. Use markdown for formatting with bold titles for each section.`;

      const reading = await getSynastryReading(userSign.name, partnerSign.name + ` -- PROMPT_OVERRIDE: ${prompt}`);
      setResult(reading);
    } catch (err) {
      console.error(err);
      setError('A cosmic interference prevented this reading. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [userSign, partnerSign, addXp, user.sexualPreference]);
  
  const getContentForShare = () => {
    if (!result || !partnerSign) return '';
    const cleanResult = result.replace(/\*\*/g, '').replace(/<br \/>/g, '\n');
    return `
Synastry Chart: ${userSign.name} & ${partnerSign.name}

${cleanResult}
    `.trim();
  };
  
  const handleShareAction = () => {
    addXp(XP_VALUES.shareOrDownload, 'Shared synastry chart');
  };
  
  const handleReset = () => {
    setPartnerSign(null);
    setResult('');
    setError('');
  };

  return (
    <div className="animate-fade-in p-6 sm:p-8 bg-white border border-slate-200 rounded-xl shadow-lg shadow-purple-500/10">
      <header className="text-center mb-8">
        <h2 className="text-3xl font-bold text-purple-700">Synastry Chart</h2>
        <p className="text-slate-500 mt-2">Explore the intricate cosmic dance between two souls.</p>
      </header>

      {!result && !isLoading && (
        <div className="max-w-lg mx-auto">
          <div className="flex justify-center items-center gap-4 my-8">
              <div className="p-4 rounded-lg bg-purple-100 border border-purple-200/80 text-center w-32 flex flex-col items-center">
                <ZodiacSymbol3D symbol={userSign.interpretations[0].symbol} animationType={user.animation} className="text-5xl text-purple-600" />
                <p className="font-bold text-md mt-2">{userSign.name}</p>
                <p className="text-xs text-slate-500">(You)</p>
              </div>
              <span className="text-3xl text-purple-500 font-light">&</span>
              <div className={`p-4 rounded-lg border text-center w-32 flex flex-col items-center transition-colors ${partnerSign ? 'bg-purple-100 border-purple-200/80' : 'bg-slate-100 border-slate-300'}`}>
                {partnerSign ? 
                    <ZodiacSymbol3D symbol={partnerSign.interpretations[0].symbol} animationType={user.animation} className="text-5xl text-purple-600" /> :
                    <span className="text-5xl text-slate-400">?</span>
                }
                <p className="font-bold text-md mt-2 h-6">{partnerSign?.name || '...'}</p>
                <p className="text-xs text-slate-500">(Partner)</p>
              </div>
          </div>
          
          <div>
            <label htmlFor="partner-sign" className="block text-center text-slate-600 mb-2">Select your partner's sign:</label>
            <select
                id="partner-sign"
                value={partnerSign?.name || ''}
                onChange={(e) => setPartnerSign(otherSigns.find(s => s.name === e.target.value) || null)}
                className="w-full px-4 py-3 bg-white border border-slate-300 rounded-lg text-slate-800 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all"
            >
                <option value="" disabled>Choose a sign...</option>
                {otherSigns.map(sign => (
                    <option key={sign.name} value={sign.name}>{sign.name}</option>
                ))}
            </select>
          </div>

          <button
              onClick={handleGenerateChart}
              disabled={!partnerSign || isLoading}
              className="w-full mt-6 px-6 py-3 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 disabled:bg-purple-300 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:ring-purple-500"
            >
              Reveal Synastry
          </button>
        </div>
      )}

      <div className="min-h-[10rem] mt-8 max-w-2xl mx-auto">
        {isLoading && (
          <div className="text-center">
             <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500"></div>
             <p className="mt-2 text-purple-600">Reading the connection between the stars...</p>
          </div>
        )}
        {error && <p className="text-center text-red-500">{error}</p>}
        {result && partnerSign && (
          <div className="animate-fade-in">
            <h3 className="text-2xl font-bold text-center mb-4 text-slate-800">{userSign.name} & {partnerSign.name}</h3>
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg prose prose-strong:text-purple-600 max-w-none">
              <SimpleMarkdown text={result} />
            </div>
            
            <ShareAndDownload
              contentToShare={getContentForShare}
              downloadFileName={`Synastry_${userSign.name}_${partnerSign.name}.txt`}
              shareTitle={`Synastry Chart: ${userSign.name} & ${partnerSign.name}`}
              onAction={handleShareAction}
            />

            <button
              onClick={handleReset}
              className="w-full mt-2 px-6 py-2 bg-slate-200 text-slate-700 font-semibold rounded-lg hover:bg-slate-300 transition-colors"
            >
              Analyze Another Connection
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
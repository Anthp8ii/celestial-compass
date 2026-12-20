import React, { useState, useCallback, useEffect } from 'react';
import type { ZodiacSign, NatalChartData } from '../types';
import { useUser } from '../contexts/UserContext';
import { getNatalChartInterpretation } from '../services/geminiService';
import { XP_VALUES } from '../services/gamificationService';
import { ShareAndDownload } from './ShareAndDownload';

interface NatalChartProps {
  userSign: ZodiacSign;
}

const SimpleMarkdown: React.FC<{ text: string }> = React.memo(({ text }) => {
  const safeText = text || '';
  const html = safeText
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br />');
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
});

// A mock function to generate a plausible-looking but not astronomically correct chart.
const mockChartForSign = (sunSign: string): NatalChartData => {
  const signs = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
  const planets = ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn'];
  
  const placements = planets.map(planet => {
    if (planet === 'Sun') {
      return { planet, sign: sunSign };
    }
    // Simple pseudo-random assignment for other planets
    const signIndex = (signs.indexOf(sunSign) + planets.indexOf(planet) * 3) % signs.length;
    return { planet, sign: signs[signIndex] };
  });

  return { placements };
};

export const NatalChart: React.FC<NatalChartProps> = ({ userSign }) => {
  const { addXp } = useUser();
  const [interpretation, setInterpretation] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [chartData, setChartData] = useState<NatalChartData | null>(null);

  const handleGenerateChart = useCallback(async () => {
    setIsLoading(true);
    setError('');

    try {
      addXp(XP_VALUES.generateNatalChart, "Generated natal chart", 'generateNatalChart');
      const mockedChart = mockChartForSign(userSign.name);
      setChartData(mockedChart);

      const result = await getNatalChartInterpretation(mockedChart);
      setInterpretation(result);
    } catch (err) {
      console.error(err);
      setError('A cosmic interference prevented this reading. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [userSign, addXp]);
  
  useEffect(() => {
    // Automatically generate the chart when the component mounts
    handleGenerateChart();
  }, [handleGenerateChart]);

  const getContentForShare = () => {
    if (!interpretation || !chartData) return '';
    const cleanInterpretation = interpretation.replace(/\*\*/g, '').replace(/<br \/>/g, '\n');
     const placements = chartData.placements.map(p => `${p.planet} in ${p.sign}`).join('\n');
    return `
My Natal Blueprint (${userSign.name}):

Major Placements:
${placements}

Interpretations:
${cleanInterpretation}
    `.trim();
  };
  
  const handleShareAction = () => {
    addXp(XP_VALUES.shareOrDownload, 'Shared natal chart', 'shareOrDownload');
  };

  return (
    <div className="animate-fade-in p-6 sm:p-8 bg-white border border-slate-200 rounded-xl shadow-lg shadow-cyan-500/10">
      <header className="text-center mb-8">
        <h2 className="text-3xl font-bold text-cyan-700">Your Celestial Blueprint</h2>
        <p className="text-slate-500 mt-2">Discover the planetary placements that shape your cosmic identity.</p>
        <p className="text-xs text-slate-400 mt-2">(Note: This is a simplified, illustrative chart based on your Sun sign.)</p>
      </header>

      <div className="min-h-[20rem]">
        {isLoading && (
          <div className="text-center">
             <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-500"></div>
             <p className="mt-2 text-cyan-600">Calculating your cosmic coordinates...</p>
          </div>
        )}
        {error && <p className="text-center text-red-500">{error}</p>}
        {interpretation && (
          <div className="animate-fade-in">
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg prose prose-strong:text-cyan-600 max-w-none">
              <SimpleMarkdown text={interpretation} />
            </div>
            
            <ShareAndDownload
              contentToShare={getContentForShare}
              downloadFileName={`Natal_Chart_${userSign.name}.txt`}
              shareTitle={`My Natal Blueprint (${userSign.name})`}
              onAction={handleShareAction}
            />
          </div>
        )}
      </div>
    </div>
  );
};
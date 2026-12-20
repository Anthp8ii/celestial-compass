import React, { useEffect, useRef, useState, useCallback } from 'react';
import { getGenerativeContent } from '../services/geminiService';
import { useUser } from '../contexts/UserContext';
import { XP_VALUES } from '../services/gamificationService';
import { TelescopeIcon } from './icons/TelescopeIcon';

const SimpleMarkdown: React.FC<{ text: string }> = React.memo(({ text }) => {
  const safeText = text || '';
  const html = safeText
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br />');
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
});

export const CosmicVoyage: React.FC = () => {
  const { addXp } = useUser();
  const [discovery, setDiscovery] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const starfieldSmRef = useRef<HTMLDivElement>(null);
  const starfieldMdRef = useRef<HTMLDivElement>(null);
  const starfieldLgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Trigger fade-in animation for starfields
    const timer = setTimeout(() => {
      if (starfieldSmRef.current) starfieldSmRef.current.style.opacity = '0.5';
      if (starfieldMdRef.current) starfieldMdRef.current.style.opacity = '0.7';
      if (starfieldLgRef.current) starfieldLgRef.current.style.opacity = '1';
    }, 100);
    return () => clearTimeout(timer);
  }, []);
  
  const handleDiscover = useCallback(async () => {
    setIsLoading(true);
    setError('');
    setDiscovery('');

    try {
        const prompt = "Tell me a single, fascinating, and awe-inspiring fact about space, astronomy, or the cosmos. The fact should be relatively short and easy to understand for a layperson. Start the fact directly without any introductory text like 'Here's a fact:'. Use markdown for emphasis where appropriate.";
        const fact = await getGenerativeContent(prompt);
        setDiscovery(fact);
        addXp(XP_VALUES.cosmicDiscovery, "Discovered a cosmic wonder", 'cosmicDiscovery');
    } catch(err) {
        console.error(err);
        setError('A cosmic interference clouded the vision. Please try again.');
    } finally {
        setIsLoading(false);
    }
  }, [addXp]);

  return (
    <div className="animate-fade-in relative p-6 sm:p-8 bg-slate-900 border border-slate-700 rounded-xl shadow-lg shadow-fuchsia-500/10 overflow-hidden h-full flex flex-col items-center justify-center text-center">
      <div ref={starfieldSmRef} className="starfield stars-sm"></div>
      <div ref={starfieldMdRef} className="starfield stars-md"></div>
      <div ref={starfieldLgRef} className="starfield stars-lg"></div>

      <div className="relative z-10 w-full max-w-2xl">
        <h2 className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-fuchsia-400 to-sky-300 mb-4">
          Embark on a Cosmic Voyage
        </h2>
        <p className="text-slate-300 mx-auto text-lg mb-8">
          The universe is vast and full of wonders. Press the button below to journey to a new discovery, powered by the cosmic knowledge of AI.
        </p>

        <div className="min-h-[12rem] flex items-center justify-center">
            {isLoading && (
                 <div className="inline-block animate-spin rounded-full h-10 w-10 border-b-2 border-fuchsia-400"></div>
            )}
            {error && <p className="text-red-400">{error}</p>}
            {discovery && (
                <div className="animate-fade-in p-6 bg-white/5 rounded-lg border border-white/10 backdrop-blur-sm shadow-2xl">
                    <p className="text-lg text-slate-200 leading-relaxed prose prose-strong:text-fuchsia-300 max-w-none">
                        <SimpleMarkdown text={discovery} />
                    </p>
                </div>
            )}
        </div>

        <div className="mt-8">
            <button
                onClick={handleDiscover}
                disabled={isLoading}
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-fuchsia-600 to-sky-600 text-white font-bold rounded-full hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed transition-transform focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-fuchsia-500 text-lg"
            >
                <TelescopeIcon className="w-6 h-6" />
                <span>{isLoading ? 'Searching the stars...' : 'Discover a Wonder'}</span>
            </button>
        </div>
      </div>
    </div>
  );
};
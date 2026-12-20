import React, { useState, useCallback } from 'react';
import type { ZodiacSign } from '../types';
import { generateAstrologicalImage } from '../services/geminiService';
import { useUser } from '../contexts/UserContext';
import { XP_VALUES } from '../services/gamificationService';
import { SparklesIcon } from './icons/SparklesIcon';
import { DownloadIcon } from './icons/DownloadIcon';

interface CosmicCanvasProps {
  userSign: ZodiacSign;
}

const suggestionChips = [
    'ethereal',
    'cyberpunk city',
    'made of fire and stars',
    'in an enchanted forest',
    'as a mystical god/goddess',
    'in a watercolor style',
];

export const CosmicCanvas: React.FC<CosmicCanvasProps> = ({ userSign }) => {
  const { addXp } = useUser();
  const [prompt, setPrompt] = useState<string>(`A beautiful artistic representation of the zodiac sign ${userSign.name}...`);
  const [generatedImage, setGeneratedImage] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const handleGenerate = useCallback(async () => {
    if (!prompt.trim()) return;

    setIsLoading(true);
    setError('');
    setGeneratedImage('');

    try {
      addXp(XP_VALUES.generateAIArt, "Generated AI art", 'generateAIArt');
      const imageBytes = await generateAstrologicalImage(prompt);
      setGeneratedImage(imageBytes);
    } catch (err) {
      console.error(err);
      setError('A cosmic interference distorted the vision. Please try a different prompt.');
    } finally {
      setIsLoading(false);
    }
  }, [prompt, addXp]);
  
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = `data:image/jpeg;base64,${generatedImage}`;
    link.download = `cosmic_canvas_${Date.now()}.jpeg`;
    link.click();
    addXp(XP_VALUES.shareOrDownload, "Downloaded AI art", 'shareOrDownload');
  };

  return (
    <div className="animate-fade-in p-6 sm:p-8 bg-white border border-slate-200 rounded-xl shadow-lg shadow-orange-500/10">
      <header className="text-center mb-8">
        <h2 className="text-3xl font-bold text-orange-700">Cosmic Canvas</h2>
        <p className="text-slate-500 mt-2">Bring your astrological visions to life with the power of AI.</p>
      </header>
      
      <div className="max-w-xl mx-auto">
        <div className="mb-4">
            <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe your vision..."
                className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 placeholder-slate-400 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all resize-none custom-scrollbar"
                rows={3}
                disabled={isLoading}
            />
            <div className="mt-2 flex flex-wrap gap-2">
                {suggestionChips.map(chip => (
                    <button key={chip} onClick={() => setPrompt(p => `${p} ${chip}`)} className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-full hover:bg-slate-200 transition-colors" disabled={isLoading}>
                        + {chip}
                    </button>
                ))}
            </div>
        </div>

        <button
          onClick={handleGenerate}
          disabled={isLoading || !prompt.trim()}
          className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-orange-600 text-white font-semibold rounded-lg hover:bg-orange-700 disabled:bg-orange-300 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:ring-orange-500"
        >
          <SparklesIcon className="w-5 h-5" />
          {isLoading ? 'Creating...' : 'Generate Image'}
        </button>
      </div>
      
      <div className="mt-8 min-h-[20rem] flex flex-col items-center justify-center">
        {isLoading && (
          <div className="text-center">
             <div className="inline-block animate-spin rounded-full h-10 w-10 border-b-2 border-orange-500"></div>
             <p className="mt-4 text-orange-600">Painting with starlight...</p>
          </div>
        )}
        {error && <p className="text-center text-red-500 p-4 bg-red-50 rounded-lg">{error}</p>}
        {generatedImage && (
          <div className="animate-fade-in text-center">
            <img 
                src={`data:image/jpeg;base64,${generatedImage}`} 
                alt="AI generated astrological art"
                className="rounded-lg shadow-xl border-4 border-white max-w-sm w-full"
            />
            <button
                onClick={handleDownload}
                className="mt-4 inline-flex items-center justify-center gap-2 px-5 py-2 text-sm text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-md transition-colors"
            >
                <DownloadIcon className="w-5 h-5" />
                Download Image
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
import React, { useState, useCallback } from 'react';
import { QuestionMarkCircleIcon } from './icons/QuestionMarkCircleIcon';
import { SparklesIcon } from './icons/SparklesIcon';
import { getCosmicQueryAnswer } from '../services/geminiService';

const QUERIES = [
    "If the universe is expanding, what is it expanding into?",
    "Does your zodiac sign truly influence your personality, or is it the power of belief?",
    "What secrets might black holes hold about the nature of time and space?",
    "Could there be forms of life in the cosmos that we can't even imagine?",
    "Is there a universal consciousness that connects all living things?",
    "How does the Moon's gravitational pull affect not just tides, but also us?",
    "What is the sound of a star being born?",
    "If you could ask the cosmos one question, what would it be?",
    "Are we living in a simulation, a grand cosmic play?",
    "What is the true nature of dark matter and dark energy?",
    "How do ancient astrological traditions from different cultures overlap?",
    "Does fate exist, or do we create our own destiny with every choice?",
    "What forgotten knowledge did ancient civilizations possess about the stars?",
];

const getQueryForDay = () => {
    const today = new Date();
    const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000);
    return QUERIES[dayOfYear % QUERIES.length];
};

const SimpleMarkdown: React.FC<{ text: string }> = React.memo(({ text }) => {
  const safeText = text || '';
  const html = safeText
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br />');
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
});

export const CosmicQuery: React.FC = () => {
    const staticQuery = getQueryForDay();
    
    const [input, setInput] = useState('');
    const [response, setResponse] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        setIsLoading(true);
        setError('');
        setResponse('');
        try {
            const answer = await getCosmicQueryAnswer(input);
            setResponse(answer);
        } catch (err) {
            setError('The cosmos is silent. Please try again later.');
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleReset = () => {
        setInput('');
        setResponse('');
        setError('');
    };

    return (
        <div className="mt-8 mb-12 p-6 bg-slate-800/50 border border-slate-700 rounded-xl shadow-lg backdrop-blur-sm animate-fade-in max-w-2xl mx-auto">
            <h3 className="text-sm font-semibold text-amber-400 mb-2 flex items-center justify-center gap-2">
                <QuestionMarkCircleIcon className="w-5 h-5" />
                Cosmic Query
            </h3>
            
            {response ? (
                <div className="animate-fade-in">
                    <p className="text-slate-300 mb-2 text-sm">You asked: <span className="italic">"{input}"</span></p>
                    <div className="p-4 bg-slate-900/50 border border-slate-600 rounded-lg text-slate-200 prose prose-strong:text-amber-300 max-w-none">
                        <SimpleMarkdown text={response} />
                    </div>
                    <button onClick={handleReset} className="mt-4 text-sm text-amber-400 hover:text-amber-300">
                        Ask another question
                    </button>
                </div>
            ) : (
                <>
                    <p className="text-lg text-slate-200 italic mb-6">"{staticQuery}"</p>
                    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Ask the cosmos a question..."
                            className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all"
                            disabled={isLoading}
                        />
                        <button
                            type="submit"
                            disabled={isLoading || !input.trim()}
                            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-amber-600 text-white font-semibold rounded-lg hover:bg-amber-700 disabled:bg-amber-400/50 disabled:cursor-not-allowed transition-colors"
                        >
                            <SparklesIcon className="w-5 h-5" />
                            <span>{isLoading ? 'Consulting...' : 'Query'}</span>
                        </button>
                    </form>
                </>
            )}
            {error && <p className="text-red-400 text-center mt-3">{error}</p>}
        </div>
    );
};
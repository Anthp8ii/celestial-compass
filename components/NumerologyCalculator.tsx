import React, { useState, useCallback } from 'react';
import { useUser } from '../contexts/UserContext';
import { getNumerologyReading } from '../services/geminiService';
import { XP_VALUES } from '../services/gamificationService';
import { ShareAndDownload } from './ShareAndDownload';

const SimpleMarkdown: React.FC<{ text: string }> = React.memo(({ text }) => {
  const safeText = text || '';
  const html = safeText
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br />');
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
});

// --- Numerology Calculation Logic ---

const reduceToSingleDigit = (num: number): number => {
    if (num === 11 || num === 22 || num === 33) {
        return num; // Master numbers are not reduced
    }
    let sum = num;
    while (sum > 9) {
        sum = sum.toString().split('').reduce((acc, digit) => acc + parseInt(digit, 10), 0);
        if (sum === 11 || sum === 22 || sum === 33) {
            return sum;
        }
    }
    return sum;
};

const calculateLifePath = (date: Date): number => {
    const day = reduceToSingleDigit(date.getDate());
    const month = reduceToSingleDigit(date.getMonth() + 1);
    const year = reduceToSingleDigit(date.getFullYear().toString().split('').reduce((acc, digit) => acc + parseInt(digit, 10), 0));
    
    return reduceToSingleDigit(day + month + year);
};

const getCharValue = (char: string): number => {
    const code = char.toLowerCase().charCodeAt(0) - 96; // a=1, b=2, etc.
    if (code < 1 || code > 26) return 0;
    return (code - 1) % 9 + 1;
};

const calculateDestinyNumber = (name: string): number => {
    const sum = name.split('').reduce((acc, char) => acc + getCharValue(char), 0);
    return reduceToSingleDigit(sum);
};


export const NumerologyCalculator: React.FC = () => {
    const { user, addXp } = useUser();
    const [name, setName] = useState(user.name);
    const [date, setDate] = useState('');
    const [reading, setReading] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [calculatedNumbers, setCalculatedNumbers] = useState<{lifePath: number, destiny: number} | null>(null);

    const handleCalculate = useCallback(async (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim() || !date) {
            setError('Please provide your full name and birth date.');
            return;
        }
        
        setIsLoading(true);
        setError('');
        setReading('');
        setCalculatedNumbers(null);

        try {
            const selectedDate = new Date(date);
            const userTimezoneOffset = selectedDate.getTimezoneOffset() * 60000;
            const birthDate = new Date(selectedDate.getTime() + userTimezoneOffset);

            const lifePath = calculateLifePath(birthDate);
            const destiny = calculateDestinyNumber(name);
            setCalculatedNumbers({ lifePath, destiny });
            
            addXp(XP_VALUES.generateNumerologyReport, "Calculated Numerology report", 'generateNumerologyReport');
            const result = await getNumerologyReading(name, lifePath, destiny);
            setReading(result);

        } catch (err) {
            console.error(err);
            setError('A cosmic interference prevented this reading. Please try again.');
        } finally {
            setIsLoading(false);
        }
    }, [name, date, addXp]);

    const getContentForShare = () => {
        if (!reading || !calculatedNumbers) return '';
        const cleanReading = reading.replace(/\*\*/g, '').replace(/<br \/>/g, '\n');
        return `
My Numerology Reading for ${name}:

- Life Path Number: ${calculatedNumbers.lifePath}
- Destiny Number: ${calculatedNumbers.destiny}

${cleanReading}
        `.trim();
    };

    const handleShareAction = () => {
        addXp(XP_VALUES.shareOrDownload, 'Shared numerology reading', 'shareOrDownload');
    };
    
    const today = new Date().toISOString().split('T')[0];

    return (
        <div className="animate-fade-in p-6 sm:p-8 bg-white border border-slate-200 rounded-xl shadow-lg shadow-green-500/10">
            <header className="text-center mb-8">
                <h2 className="text-3xl font-bold text-green-700">Numerology Calculator</h2>
                <p className="text-slate-500 mt-2">Discover your core numbers and what they reveal about your life's path.</p>
            </header>

            {!reading && !isLoading && (
                 <form onSubmit={handleCalculate} className="max-w-md mx-auto space-y-4">
                    <div>
                        <label htmlFor="fullName" className="block text-sm font-medium text-slate-700 mb-1">Full Name (at birth)</label>
                        <input
                            id="fullName"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="e.g., Jane Marie Doe"
                            className="w-full px-4 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500"
                        />
                    </div>
                     <div>
                        <label htmlFor="birthDate" className="block text-sm font-medium text-slate-700 mb-1">Birth Date</label>
                        <input
                            id="birthDate"
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            max={today}
                            className="w-full px-4 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500"
                            style={{colorScheme: 'dark'}}
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 disabled:bg-green-300 transition-colors"
                    >
                        Reveal My Numbers
                    </button>
                 </form>
            )}

            <div className="min-h-[10rem] mt-8 max-w-xl mx-auto">
                {isLoading && (
                    <div className="text-center">
                        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-green-500"></div>
                        <p className="mt-2 text-green-600">Calculating your cosmic code...</p>
                    </div>
                )}
                {error && <p className="text-center text-red-500 p-3 bg-red-50 rounded-lg">{error}</p>}
                {reading && (
                    <div className="animate-fade-in">
                        <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg prose prose-strong:text-green-600 max-w-none">
                            <SimpleMarkdown text={reading} />
                        </div>
                        <ShareAndDownload
                            contentToShare={getContentForShare}
                            downloadFileName={`Numerology_Reading_${name.replace(/\s/g, '_')}.txt`}
                            shareTitle={`My Numerology Reading`}
                            onAction={handleShareAction}
                        />
                        <button
                          onClick={() => { setReading(''); setCalculatedNumbers(null); setError(''); }}
                          className="w-full mt-2 px-6 py-2 bg-slate-200 text-slate-700 font-semibold rounded-lg hover:bg-slate-300 transition-colors"
                        >
                          Calculate Again
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};
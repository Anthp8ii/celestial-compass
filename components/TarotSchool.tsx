import React, { useState, useCallback, useEffect, useMemo } from 'react';
import { TAROT_DECKS } from '../constants';
import type { TarotCard, TarotDeck } from '../types';
import { getTarotCardExplanation } from '../services/geminiService';
import { useUser } from '../contexts/UserContext';
import { XP_VALUES } from '../services/gamificationService';

const SimpleMarkdown: React.FC<{ text: string }> = React.memo(({ text }) => {
    const safeText = text || '';
    const html = safeText
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\n/g, '<br />');
    return <div dangerouslySetInnerHTML={{ __html: html }} />;
});

const PlayingCardDisplay: React.FC<{ card: TarotCard, isThumbnail?: boolean }> = React.memo(({ card, isThumbnail = false }) => {
    const [rank, ...suitParts] = card.name.split(' of ');
    const suitName = suitParts.join(' of ');
    
    const suitSymbols: { [key: string]: string } = { Spades: '♠', Hearts: '♥', Diamonds: '♦', Clubs: '♣' };
    const suitColors: { [key: string]: string } = { Spades: 'text-slate-800', Hearts: 'text-red-600', Diamonds: 'text-red-600', Clubs: 'text-slate-800' };

    const rankDisplay = { 'Ace': 'A', 'King': 'K', 'Queen': 'Q', 'Jack': 'J' }[rank] || rank;

    if (isThumbnail) {
        return (
             <div className={`w-full aspect-[2.5/3.5] bg-white border border-slate-300 rounded-md p-1 flex flex-col items-center justify-center shadow-sm ${suitColors[suitName]}`}>
                <div className="font-bold text-lg leading-none">{rankDisplay}</div>
                <div className="text-md leading-none">{suitSymbols[suitName]}</div>
            </div>
        )
    }

    return (
        <div className={`w-full aspect-[2.5/3.5] bg-white border-2 border-slate-300 rounded-xl shadow-lg p-2 flex flex-col justify-between ${suitColors[suitName]}`}>
            <div className="text-left">
                <div className="font-bold text-2xl leading-none">{rankDisplay}</div>
                <div className="text-xl leading-none">{suitSymbols[suitName]}</div>
            </div>
            <div className="text-center text-5xl">{suitSymbols[suitName]}</div>
            <div className="text-right transform rotate-180">
                <div className="font-bold text-2xl leading-none">{rankDisplay}</div>
                <div className="text-xl leading-none">{suitSymbols[suitName]}</div>
            </div>
        </div>
    );
});


export const TarotSchool: React.FC = () => {
    const { user, addXp, updateUser } = useUser();
    const [selectedDeck, setSelectedDeck] = useState<TarotDeck>(TAROT_DECKS[0]);
    const [selectedCard, setSelectedCard] = useState<TarotCard | null>(TAROT_DECKS[0].cards[0]);
    const [explanations, setExplanations] = useState<Record<string, string>>({});
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string>('');

    const learnedCards = useMemo(() => user.viewedInterpretations || [], [user.viewedInterpretations]);
    const currentExplanation = useMemo(() => selectedCard ? explanations[selectedCard.name] : null, [selectedCard, explanations]);

    const handleSelectCard = useCallback(async (card: TarotCard) => {
        setSelectedCard(card);
        if (explanations[card.name]) {
            return; // Already loaded
        }

        setIsLoading(true);
        setError('');

        try {
            const explanation = await getTarotCardExplanation(card.name, card.description, selectedDeck.type);
            setExplanations(prev => ({ ...prev, [card.name]: explanation }));

            const learnedKey = `${selectedDeck.name}-${card.name}`;
            if (!learnedCards.includes(learnedKey)) {
                addXp(XP_VALUES.learnTarotCard, `Learned ${card.name} (${selectedDeck.name})`, 'learnTarotCard');
                updateUser({
                    viewedInterpretations: [...learnedCards, learnedKey]
                });
            }

        } catch (err) {
            console.error(err);
            setError('A cosmic interference prevented this lesson. Please try again.');
        } finally {
            setIsLoading(false);
        }
    }, [explanations, learnedCards, addXp, selectedDeck, updateUser]);

     const handleSelectDeck = (deck: TarotDeck) => {
        if (deck.name === selectedDeck.name) return;
        setSelectedDeck(deck);
        setSelectedCard(deck.cards[0]);
    };
    
    useEffect(() => {
        if(selectedCard && !explanations[selectedCard.name]) {
            handleSelectCard(selectedCard);
        }
    }, [selectedCard, explanations, handleSelectCard]);

    return (
        <div className="animate-fade-in p-6 sm:p-8 bg-white border border-slate-200 rounded-xl shadow-lg shadow-emerald-500/10">
            <header className="text-center mb-6">
                <h2 className="text-3xl font-bold text-emerald-700">Academy of Divination</h2>
                <p className="text-slate-500 mt-2">Select a deck, then a card to learn its secrets from the Cosmic Guide.</p>
            </header>
            
            <nav className="flex justify-center border-b border-slate-200 mb-6">
                {TAROT_DECKS.map((deck) => (
                    <button
                        key={deck.name}
                        onClick={() => handleSelectDeck(deck)}
                        className={`px-3 sm:px-4 py-3 -mb-px font-semibold text-sm transition-colors border-b-2 ${
                            selectedDeck.name === deck.name
                            ? 'border-emerald-500 text-emerald-600'
                            : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700'
                        }`}
                    >
                        {deck.name}
                    </button>
                ))}
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <aside className="lg:col-span-1 h-full lg:max-h-[60vh] overflow-y-auto custom-scrollbar pr-2 -mr-2">
                     <div className={`grid gap-2 ${selectedDeck.type === 'playing-cards' ? 'grid-cols-4' : 'grid-cols-3'}`}>
                        {selectedDeck.cards.map(card => (
                            <button
                                key={card.name}
                                onClick={() => handleSelectCard(card)}
                                className={`p-1 rounded-lg border-2 transition-all duration-200 ${selectedCard?.name === card.name ? 'border-emerald-500 bg-emerald-50' : 'border-transparent hover:border-emerald-300 hover:bg-slate-50'}`}
                                aria-label={`Learn about ${card.name}`}
                            >
                                {selectedDeck.type === 'playing-cards' ? (
                                    <PlayingCardDisplay card={card} isThumbnail={true} />
                                ) : (
                                    <img src={card.imageUrl} alt={card.name} className="w-full rounded-md" />
                                )}
                            </button>
                        ))}
                    </div>
                </aside>

                <main className="lg:col-span-2">
                    {selectedCard && (
                        <div className="flex flex-col sm:flex-row gap-6">
                            <div className="flex-shrink-0 sm:w-1/3">
                                 <div className="sticky top-24">
                                     {selectedDeck.type === 'playing-cards' ? (
                                        <PlayingCardDisplay card={selectedCard} />
                                     ) : (
                                        <img src={selectedCard.imageUrl} alt={selectedCard.name} className="w-full rounded-lg shadow-lg border-2 border-slate-200" />
                                     )}
                                    <h3 className="text-xl font-bold text-slate-800 mt-4 text-center">{selectedCard.name}</h3>
                                </div>
                            </div>
                            <div className="flex-1">
                                {isLoading && (
                                    <div className="flex items-center justify-center h-48">
                                        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-emerald-500"></div>
                                    </div>
                                )}
                                {error && <p className="text-red-500 text-center">{error}</p>}
                                {currentExplanation && (
                                    <div className="animate-fade-in prose prose-strong:text-emerald-600 max-w-none">
                                        <SimpleMarkdown text={currentExplanation} />
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};
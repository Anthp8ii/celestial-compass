import type { Quest } from '../types';
import { XP_VALUES } from './gamificationService';

const ALL_POSSIBLE_QUESTS: Omit<Quest, 'completed'>[] = [
    { id: 'q1', description: 'Draw your daily tarot card', xp: 30, action: 'dailyTarotDraw' },
    { id: 'q2', description: 'Ask the Cosmic Guide a question', xp: 20, action: 'sendMessage' },
    { id: 'q3', description: 'Generate a Natal Chart reading', xp: 40, action: 'generateNatalChart' },
    { id: 'q4', description: 'Read your Daily Horoscope', xp: 25, action: 'viewDailyHoroscope' },
    { id: 'q5', description: 'Interpret a dream in your journal', xp: 30, action: 'interpretDream' },
    { id: 'q6', description: 'Create an image with the Cosmic Canvas', xp: 35, action: 'generateAIArt' },
    { id: 'q7', description: 'Learn about a topic in the Encyclopedia', xp: 20, action: 'viewEncyclopedia' },
    { id: 'q8', description: 'Check your compatibility with another sign', xp: 25, action: 'compatibilityCheck' },
    { id: 'q9', description: 'Discover a wonder on a Cosmic Voyage', xp: 25, action: 'cosmicDiscovery' },
    { id: 'q10', description: 'Cast the daily rune', xp: 30, action: 'castRune' },
    { id: 'q11', description: 'Get a numerology report', xp: 40, action: 'generateNumerologyReport' },
    { id: 'q12', description: 'Scan your aura', xp: 40, action: 'auraReading' },
    { id: 'q13', description: 'Analyze a relationship with a Synastry Chart', xp: 35, action: 'synastryChart' },
];

const getTodayDateString = () => new Date().toISOString().split('T')[0];

const shuffleArray = <T,>(array: T[]): T[] => {
    // Fisher-Yates shuffle
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
};

export const getQuestsForToday = (lastQuestDate: string | null, previousQuests: Quest[] | undefined): { quests: Quest[], date: string } => {
    const today = getTodayDateString();
    if (lastQuestDate === today && previousQuests && previousQuests.length > 0) {
        return { quests: previousQuests, date: today };
    }
    
    // It's a new day, generate new quests
    const shuffledQuests = shuffleArray([...ALL_POSSIBLE_QUESTS]);
    const newQuests = shuffledQuests.slice(0, 3).map(quest => ({
        ...quest,
        completed: false,
    }));
    
    return { quests: newQuests, date: today };
};
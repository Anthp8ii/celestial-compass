import type { CelestialRankName } from '../types';

export interface CelestialRank {
  name: CelestialRankName;
  xpThreshold: number;
  color: string;
}

export const CELESTIAL_RANKS: CelestialRank[] = [
  { name: 'Stardust', xpThreshold: 0, color: 'text-slate-400' },
  { name: 'Nebula', xpThreshold: 100, color: 'text-violet-400' },
  { name: 'Protostar', xpThreshold: 250, color: 'text-sky-400' },
  { name: 'Sun Gazer', xpThreshold: 500, color: 'text-amber-400' },
  { name: 'Galaxy Voyager', xpThreshold: 1000, color: 'text-rose-400' },
  { name: 'Supernova', xpThreshold: 2000, color: 'text-fuchsia-400' },
];

export const getRankForXp = (xp: number): CelestialRank => {
  let currentRank = CELESTIAL_RANKS[0];
  for (const rank of CELESTIAL_RANKS) {
    if (xp >= rank.xpThreshold) {
      currentRank = rank;
    } else {
      break;
    }
  }
  return currentRank;
};

export const getNextRank = (currentRankName: CelestialRankName): CelestialRank | null => {
  const currentIndex = CELESTIAL_RANKS.findIndex(r => r.name === currentRankName);
  if (currentIndex !== -1 && currentIndex < CELESTIAL_RANKS.length - 1) {
    return CELESTIAL_RANKS[currentIndex + 1];
  }
  return null;
};

// --- SENTINEL COMPANION BOND SYSTEM ---

export interface SentinelBondRank {
  level: number;
  title: string;
  bondThreshold: number;
  passiveBonusDescription: string;
}

export const SENTINEL_BOND_RANKS: SentinelBondRank[] = [
  { level: 1, title: 'Initiate Resonance', bondThreshold: 0, passiveBonusDescription: 'Basic starlight connection established.' },
  { level: 2, title: 'Attuned Companion', bondThreshold: 100, passiveBonusDescription: '+10% XP bonus on attuned celestial actions.' },
  { level: 3, title: 'Astral Ally', bondThreshold: 250, passiveBonusDescription: '+15% XP bonus and daily Sentinel Blessing unlocked.' },
  { level: 4, title: 'Constellation Warden', bondThreshold: 500, passiveBonusDescription: '+20% XP bonus and bonus D20 dice advantage on the Adventure Board.' },
  { level: 5, title: 'Celestial Sovereign', bondThreshold: 1000, passiveBonusDescription: '+30% XP bonus across all divination & episodic quests.' },
];

export const getBondRankForXp = (bondXp: number): SentinelBondRank => {
  let current = SENTINEL_BOND_RANKS[0];
  for (const rank of SENTINEL_BOND_RANKS) {
    if (bondXp >= rank.bondThreshold) {
      current = rank;
    } else {
      break;
    }
  }
  return current;
};

export const getNextBondRank = (currentLevel: number): SentinelBondRank | null => {
  return SENTINEL_BOND_RANKS.find(r => r.level === currentLevel + 1) || null;
};

export const XP_VALUES = {
  initialSignSelect: 50,
  dailyTarotDraw: 25,
  compatibilityCheck: 15,
  sendMessage: 5,
  viewEncyclopedia: 10,
  addNote: 5,
  shareOrDownload: 10,
  learnTarotCard: 15,
  interpretDream: 20,
  cosmicDiscovery: 15,
  learnInterpretation: 15,
  downloadData: 10,
  generateNatalChart: 30,
  generateAIArt: 25,
  viewDailyHoroscope: 20,
  generateOracleVideo: 40,
  performPalmReading: 35,
  performTarotReading: 35,
  castRune: 25,
  generateNumerologyReport: 30,
  auraReading: 35,
  synastryChart: 30,
  sentinelBlessing: 30,
  sentinelChat: 10,
  completeDailyQuest: 50,
};

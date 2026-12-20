
export interface Star {
  x: number;
  y: number;
}

export type ConstellationLine = [number, number];

export interface ZodiacInterpretation {
  tradition: string;
  symbol: string;
  history: string;
  traits: {
    strengths: string[];
    weaknesses: string[];
  };
  rulingPlanet: string;
  element: string;
  symbolism?: string;
  compatibility?: {
      love: string;
      friendship: string;
  };
  career?: string[];
  health?: string;
  famousPeople?: string[];
}

export interface ZodiacSign {
  name: string;
  dateRange: string;
  stars: Star[];
  lines: ConstellationLine[];
  interpretations: ZodiacInterpretation[];
  imageUrl: string;
  planetModelUrl: string;
  glyphModelUrl: string;
  symbolModelUrl: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}

export type FeatureView = 'today' | 'detail' | 'chat' | 'compatibility' | 'tarot' | 'encyclopedia' | 'profile' | 'cosmicFriends' | 'cosmicQuests' | 'gameBoard' | 'notes' | 'voyage' | 'tarotSchool' | 'dreamJournal' | 'settings' | 'natalChart' | 'dailyHoroscope' | 'cosmicCanvas' | 'videoOracle' | 'oracleSphere' | 'runeCasting' | 'numerology' | 'auraReading' | 'synastryChart' | 'dailyQuests' | 'aboutDeveloper';

export interface SentinelCharacter {
  id: string;
  name: string;
  title: string;
  element: 'Earth' | 'Void' | 'Water' | 'Fire' | 'Air' | 'Solar';
  archetype: string;
  image: string;
  fallbackGradient: string;
  quote: string;
  description: string;
  themeColor: string;
  accentColor: string;
}

export interface SentinelQuest {
  id: string;
  episodeNumber: number;
  title: string;
  characterId: string;
  youtubeVideoId: string;
  youtubeUrl: string;
  summary: string;
  loreIntro: string;
  dialogue: Array<{
    speaker: string;
    text: string;
    speakerName?: string;
  }>;
  puzzleType: 'timestamp-code' | 'hidden-symbol' | 'cipher-phrase';
  question: string;
  hint: string;
  answerChoices?: Array<{
    id: string;
    label: string;
    symbol: string;
  }>;
  correctAnswer: string;
  acceptedCodes?: string[];
  reward: {
    xp: number;
    artifactName: string;
    artifactIcon: string;
    artifactDescription: string;
  };
}

export interface CosmicUserProfile {
  id: string; // Firebase Auth UID
  displayName: string;
  email: string;
  photoURL?: string;
  zodiacSign: string;
  sunSign?: string;
  moonSign?: string;
  risingSign?: string;
  bio?: string;
  cosmicTitle?: string;
  favoriteElement?: 'Fire' | 'Earth' | 'Air' | 'Water';
  favoriteCrystal?: string;
  xp: number;
  boardTile?: number;
  guardianSentinel?: string;
  completedQuestCount?: number;
  lastQuestSolved?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Friendship {
  friendId: string;
  displayName: string;
  photoURL?: string;
  zodiacSign: string;
  status: 'pending' | 'accepted' | 'incoming';
  createdAt?: string;
}

export type AnimationType = 'spin' | 'pulse' | 'float' | 'none';

export type SexualPreference = 
  | 'Heterosexual' 
  | 'Gay' 
  | 'Lesbian' 
  | 'Bisexual' 
  | 'Pansexual' 
  | 'Asexual' 
  | 'Queer' 
  | 'Questioning' 
  | 'Prefer not to say';

export interface TarotCard {
  name: string;
  imageUrl: string;
  description: string;
}

export interface TarotDeck {
  name: string;
  type: 'rider-waite' | 'marseille' | 'playing-cards';
  description: string;
  cards: TarotCard[];
}

export interface EncyclopediaTopic {
  title: string;
  content: string;
}

export type CelestialRankName = 
  | 'Stardust'
  | 'Nebula'
  | 'Protostar'
  | 'Sun Gazer'
  | 'Galaxy Voyager'
  | 'Supernova';

export interface NatalPlacement {
    planet: string;
    sign: string;
    interpretation: string;
}

export interface NatalChartData {
    placements: { planet: string, sign: string }[];
}

export interface Rune {
  name: string;
  symbol: string;
  keyword: string;
}

export interface Quest {
  id: string;
  description: string;
  xp: number;
  action: keyof typeof import('./services/gamificationService').XP_VALUES;
  completed: boolean;
}

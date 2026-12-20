import React, { useState, useEffect, useMemo } from 'react';
import type { SentinelQuest, ZodiacSign } from '../types';
import { SENTINEL_CHARACTERS, INITIAL_QUESTS, type ExtendedSentinelCharacter } from '../services/sentinelData';
import { CharacterPortrait } from './CharacterPortrait';
import { useUser } from '../contexts/UserContext';
import { cosmicAudio } from '../services/audioService';
import { SparklesIcon } from './icons/SparklesIcon';
import { CheckCircleIcon } from './icons/CheckCircleIcon';
import { CelestialCompassIcon } from './icons/CelestialCompassIcon';
import { getRankForXp, getNextRank } from '../services/gamificationService';
import { saveCharacterImage } from '../services/characterImageService';
import { CosmicGameBoard } from './CosmicGameBoard';

interface CosmicQuestsProps {
  onExit: () => void;
  userSign?: ZodiacSign | null;
}

interface CompletedQuestRecord {
  questId: string;
  completedAt: string;
  unlockedArtifact: string;
}

export const CosmicQuests: React.FC<CosmicQuestsProps> = ({ onExit, userSign }) => {
  const { user, firebaseUser, addXp } = useUser();

  // Navigation & View States
  const [activeTab, setActiveTab] = useState<'board' | 'gameMap' | 'sentinels' | 'vault' | 'guide'>('board');
  const [activeQuest, setActiveQuest] = useState<SentinelQuest | null>(null);
  const [selectedSentinel, setSelectedSentinel] = useState<ExtendedSentinelCharacter>(SENTINEL_CHARACTERS[0]);
  const [conversingSentinel, setConversingSentinel] = useState<ExtendedSentinelCharacter | null>(null);
  const [sentinelDialogueStep, setSentinelDialogueStep] = useState(0);

  // Gameplay States for Active Quest
  const [dialogueIndex, setDialogueIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string>('');
  const [typedCode, setTypedCode] = useState<string>('');
  const [questError, setQuestError] = useState<string>('');
  const [showHint, setShowHint] = useState<boolean>(false);
  const [isVictory, setIsVictory] = useState<boolean>(false);
  const [customYoutubeUrl, setCustomYoutubeUrl] = useState<string>('');
  const [isAudioPlaying, setIsAudioPlaying] = useState<boolean>(cosmicAudio.getIsPlaying());

  // Persisted Completed Quests
  const [completedQuests, setCompletedQuests] = useState<Record<string, CompletedQuestRecord>>(() => {
    try {
      const stored = localStorage.getItem('celestial-sentinel-quests');
      return stored ? JSON.parse(stored) : {};
    } catch {
      return {};
    }
  });

  // Calculate Rank Progress (Same as Celestial Compass)
  const rank = getRankForXp(user.xp);
  const nextRank = getNextRank(rank.name);
  const progress = nextRank 
    ? ((user.xp - rank.xpThreshold) / (nextRank.xpThreshold - rank.xpThreshold)) * 100
    : 100;

  // Handle ESC key to exit full screen
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (activeQuest) {
          setActiveQuest(null);
        } else if (conversingSentinel) {
          setConversingSentinel(null);
        } else {
          onExit();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeQuest, conversingSentinel, onExit]);

  // Audio Toggle
  const handleToggleAudio = () => {
    const playing = cosmicAudio.toggleAmbientSound();
    setIsAudioPlaying(playing);
    if (playing) cosmicAudio.playChime(528);
  };

  // Mark Quest Completed
  const markQuestCompleted = (quest: SentinelQuest) => {
    const updated = {
      ...completedQuests,
      [quest.id]: {
        questId: quest.id,
        completedAt: new Date().toLocaleDateString(),
        unlockedArtifact: quest.reward.artifactName,
      },
    };
    setCompletedQuests(updated);
    try {
      localStorage.setItem('celestial-sentinel-quests', JSON.stringify(updated));
    } catch (err) {
      console.warn('Could not persist quest progress:', err);
    }

    addXp(quest.reward.xp, `Completed Cosmic Quest: ${quest.title}`);
    cosmicAudio.playChime(639);
  };

  const handleStartQuest = (quest: SentinelQuest) => {
    setActiveQuest(quest);
    setDialogueIndex(0);
    setSelectedAnswer('');
    setTypedCode('');
    setQuestError('');
    setShowHint(false);
    setIsVictory(false);
    cosmicAudio.playChime(528);
  };

  const handleNextDialogue = () => {
    if (!activeQuest) return;
    if (dialogueIndex < activeQuest.dialogue.length - 1) {
      setDialogueIndex(prev => prev + 1);
      cosmicAudio.playChime(432);
    }
  };

  const handleVerifyAnswer = () => {
    if (!activeQuest) return;
    setQuestError('');

    const isChoiceCorrect = selectedAnswer === activeQuest.correctAnswer;
    const isCodeCorrect = activeQuest.acceptedCodes?.some(
      code => code.toLowerCase() === typedCode.trim().toLowerCase()
    );

    if (isChoiceCorrect || isCodeCorrect) {
      setIsVictory(true);
      markQuestCompleted(activeQuest);
    } else {
      setQuestError('The celestial frequencies did not align. Check the video transmission again!');
      cosmicAudio.playChime(300);
    }
  };

  const activeQuestCharacter = useMemo(() => {
    if (!activeQuest) return null;
    return SENTINEL_CHARACTERS.find(c => c.id === activeQuest.characterId) || null;
  }, [activeQuest]);

  const earnedArtifacts = useMemo(() => {
    return (Object.values(completedQuests) as Array<{ questId: string }>).map(record => {
      const q = INITIAL_QUESTS.find(item => item.id === record.questId);
      return q ? q.reward : null;
    }).filter(Boolean);
  }, [completedQuests]);

  // Dynamic Sentinel Greeting based on user's active zodiac sign
  const getSentinelGreeting = (character: ExtendedSentinelCharacter) => {
    const isResonant = userSign && character.zodiacAffinities.includes(userSign.name);
    if (isResonant) {
      return `Welcome, kindred ${userSign.name}! Your ${character.element} resonance harmonizes with my celestial domain. Are you ready for our next YouTube transmission?`;
    }
    return `Greetings, traveler of the stars! I am ${character.name}, ${character.title}. What knowledge or quest do you seek across the cosmos?`;
  };

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-b from-slate-100 via-slate-50 to-slate-100 text-slate-800 flex flex-col overflow-hidden font-sans select-none animate-fade-in">
      {/* 1. TOP HEADER (Identical aesthetic and controls to Celestial Compass) */}
      <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-indigo-950/20 px-4 sm:px-8 py-3 flex items-center justify-between gap-4">
        {/* Brand Logo & Name */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <CelestialCompassIcon className="w-8 h-8 text-indigo-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg sm:text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-200 via-purple-200 to-pink-200">
                Cosmic Quests
              </h1>
              <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                6 Sentinels
              </span>
            </div>
            <p className="text-[11px] text-slate-400">
              Interactive YouTube Transmedia Companion
            </p>
          </div>
        </div>

        {/* Center Companion Pill */}
        <div className="hidden lg:flex items-center gap-2 bg-slate-800/80 px-3 py-1.5 rounded-full border border-indigo-500/30 text-xs text-slate-300">
          <span className="text-amber-400 font-bold">Guardian Sentinel:</span>
          <span className="font-semibold text-white">{selectedSentinel.name}</span>
          <span className="text-[11px] text-indigo-300">({selectedSentinel.element})</span>
        </div>

        {/* Right Header Controls: Audio, Profile, XP, and Exit Button */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Ambient 528Hz Solfeggio Audio Toggle */}
          <button
            onClick={handleToggleAudio}
            className={`p-2 rounded-full border transition-all text-xs flex items-center gap-1.5 ${
              isAudioPlaying 
                ? 'bg-indigo-500/20 border-indigo-400 text-indigo-300 shadow-[0_0_12px_rgba(99,102,241,0.5)]' 
                : 'bg-slate-800/60 border-white/10 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
            title="Toggle Ambient Audio (528Hz Solfeggio)"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
            </svg>
            <span className="hidden md:inline font-mono text-[11px]">{isAudioPlaying ? '528Hz ON' : 'Audio'}</span>
          </button>

          {/* Google Profile Badge */}
          {firebaseUser && (
            <div className="hidden sm:flex items-center gap-2 p-1 pl-1.5 pr-2.5 rounded-full bg-slate-800/80 border border-indigo-500/30 text-xs text-white">
              {firebaseUser.photoURL ? (
                <img src={firebaseUser.photoURL} alt="Avatar" className="w-6 h-6 rounded-full object-cover border border-indigo-400" />
              ) : (
                <div className="w-6 h-6 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center text-[10px]">
                  {firebaseUser.displayName?.charAt(0) || 'U'}
                </div>
              )}
              <span className="font-medium max-w-[80px] truncate">{firebaseUser.displayName || 'Seeker'}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            </div>
          )}

          {/* XP & Progress Bar */}
          <div className="hidden sm:flex items-center gap-2.5 bg-slate-800/60 rounded-full px-3 py-1.5 border border-white/10 backdrop-blur-sm">
            <div className="text-right">
              <span className={`font-bold text-xs ${rank.color} uppercase tracking-wider`}>{rank.name}</span>
              <div className="w-16 sm:w-20 h-1.5 bg-slate-700 rounded-full overflow-hidden mt-0.5">
                <div className="h-full bg-gradient-to-r from-indigo-400 to-pink-400 rounded-full" style={{ width: `${progress}%` }} />
              </div>
            </div>
            <span className="text-xs font-mono font-semibold text-slate-300">{user.xp} XP</span>
          </div>

          {/* Exit to Celestial Compass Button */}
          <button
            onClick={activeQuest ? () => setActiveQuest(null) : onExit}
            className="flex items-center gap-1.5 px-3.5 py-1.5 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-xl text-xs sm:text-sm font-semibold transition-all shadow-sm group"
            title="Return to Celestial Compass (Esc)"
          >
            <span>&larr;</span>
            <span>{activeQuest ? 'Back to Quests' : 'Exit to Compass'}</span>
            <kbd className="hidden sm:inline-block ml-1 px-1.5 py-0.5 bg-black/40 text-[10px] rounded border border-white/20 text-slate-300 font-mono">
              ESC
            </kbd>
          </button>
        </div>
      </header>

      {/* 2. MAIN APPLICATION WORKSPACE */}
      {!activeQuest ? (
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Sub-Navigation Tabs matching Celestial Compass */}
          <div className="bg-white/80 backdrop-blur-md border-b border-slate-200 px-4 sm:px-8 flex items-center justify-between">
            <div className="flex gap-2 sm:gap-6">
              <button
                onClick={() => setActiveTab('board')}
                className={`py-3.5 px-3 text-xs sm:text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${
                  activeTab === 'board'
                    ? 'border-indigo-600 text-indigo-700'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                <span>📜 Quest Board</span>
                <span className="px-2 py-0.5 rounded-full text-[11px] bg-indigo-100 text-indigo-700 font-mono">
                  {INITIAL_QUESTS.length}
                </span>
              </button>

              <button
                onClick={() => setActiveTab('gameMap')}
                className={`py-3.5 px-3 text-xs sm:text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${
                  activeTab === 'gameMap'
                    ? 'border-indigo-600 text-indigo-700'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                <span>🎲 Adventure Map</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] bg-emerald-100 text-emerald-700 font-bold uppercase tracking-wider">
                  Live
                </span>
              </button>

              <button
                onClick={() => setActiveTab('sentinels')}
                className={`py-3.5 px-3 text-xs sm:text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${
                  activeTab === 'sentinels'
                    ? 'border-indigo-600 text-indigo-700'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                <span>👑 The 6 Sentinels</span>
                <span className="px-2 py-0.5 rounded-full text-[11px] bg-purple-100 text-purple-700 font-mono">
                  6
                </span>
              </button>

              <button
                onClick={() => setActiveTab('vault')}
                className={`py-3.5 px-3 text-xs sm:text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${
                  activeTab === 'vault'
                    ? 'border-indigo-600 text-indigo-700'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                <span>🏺 Relic Vault</span>
                <span className="px-2 py-0.5 rounded-full text-[11px] bg-amber-100 text-amber-700 font-mono">
                  {earnedArtifacts.length}
                </span>
              </button>

              <button
                onClick={() => setActiveTab('guide')}
                className={`py-3.5 px-3 text-xs sm:text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${
                  activeTab === 'guide'
                    ? 'border-indigo-600 text-indigo-700'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                <span>🎥 YouTube Guide</span>
              </button>
            </div>

            {/* Quick YouTube Channel Link */}
            <a
              href="https://www.youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-50 hover:bg-red-100 text-red-700 text-xs font-semibold border border-red-200 transition-colors"
            >
              <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
              <span>YouTube Channel &rarr;</span>
            </a>
          </div>

          {/* Tab Content Canvas */}
          <div className="flex-1 overflow-y-auto custom-scrollbar p-4 sm:p-8">
            <div className="max-w-6xl mx-auto space-y-8">
              {/* TAB 1: QUEST BOARD */}
              {activeTab === 'board' && (
                <div className="space-y-6">
                  {/* Guardian Sentinel Hero Greeting Card */}
                  <div className="bg-gradient-to-r from-indigo-900 via-purple-900 to-slate-900 text-white p-6 rounded-2xl shadow-xl border border-indigo-500/30 flex flex-col md:flex-row items-center gap-6">
                    <CharacterPortrait character={selectedSentinel} size="lg" className="flex-shrink-0 shadow-2xl" />
                    <div className="flex-1 text-center md:text-left space-y-2">
                      <div className="flex items-center justify-center md:justify-start gap-2">
                        <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-indigo-500/30 text-indigo-200 border border-indigo-400/40">
                          Active Companion
                        </span>
                        <span className="text-xs text-amber-300 font-semibold">
                          ✦ {selectedSentinel.element} Domain
                        </span>
                      </div>
                      <h2 className="text-2xl font-black text-white">
                        {selectedSentinel.name} — {selectedSentinel.title}
                      </h2>
                      <p className="text-sm text-slate-300 leading-relaxed italic">
                        "{getSentinelGreeting(selectedSentinel)}"
                      </p>
                      <div className="pt-2 flex flex-wrap gap-2 justify-center md:justify-start">
                        <button
                          onClick={() => {
                            setConversingSentinel(selectedSentinel);
                            setSentinelDialogueStep(0);
                            cosmicAudio.playChime(528);
                          }}
                          className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-semibold border border-white/20 transition-all flex items-center gap-1.5"
                        >
                          <span>💬 Commune with {selectedSentinel.name}</span>
                        </button>
                        <button
                          onClick={() => setActiveTab('sentinels')}
                          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold shadow-md transition-all"
                        >
                          Change Guardian Sentinel
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Section Title */}
                  <div>
                    <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-700 via-purple-700 to-pink-700">
                      Episodic YouTube Quests
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 mt-1">
                      Watch the latest episodes on YouTube, spot the hidden runes and timestamps, and enter your discovery to advance the cosmic timeline.
                    </p>
                  </div>

                  {/* Quests Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {INITIAL_QUESTS.map((quest) => {
                      const char = SENTINEL_CHARACTERS.find(c => c.id === quest.characterId);
                      const isCompleted = !!completedQuests[quest.id];

                      return (
                        <div
                          key={quest.id}
                          className={`bg-white/95 backdrop-blur-md rounded-2xl border p-6 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between ${
                            isCompleted ? 'border-emerald-300' : 'border-slate-200/80'
                          }`}
                        >
                          <div className="space-y-4">
                            {/* Top Badges */}
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                                Episode {quest.episodeNumber}
                              </span>
                              {isCompleted ? (
                                <span className="flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                                  <CheckCircleIcon className="w-4 h-4" /> Solved
                                </span>
                              ) : (
                                <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
                                  Active Quest
                                </span>
                              )}
                            </div>

                            {/* Quest Title & Lore */}
                            <div>
                              <h4 className="text-lg font-bold text-slate-800">
                                {quest.title}
                              </h4>
                              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed line-clamp-3">
                                {quest.summary}
                              </p>
                            </div>

                            {/* Quest Giver Info */}
                            {char && (
                              <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200">
                                <CharacterPortrait character={char} size="sm" />
                                <div>
                                  <p className="text-xs font-bold text-slate-800">{char.name}</p>
                                  <p className="text-[11px] text-indigo-600 font-medium">{char.title}</p>
                                </div>
                              </div>
                            )}

                            {/* Reward info */}
                            <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-100">
                              <span className="text-slate-500 font-medium">Bounty:</span>
                              <div className="flex items-center gap-2 font-mono font-bold text-indigo-700">
                                <span>+{quest.reward.xp} XP</span>
                                <span>·</span>
                                <span>{quest.reward.artifactIcon} {quest.reward.artifactName}</span>
                              </div>
                            </div>
                          </div>

                          {/* Action Button */}
                          <div className="mt-6 pt-4 border-t border-slate-100">
                            <button
                              onClick={() => handleStartQuest(quest)}
                              className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold rounded-xl text-xs sm:text-sm uppercase tracking-wider shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
                            >
                              <span>{isCompleted ? 'Replay Transmission' : 'Enter Quest Transmission'}</span>
                              <span>&rarr;</span>
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* TAB: ADVENTURE MAP (D&D Tabletop) */}
              {activeTab === 'gameMap' && (
                <div className="space-y-6">
                  <CosmicGameBoard
                    onNavigateToQuests={() => setActiveTab('board')}
                    userSign={userSign}
                  />
                </div>
              )}

              {/* TAB 2: THE 6 SENTINELS */}
              {activeTab === 'sentinels' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-700 via-purple-700 to-pink-700">
                      The 6 Celestial Sentinels
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 mt-1">
                      Choose your Guardian Companion and discover each Sentinel's astrological affinity, elemental power, and assigned quest domain.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {SENTINEL_CHARACTERS.map((char) => {
                      const isSelected = selectedSentinel.id === char.id;
                      const hasZodiacAffinity = userSign && char.zodiacAffinities.includes(userSign.name);

                      return (
                        <div
                          key={char.id}
                          className={`bg-white/95 backdrop-blur-md rounded-2xl border p-5 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between ${
                            isSelected ? 'border-2 border-indigo-600 ring-2 ring-indigo-500/20 shadow-indigo-500/10' : 'border-slate-200/80'
                          }`}
                        >
                          <div className="space-y-4">
                            {/* Portrait */}
                            <div className="flex flex-col items-center">
                              <CharacterPortrait character={char} size="lg" allowUpload={true} className="shadow-lg" />
                              <label className="cursor-pointer inline-flex items-center gap-1.5 py-1 px-3 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 rounded-full text-[11px] font-semibold transition-colors mt-2">
                                <span>📷 Select {char.name}.jpg</span>
                                <input 
                                  type="file" 
                                  accept="image/*" 
                                  className="hidden" 
                                  onChange={(e) => {
                                    const file = e.target.files?.[0];
                                    if (file) {
                                      const reader = new FileReader();
                                      reader.onload = (ev) => {
                                        if (ev.target?.result) {
                                          saveCharacterImage(char.id, ev.target.result as string);
                                          cosmicAudio.playChime(528);
                                        }
                                      };
                                      reader.readAsDataURL(file);
                                    }
                                  }}
                                />
                              </label>
                            </div>

                            {/* Header Info */}
                            <div className="text-center">
                              <div className="flex items-center justify-center gap-2">
                                <h4 className="text-lg font-bold text-slate-800">{char.name}</h4>
                                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                                  {char.element}
                                </span>
                              </div>
                              <p className="text-xs text-indigo-600 font-semibold mt-0.5">{char.title}</p>
                              <p className="text-[11px] text-slate-500 italic mt-1">"{char.quote}"</p>
                            </div>

                            {/* Zodiac Affinity Badge */}
                            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5 text-xs">
                              <div className="flex justify-between items-center">
                                <span className="font-semibold text-slate-600">Zodiac Resonances:</span>
                                {hasZodiacAffinity && (
                                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                                    ★ Matches {userSign?.name}!
                                  </span>
                                )}
                              </div>
                              <div className="flex flex-wrap gap-1">
                                {char.zodiacAffinities.map(sign => (
                                  <span key={sign} className="text-[10px] px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-700 font-medium">
                                    {sign}
                                  </span>
                                ))}
                              </div>
                            </div>

                            {/* Description */}
                            <p className="text-xs text-slate-600 leading-relaxed">
                              {char.description}
                            </p>
                          </div>

                          {/* Action Buttons */}
                          <div className="mt-5 pt-4 border-t border-slate-100 flex gap-2">
                            <button
                              onClick={() => {
                                setConversingSentinel(char);
                                setSentinelDialogueStep(0);
                                cosmicAudio.playChime(528);
                              }}
                              className="flex-1 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-xs transition-colors"
                            >
                              Commune
                            </button>
                            <button
                              onClick={() => {
                                setSelectedSentinel(char);
                                cosmicAudio.playChime(639);
                              }}
                              className={`flex-1 py-2 font-semibold rounded-xl text-xs transition-all ${
                                isSelected
                                  ? 'bg-emerald-600 text-white'
                                  : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm'
                              }`}
                            >
                              {isSelected ? '✓ Active Guide' : 'Set as Guide'}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* TAB 3: RELIC VAULT */}
              {activeTab === 'vault' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-700 via-purple-700 to-pink-700">
                      Sacred Relic Vault
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 mt-1">
                      Artifacts forged by the Sentinels and awarded upon solving YouTube ARG quest transmissions.
                    </p>
                  </div>

                  {earnedArtifacts.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {earnedArtifacts.map((item, idx) => (
                        <div
                          key={idx}
                          className="bg-white/95 backdrop-blur-md rounded-2xl border border-amber-200 p-5 shadow-sm flex items-start gap-4"
                        >
                          <div className="w-14 h-14 rounded-2xl bg-amber-50 border border-amber-300 text-amber-700 flex items-center justify-center text-3xl shadow-inner flex-shrink-0">
                            {item?.artifactIcon}
                          </div>
                          <div>
                            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600">
                              Sacred Orrery Relic
                            </span>
                            <h4 className="text-base font-bold text-slate-800 mt-0.5">
                              {item?.artifactName}
                            </h4>
                            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                              {item?.artifactDescription}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-16 bg-white/90 rounded-2xl border border-slate-200 p-8 space-y-3 shadow-sm">
                      <div className="text-4xl">🏺</div>
                      <h4 className="text-lg font-bold text-slate-800">Your Relic Vault is Empty</h4>
                      <p className="text-xs text-slate-500 max-w-sm mx-auto">
                        Complete Episode 1 ("The Broken Chronometer of Durnin") to forge your first artifact!
                      </p>
                      <button
                        onClick={() => { setActiveTab('board'); handleStartQuest(INITIAL_QUESTS[0]); }}
                        className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md transition-all"
                      >
                        Begin Episode 1 Quest
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 4: YOUTUBE ARG & VIDEO GUIDE */}
              {activeTab === 'guide' && (
                <div className="space-y-6">
                  <div className="bg-white/95 backdrop-blur-md rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-red-600 text-white flex items-center justify-center text-xl font-bold shadow-lg shadow-red-500/20">
                        ▶
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-slate-800">
                          YouTube Video Format & Transmedia Plan
                        </h3>
                        <p className="text-xs text-slate-500">
                          Standardized structure for uploading quest videos that fans can interact with here.
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                        <h4 className="font-bold text-indigo-700 uppercase tracking-wide">
                          1. Video Timeline Architecture
                        </h4>
                        <ul className="space-y-1.5 text-slate-600 list-disc list-inside">
                          <li><strong>0:00 - 0:45:</strong> The Story Dilemma & character voiceover.</li>
                          <li><strong>0:45 - 2:45:</strong> Cosmic animation & forge action.</li>
                          <li><strong>2:45 - 3:30:</strong> The Hidden Rune flash at target timestamp (03:15).</li>
                          <li><strong>3:30 - 4:15:</strong> Call to action linking to this Celestial Compass app.</li>
                        </ul>
                      </div>

                      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                        <h4 className="font-bold text-indigo-700 uppercase tracking-wide">
                          2. Audio & Visual Cue Placement
                        </h4>
                        <ul className="space-y-1.5 text-slate-600 list-disc list-inside">
                          <li>Flash the rune on Durnin's wrench for 3 seconds.</li>
                          <li>Overlay a 528Hz bell chime sound effect at that exact second.</li>
                          <li>Pin the quest riddle in the YouTube comments section.</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        // 3. ACTIVE QUEST PLAYGROUND VIEW (Matching Celestial Compass Theme)
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden bg-slate-100">
          {/* Left Column: Embedded YouTube Video Transmission */}
          <div className="w-full md:w-1/2 p-4 sm:p-6 overflow-y-auto space-y-4 border-r border-slate-200 custom-scrollbar bg-white/70">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                  Episode {activeQuest.episodeNumber} Transmission
                </span>
                <span className="text-xs text-slate-500 font-mono font-semibold">
                  Timestamp Target: <strong className="text-indigo-600">03:15</strong>
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-800 mt-1">
                {activeQuest.title}
              </h3>
            </div>

            {/* Embedded YouTube Player */}
            <div className="relative aspect-video rounded-2xl overflow-hidden border border-slate-200 shadow-xl bg-black">
              <iframe
                src={`https://www.youtube.com/embed/${customYoutubeUrl || activeQuest.youtubeVideoId}?rel=0&modestbranding=1`}
                title={activeQuest.title}
                className="w-full h-full object-cover"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            {/* Custom YouTube URL Tester for Creator */}
            <div className="p-3.5 bg-white rounded-xl border border-slate-200 shadow-sm text-xs space-y-2">
              <div className="flex items-center justify-between text-slate-600 font-medium">
                <span>Test your YouTube Video:</span>
                <span className="text-[11px] text-indigo-600">Paste Video ID or URL</span>
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g. dQw4w9WgXcQ or https://youtu.be/..."
                  value={customYoutubeUrl}
                  onChange={(e) => {
                    const val = e.target.value.trim();
                    const match = val.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/);
                    setCustomYoutubeUrl(match ? match[1] : val);
                  }}
                  className="flex-1 px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 font-mono text-xs focus:ring-2 focus:ring-indigo-500 outline-none"
                />
                {customYoutubeUrl && (
                  <button
                    onClick={() => setCustomYoutubeUrl('')}
                    className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg text-xs"
                  >
                    Reset
                  </button>
                )}
              </div>
            </div>

            {/* Lore Briefing Box */}
            <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-sm space-y-1.5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-700">
                Archivist's Ephemeris
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                {activeQuest.loreIntro}
              </p>
            </div>
          </div>

          {/* Right Column: Visual Novel Dialogue & Answer Verification */}
          <div className="w-full md:w-1/2 p-4 sm:p-6 overflow-y-auto space-y-6 flex flex-col justify-between custom-scrollbar bg-white">
            <div className="space-y-5">
              {/* Visual Novel Character Speech Box */}
              <div className="flex items-start gap-4 p-5 rounded-2xl bg-slate-50 border border-slate-200 shadow-sm">
                {activeQuestCharacter && (
                  <CharacterPortrait character={activeQuestCharacter} size="md" className="flex-shrink-0 shadow-md" />
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-slate-800 text-base">
                      {activeQuest.dialogue[dialogueIndex]?.speakerName || 'Speaker'}
                    </h4>
                    <span className="text-[11px] text-slate-400 font-mono">
                      {dialogueIndex + 1} / {activeQuest.dialogue.length}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 mt-2 leading-relaxed">
                    "{activeQuest.dialogue[dialogueIndex]?.text}"
                  </p>

                  {dialogueIndex < activeQuest.dialogue.length - 1 && (
                    <button
                      onClick={handleNextDialogue}
                      className="mt-3 px-3 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors"
                    >
                      <span>Continue Dialogue</span>
                      <span>&rarr;</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Puzzle Verification Card */}
              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-slate-800 text-sm flex items-center gap-2">
                    <SparklesIcon className="w-4 h-4 text-indigo-600" />
                    <span>The Keystone Examination</span>
                  </h4>
                  <button
                    onClick={() => setShowHint(!showHint)}
                    className="text-xs text-indigo-600 hover:text-indigo-800 font-medium underline"
                  >
                    {showHint ? 'Hide Hint' : 'Need a Hint?'}
                  </button>
                </div>

                <p className="text-xs text-slate-600">
                  {activeQuest.question}
                </p>

                {showHint && (
                  <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-800 animate-fade-in">
                    💡 <strong>Durnin's Tip:</strong> {activeQuest.hint}
                  </div>
                )}

                {/* Option A: Multiple-Choice Rune Symbols */}
                {activeQuest.answerChoices && (
                  <div className="space-y-2 pt-2">
                    <p className="text-[11px] uppercase tracking-wider font-bold text-slate-400">
                      Option A: Select the matching symbol observed in video
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {activeQuest.answerChoices.map((choice) => (
                        <button
                          key={choice.id}
                          onClick={() => {
                            setSelectedAnswer(choice.id);
                            setTypedCode('');
                            cosmicAudio.playChime(432);
                          }}
                          className={`p-3 rounded-xl border text-left flex items-center gap-3 transition-all ${
                            selectedAnswer === choice.id
                              ? 'bg-indigo-50 border-indigo-600 text-indigo-900 shadow-md font-bold'
                              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          <span className="text-xl">{choice.symbol}</span>
                          <span className="text-xs">{choice.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Option B: Cipher Text / Secret Code */}
                <div className="pt-2 border-t border-slate-100 space-y-2">
                  <p className="text-[11px] uppercase tracking-wider font-bold text-slate-400">
                    Option B: Or type the spoken secret phrase or code
                  </p>
                  <input
                    type="text"
                    placeholder="e.g. IGNIS ROTA or GEAR-315..."
                    value={typedCode}
                    onChange={(e) => {
                      setTypedCode(e.target.value);
                      setSelectedAnswer('');
                    }}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 font-mono text-xs focus:ring-2 focus:ring-indigo-500 outline-none uppercase"
                  />
                </div>

                {questError && (
                  <p className="text-xs text-red-600 bg-red-50 p-2.5 rounded-xl border border-red-200 animate-shake">
                    ❌ {questError}
                  </p>
                )}
              </div>
            </div>

            {/* Submit Action Bar */}
            <div className="pt-4 border-t border-slate-200 flex gap-3">
              <button
                onClick={() => setActiveQuest(null)}
                className="px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-xs transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleVerifyAnswer}
                disabled={!selectedAnswer && !typedCode.trim()}
                className="flex-1 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold rounded-xl text-xs uppercase tracking-wider shadow-md transition-all"
              >
                Submit Discovery & Calibrate Orrery
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 4. COMMUNE WITH SENTINEL DIALOGUE MODAL */}
      {conversingSentinel && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl shadow-2xl p-6 sm:p-8 max-w-lg w-full border border-slate-200 space-y-5 animate-pop-in">
            <div className="flex items-start gap-4">
              <CharacterPortrait character={conversingSentinel} size="lg" className="flex-shrink-0 shadow-lg" />
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                  {conversingSentinel.element} Domain
                </span>
                <h3 className="text-xl font-bold text-slate-800 mt-1">
                  {conversingSentinel.name}
                </h3>
                <p className="text-xs text-indigo-600 font-medium">
                  {conversingSentinel.title}
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Specialty: {conversingSentinel.specialAbility}
                </p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-700 leading-relaxed italic">
              "{getSentinelGreeting(conversingSentinel)}"
            </div>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setConversingSentinel(null)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-xs"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setSelectedSentinel(conversingSentinel);
                  setConversingSentinel(null);
                  cosmicAudio.playChime(639);
                }}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs shadow"
              >
                Bond as Guardian
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 5. VICTORY REWARD MODAL */}
      {isVictory && activeQuest && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-indigo-200 shadow-2xl max-w-md w-full text-center space-y-4 animate-pop-in">
            <div className="w-16 h-16 mx-auto rounded-full bg-amber-50 border-2 border-amber-300 flex items-center justify-center text-3xl shadow-md animate-bounce">
              {activeQuest.reward.artifactIcon}
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-amber-600">
                Quest Complete!
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-800 mt-1">
                The Keystone Has Been Found!
              </h3>
              <p className="text-xs text-slate-600 mt-2">
                Durnin's great Orrery hums with harmonious starlight once more. You have verified the transmission from YouTube Episode 1!
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-left space-y-1 text-xs">
              <div className="flex justify-between items-center font-bold text-indigo-700">
                <span>Relic Unlocked:</span>
                <span>+{activeQuest.reward.xp} Celestial XP</span>
              </div>
              <p className="text-sm font-bold text-slate-800">
                {activeQuest.reward.artifactName}
              </p>
              <p className="text-slate-500">
                {activeQuest.reward.artifactDescription}
              </p>
            </div>

            <button
              onClick={() => {
                setIsVictory(false);
                setActiveQuest(null);
              }}
              className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-xl text-xs uppercase tracking-wider shadow-lg hover:from-indigo-700 hover:to-purple-700 transition-all"
            >
              Return to Quest Board & Claim Relic
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

import React, { useState, useEffect, useMemo } from 'react';
import type { CosmicUserProfile, ZodiacSign } from '../types';
import { subscribeToAllAdventurers, updateUserBoardTile } from '../services/firebaseService';
import { useUser } from '../contexts/UserContext';
import { cosmicAudio } from '../services/audioService';
import { SENTINEL_CHARACTERS } from '../services/sentinelData';
import { SparklesIcon } from './icons/SparklesIcon';
import { CelestialCompassIcon } from './icons/CelestialCompassIcon';

interface CosmicGameBoardProps {
  onNavigateToQuests: () => void;
  onExit?: () => void;
  userSign?: ZodiacSign | null;
}

interface BoardTileDef {
  number: number;
  name: string;
  domain: string;
  sentinelId: string;
  themeColor: string;
  accentColor: string;
  icon: string;
  description: string;
  isSpecial?: boolean;
}

// 30 Adventure Map Tiles across 6 Sentinel Domains
const BOARD_TILES: BoardTileDef[] = [
  // 1-5: Durnin's Clockwork Forge
  { number: 1, name: 'The Orrery Gates', domain: 'Durnin (Earth)', sentinelId: 'durnin', themeColor: '#d97706', accentColor: '#f59e0b', icon: '🚪', description: 'The threshold to the celestial clockwork mechanism.', isSpecial: true },
  { number: 2, name: 'Bronze Gearway', domain: 'Durnin (Earth)', sentinelId: 'durnin', themeColor: '#d97706', accentColor: '#f59e0b', icon: '⚙️', description: 'Massive rotating brass gears churning with cosmic momentum.' },
  { number: 3, name: 'Molten Solder Spire', domain: 'Durnin (Earth)', sentinelId: 'durnin', themeColor: '#d97706', accentColor: '#f59e0b', icon: '🔥', description: 'Rivers of liquid starlight used to bind celestial constellations.' },
  { number: 4, name: 'Chronometer Calibrator', domain: 'Durnin (Earth)', sentinelId: 'durnin', themeColor: '#d97706', accentColor: '#f59e0b', icon: '⏱️', description: 'Precision instruments aligning the flow of astronomical seconds.' },
  { number: 5, name: 'Keystone Spanner Altar', domain: 'Durnin (Earth)', sentinelId: 'durnin', themeColor: '#d97706', accentColor: '#f59e0b', icon: '🔧', description: 'Where Durnin forged the Keystone Cog from Episode 1.', isSpecial: true },

  // 6-10: Kaelum's Chronos Void
  { number: 6, name: 'The Void Gateway', domain: 'Kaelum (Void)', sentinelId: 'kaelum', themeColor: '#9333ea', accentColor: '#c084fc', icon: '🌌', description: 'The boundary where physical space bends into temporal nebulae.' },
  { number: 7, name: 'Orion Nebula Drift', domain: 'Kaelum (Void)', sentinelId: 'kaelum', themeColor: '#9333ea', accentColor: '#c084fc', icon: '✨', description: 'Glowing purple dust clouds echoing with dragon wing-beats.' },
  { number: 8, name: 'Clockwork Wing Perch', domain: 'Kaelum (Void)', sentinelId: 'kaelum', themeColor: '#9333ea', accentColor: '#c084fc', icon: '🐉', description: 'Kaelum\'s brass-tipped wings slice through gravitational rifts.' },
  { number: 9, name: 'Space-Time Fracture', domain: 'Kaelum (Void)', sentinelId: 'kaelum', themeColor: '#9333ea', accentColor: '#c084fc', icon: '🌀', description: 'A cosmic fracture where echoes of the past and future intertwine.' },
  { number: 10, name: 'The Sovereign Singularity', domain: 'Kaelum (Void)', sentinelId: 'kaelum', themeColor: '#9333ea', accentColor: '#c084fc', icon: '🪐', description: 'The heart of the chronos rift, watched over by Kaelum.', isSpecial: true },

  // 11-15: Kynthia's Ethereal Spheres
  { number: 11, name: 'Silver Veil Shallows', domain: 'Kynthia (Water)', sentinelId: 'kynthia', themeColor: '#c084fc', accentColor: '#f472b6', icon: '🌊', description: 'Gentle nocturnal tides of liquid moonlight and silver mist.' },
  { number: 12, name: 'Floating Bubble Spheres', domain: 'Kynthia (Water)', sentinelId: 'kynthia', themeColor: '#c084fc', accentColor: '#f472b6', icon: '🫧', description: 'Planetary memories suspended in iridescent celestial bubbles.' },
  { number: 13, name: 'The Whispering Mirrors', domain: 'Kynthia (Water)', sentinelId: 'kynthia', themeColor: '#c084fc', accentColor: '#f472b6', icon: '🪞', description: 'Mirrors of starlight that reveal true astrological alignment.' },
  { number: 14, name: 'Lapis Divination Basin', domain: 'Kynthia (Water)', sentinelId: 'kynthia', themeColor: '#c084fc', accentColor: '#f472b6', icon: '🔮', description: 'Where Kynthia scries the fortunes of all twelve zodiac houses.' },
  { number: 15, name: 'Sanctum of the Silver Eye', domain: 'Kynthia (Water)', sentinelId: 'kynthia', themeColor: '#c084fc', accentColor: '#f472b6', icon: '👁️', description: 'The deepest sanctum of intuition and nocturnal peace.', isSpecial: true },

  // 16-20: Nara's Solar Sanctum
  { number: 16, name: 'Sunfire Dunes', domain: 'Nara (Fire)', sentinelId: 'nara', themeColor: '#f59e0b', accentColor: '#fbbf24', icon: '☀️', description: 'Golden sands pulsing with raw solar energy.' },
  { number: 17, name: 'Astrolabe Spell Vault', domain: 'Nara (Fire)', sentinelId: 'nara', themeColor: '#f59e0b', accentColor: '#fbbf24', icon: '📖', description: 'Mechanical grimoires containing ancient star-summoning runes.' },
  { number: 18, name: 'Helios Glyph Arc', domain: 'Nara (Fire)', sentinelId: 'nara', themeColor: '#f59e0b', accentColor: '#fbbf24', icon: '⚡', description: 'Arcs of pure plasma dancing across sacred mathematical rings.' },
  { number: 19, name: 'Coronal Flare Chamber', domain: 'Nara (Fire)', sentinelId: 'nara', themeColor: '#f59e0b', accentColor: '#fbbf24', icon: '💥', description: 'Chamber where solar flares are captured to empower star navigation.' },
  { number: 20, name: 'The Solar Grimoire Altar', domain: 'Nara (Fire)', sentinelId: 'nara', themeColor: '#f59e0b', accentColor: '#fbbf24', icon: '🔆', description: 'Nara\'s primary nexus of astrolabe sorcery and radiant prophecy.', isSpecial: true },

  // 21-25: Valerius's Chronomancy Optics
  { number: 21, name: 'Observatory Colonnade', domain: 'Valerius (Air)', sentinelId: 'valerius', themeColor: '#6366f1', accentColor: '#2dd4bf', icon: '🏛️', description: 'Marble spires reaching into the open stratosphere.' },
  { number: 22, name: 'The Prism Galleries', domain: 'Valerius (Air)', sentinelId: 'valerius', themeColor: '#6366f1', accentColor: '#2dd4bf', icon: '💎', description: 'Crystalline lenses separating starlight into spectral timelines.' },
  { number: 23, name: 'Telescopic Brass Tower', domain: 'Valerius (Air)', sentinelId: 'valerius', themeColor: '#6366f1', accentColor: '#2dd4bf', icon: '🔭', description: 'Valerius\'s great spyglass focused on the birth of galaxies.' },
  { number: 24, name: 'Ephemeris Archive', domain: 'Valerius (Air)', sentinelId: 'valerius', themeColor: '#6366f1', accentColor: '#2dd4bf', icon: '📜', description: 'Centuries of astrological records written in illuminated star ink.' },
  { number: 25, name: 'The Chronos Apex', domain: 'Valerius (Air)', sentinelId: 'valerius', themeColor: '#6366f1', accentColor: '#2dd4bf', icon: '⭐', description: 'The pinnacle of celestial perspective where time stands still.', isSpecial: true },

  // 26-30: Zephyrin's Molten Star Anvil
  { number: 26, name: 'The Core Threshold', domain: 'Zephyrin (Solar)', sentinelId: 'zephyrin', themeColor: '#eab308', accentColor: '#fbbf24', icon: '🌋', description: 'The molten forge heart where gravity condenses into new matter.' },
  { number: 27, name: 'Adamantine Bellows', domain: 'Zephyrin (Solar)', sentinelId: 'zephyrin', themeColor: '#eab308', accentColor: '#fbbf24', icon: '💨', description: 'Bellows pumping stellar winds into the celestial hearth.' },
  { number: 28, name: 'The Golden Crucible', domain: 'Zephyrin (Solar)', sentinelId: 'zephyrin', themeColor: '#eab308', accentColor: '#fbbf24', icon: '🏆', description: 'A vat of unshaped starlight awaiting the divine hammer.' },
  { number: 29, name: 'The Solar Warhammer Rest', domain: 'Zephyrin (Solar)', sentinelId: 'zephyrin', themeColor: '#eab308', accentColor: '#fbbf24', icon: '🔨', description: 'Where Zephyrin rests his legendary sun-forged hammer.' },
  { number: 30, name: 'The Anvil of Newborn Stars', domain: 'Zephyrin (Solar)', sentinelId: 'zephyrin', themeColor: '#eab308', accentColor: '#fbbf24', icon: '🌟', description: 'The highest summit: the anvil where living stars are ignited for eternity!', isSpecial: true },
];

export const CosmicGameBoard: React.FC<CosmicGameBoardProps> = ({
  onNavigateToQuests,
  onExit,
  userSign,
}) => {
  const { user, firebaseUser, signInWithGoogle, addXp } = useUser();
  const [adventurers, setAdventurers] = useState<CosmicUserProfile[]>([]);
  const [selectedTile, setSelectedTile] = useState<BoardTileDef | null>(BOARD_TILES[0]);
  const [selectedAdventurer, setSelectedAdventurer] = useState<CosmicUserProfile | null>(null);
  const [diceRolling, setDiceRolling] = useState(false);
  const [diceResult, setDiceResult] = useState<number | null>(null);
  const [showLeaderboard, setShowLeaderboard] = useState(false);

  // Calculate current user's board tile (or guest preview)
  const [guestTile, setGuestTile] = useState(1);
  const currentUserTile = useMemo(() => {
    if (firebaseUser) {
      return Math.min(30, Math.max(1, Math.floor(user.xp / 75) + 1));
    }
    return guestTile;
  }, [firebaseUser, user.xp, guestTile]);

  // Subscribe to real-time multiplayer updates from Firestore
  useEffect(() => {
    const unsubscribe = subscribeToAllAdventurers((players) => {
      setAdventurers(players);
    });
    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, []);

  // Sync current user's tile to Firestore when signed in
  useEffect(() => {
    if (firebaseUser && currentUserTile) {
      updateUserBoardTile(firebaseUser.uid, currentUserTile);
    }
  }, [firebaseUser, currentUserTile]);

  // Roll celestial D20 dice (TTRPG feature)
  const handleRollDice = () => {
    if (diceRolling) return;
    setDiceRolling(true);
    cosmicAudio.playChime(432);

    let count = 0;
    const interval = setInterval(() => {
      setDiceResult(Math.floor(Math.random() * 20) + 1);
      count++;
      if (count > 8) {
        clearInterval(interval);
        const finalRoll = Math.floor(Math.random() * 20) + 1;
        setDiceResult(finalRoll);
        setDiceRolling(false);
        cosmicAudio.playChime(639);

        // Advance guest tile or award XP if signed in
        if (!firebaseUser) {
          setGuestTile(prev => {
            const next = prev + Math.ceil(finalRoll / 5);
            return next > 30 ? 1 : next;
          });
        } else {
          addXp(10, `Rolled a D20 (${finalRoll}) on the Adventure Board!`);
        }
      }
    }, 100);
  };

  // Map of adventurers grouped by tile
  const adventurersByTile = useMemo(() => {
    const map: Record<number, CosmicUserProfile[]> = {};
    for (const player of adventurers) {
      const tile = player.boardTile || 1;
      if (!map[tile]) map[tile] = [];
      map[tile].push(player);
    }

    // Add current user if not in remote list yet
    if (firebaseUser && !map[currentUserTile]?.some(p => p.id === firebaseUser.uid)) {
      const selfProfile: CosmicUserProfile = {
        id: firebaseUser.uid,
        displayName: firebaseUser.displayName || user.name || 'You',
        email: firebaseUser.email || '',
        photoURL: firebaseUser.photoURL || undefined,
        zodiacSign: userSign?.name || 'Aries',
        xp: user.xp,
        boardTile: currentUserTile,
        guardianSentinel: 'Durnin',
      };
      if (!map[currentUserTile]) map[currentUserTile] = [];
      map[currentUserTile].push(selfProfile);
    } else if (!firebaseUser) {
      // Guest avatar token
      const guestProfile: CosmicUserProfile = {
        id: 'guest',
        displayName: user.name ? `${user.name} (Guest)` : 'Guest Seeker',
        email: '',
        zodiacSign: userSign?.name || 'Aries',
        xp: user.xp,
        boardTile: guestTile,
        guardianSentinel: 'Durnin',
      };
      if (!map[guestTile]) map[guestTile] = [];
      map[guestTile].push(guestProfile);
    }

    return map;
  }, [adventurers, firebaseUser, currentUserTile, guestTile, user.name, user.xp, userSign]);

  return (
    <div className="bg-slate-900 text-white rounded-3xl border border-indigo-500/30 shadow-2xl overflow-hidden flex flex-col relative animate-fade-in select-none">
      {/* 1. TOP BOARD BANNER */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 px-6 py-4 border-b border-indigo-500/20 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-indigo-600/30 border border-indigo-400 flex items-center justify-center text-xl shadow-lg shadow-indigo-500/20">
            🎲
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg sm:text-xl font-black tracking-tight text-white flex items-center gap-2">
                <span>The Orrery Starlight Trail</span>
                <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                  Live Multiplayer
                </span>
              </h2>
            </div>
            <p className="text-xs text-slate-300">
              D&D-style tabletop realm map. Watch global player avatars advance as they solve YouTube episodic quests!
            </p>
          </div>
        </div>

        {/* Controls: Dice Roll & Leaderboard */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={handleRollDice}
            disabled={diceRolling}
            className="flex items-center gap-2 px-3.5 py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold rounded-xl text-xs shadow-lg shadow-amber-500/20 transition-all active:scale-95 disabled:opacity-50"
            title="Roll celestial D20 dice"
          >
            <span className="text-base">{diceRolling ? '🎲' : '🎲'}</span>
            <span>{diceRolling ? 'Rolling...' : diceResult ? `d20: ${diceResult}` : 'Roll d20'}</span>
          </button>

          <button
            onClick={() => setShowLeaderboard(!showLeaderboard)}
            className="flex items-center gap-1.5 px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl text-xs font-semibold transition-colors"
          >
            <span>👑 Hall of Heroes</span>
            <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-indigo-500/30 text-indigo-300 font-mono">
              {adventurers.length}
            </span>
          </button>

          {onExit && (
            <button
              onClick={onExit}
              className="px-3 py-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-xl text-xs font-semibold transition-colors"
            >
              Exit
            </button>
          )}
        </div>
      </div>

      {/* Guest Sign-In Encouragement Ribbon (if not logged in) */}
      {!firebaseUser && (
        <div className="bg-gradient-to-r from-indigo-900/90 via-purple-900/90 to-slate-900/90 px-6 py-2.5 border-b border-indigo-500/30 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-indigo-200">
            <SparklesIcon className="w-4 h-4 text-amber-400 animate-spin-slow" />
            <span>
              You are exploring as a <strong>Guest Stargazer</strong>. Sign in with Google to place your permanent avatar on the global board!
            </span>
          </div>
          <button
            onClick={signInWithGoogle}
            className="px-3.5 py-1.5 bg-white text-slate-900 font-bold rounded-lg text-xs hover:bg-slate-100 transition-all shadow-md flex items-center gap-1.5"
          >
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
            </svg>
            <span>Sign In with Google</span>
          </button>
        </div>
      )}

      {/* 2. MAIN BOARD WORKSPACE */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden min-h-[560px]">
        {/* The Tabletop Adventure Map (Winding 30-tile trail) */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto custom-scrollbar relative bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black">
          {/* Subtle Astrolabe Star-Chart Background */}
          <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(#6366f1_1px,transparent_1px)] [background-size:24px_24px]" />

          {/* Tiles Grid Layout */}
          <div className="relative z-10 max-w-4xl mx-auto space-y-6">
            {/* Domain Legend */}
            <div className="flex flex-wrap gap-2 justify-center text-[11px] font-semibold text-slate-400">
              <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300">
                1-5: Durnin's Forge ⚙️
              </span>
              <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300">
                6-10: Kaelum's Void 🐉
              </span>
              <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-pink-500/10 border border-pink-500/30 text-pink-300">
                11-15: Kynthia's Veil 🔮
              </span>
              <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-200">
                16-20: Nara's Sanctum ☀️
              </span>
              <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-300">
                21-25: Valerius's Tower 🔭
              </span>
              <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-yellow-300">
                26-30: Zephyrin's Anvil 🔨
              </span>
            </div>

            {/* Winding Adventure Trail Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5 sm:gap-4 pt-2">
              {BOARD_TILES.map((tile) => {
                const occupants = adventurersByTile[tile.number] || [];
                const isSelected = selectedTile?.number === tile.number;
                const isCurrentPlayerHere = tile.number === currentUserTile;

                return (
                  <div
                    key={tile.number}
                    onClick={() => {
                      setSelectedTile(tile);
                      cosmicAudio.playChime(528);
                    }}
                    className={`relative rounded-2xl p-3 border transition-all cursor-pointer flex flex-col justify-between min-h-[110px] group ${
                      isSelected
                        ? 'border-2 border-indigo-400 ring-2 ring-indigo-500/30 bg-slate-800/90 shadow-lg shadow-indigo-500/20'
                        : isCurrentPlayerHere
                        ? 'border-amber-400/80 bg-slate-800/70 shadow-md shadow-amber-500/20'
                        : 'border-slate-800 bg-slate-900/60 hover:border-slate-700 hover:bg-slate-800/50'
                    }`}
                  >
                    {/* Top Tile Header */}
                    <div className="flex items-start justify-between w-full">
                      <span
                        className="text-[10px] font-black font-mono px-2 py-0.5 rounded-full text-white shadow-sm"
                        style={{ backgroundColor: `${tile.themeColor}cc` }}
                      >
                        #{tile.number}
                      </span>
                      <span className="text-lg filter drop-shadow">{tile.icon}</span>
                    </div>

                    {/* Tile Name */}
                    <div className="my-1.5">
                      <h4 className="text-xs font-bold text-slate-200 line-clamp-1 group-hover:text-white">
                        {tile.name}
                      </h4>
                      <p className="text-[10px] text-slate-400 truncate">
                        {tile.domain}
                      </p>
                    </div>

                    {/* Occupants Tokens Miniature Pedestals */}
                    <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between min-h-[28px]">
                      {occupants.length > 0 ? (
                        <div className="flex items-center -space-x-2 overflow-hidden py-0.5">
                          {occupants.slice(0, 4).map((occupant) => {
                            const isMe = occupant.id === firebaseUser?.uid || occupant.id === 'guest';
                            return (
                              <div
                                key={occupant.id}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedAdventurer(occupant);
                                  cosmicAudio.playChime(639);
                                }}
                                className={`relative w-7 h-7 rounded-full border-2 overflow-hidden transition-transform hover:scale-125 hover:z-20 cursor-pointer shadow-md ${
                                  isMe
                                    ? 'border-amber-400 ring-2 ring-amber-400/50 animate-pulse'
                                    : 'border-indigo-400'
                                }`}
                                title={`${occupant.displayName} (${occupant.zodiacSign})`}
                              >
                                {occupant.photoURL ? (
                                  <img
                                    src={occupant.photoURL}
                                    alt={occupant.displayName}
                                    referrerPolicy="no-referrer"
                                    className="w-full h-full object-cover"
                                  />
                                ) : (
                                  <div className="w-full h-full bg-gradient-to-tr from-indigo-700 to-purple-600 flex items-center justify-center text-[10px] font-black text-white">
                                    {occupant.displayName.charAt(0)}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                          {occupants.length > 4 && (
                            <div className="w-6 h-6 rounded-full bg-slate-800 border border-slate-600 flex items-center justify-center text-[9px] font-bold text-slate-300">
                              +{occupants.length - 4}
                            </div>
                          )}
                        </div>
                      ) : (
                        <span className="text-[9px] text-slate-600 italic">Unoccupied</span>
                      )}

                      {/* Current User Marker */}
                      {isCurrentPlayerHere && (
                        <span className="text-[9px] font-bold uppercase tracking-wider text-amber-300 bg-amber-500/20 px-1.5 py-0.5 rounded border border-amber-400/40 animate-pulse">
                          You
                        </span>
                      )}
                    </div>

                    {/* Special Altar Flare */}
                    {tile.isSpecial && (
                      <div className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-amber-400 shadow-[0_0_8px_#fbbf24]" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Sidebar: Selected Tile Lore & Global Leaderboard */}
        <div className="w-full lg:w-80 border-t lg:border-t-0 lg:border-l border-indigo-500/20 bg-slate-900/95 p-5 space-y-6 flex flex-col justify-between">
          <div className="space-y-5">
            {/* Tile Detail Card */}
            {selectedTile && (
              <div className="p-4 rounded-2xl bg-slate-800/80 border border-indigo-500/30 space-y-3 shadow-lg">
                <div className="flex items-center justify-between">
                  <span
                    className="text-[10px] font-black font-mono px-2 py-0.5 rounded-full text-white"
                    style={{ backgroundColor: selectedTile.themeColor }}
                  >
                    Tile #{selectedTile.number}
                  </span>
                  <span className="text-2xl">{selectedTile.icon}</span>
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">{selectedTile.name}</h3>
                  <p className="text-xs text-indigo-300 font-semibold">{selectedTile.domain}</p>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {selectedTile.description}
                </p>

                {/* Stargazers Resting Here */}
                <div className="pt-2 border-t border-slate-700/80">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
                    Stargazers on this Tile ({adventurersByTile[selectedTile.number]?.length || 0})
                  </span>
                  {adventurersByTile[selectedTile.number]?.length ? (
                    <div className="flex flex-wrap gap-1.5">
                      {adventurersByTile[selectedTile.number].map((p) => (
                        <button
                          key={p.id}
                          onClick={() => setSelectedAdventurer(p)}
                          className="flex items-center gap-1.5 px-2 py-1 bg-slate-700/70 hover:bg-slate-700 text-slate-200 rounded-lg text-xs transition-colors"
                        >
                          <span className="w-2 h-2 rounded-full bg-emerald-400" />
                          <span className="font-semibold truncate max-w-[90px]">{p.displayName}</span>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-slate-500 italic">No adventurers currently camped here.</p>
                  )}
                </div>
              </div>
            )}

            {/* Hall of Heroes / Global Leaderboard */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-1.5">
                  <span>👑 Top Global Stargazers</span>
                </h4>
                <span className="text-[10px] text-slate-500">Live Sync</span>
              </div>

              <div className="space-y-1.5 max-h-48 overflow-y-auto custom-scrollbar">
                {adventurers.slice(0, 5).map((player, idx) => (
                  <div
                    key={player.id}
                    onClick={() => setSelectedAdventurer(player)}
                    className="flex items-center justify-between p-2 rounded-xl bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50 cursor-pointer transition-colors text-xs"
                  >
                    <div className="flex items-center gap-2">
                      <span className={`font-mono font-bold text-xs ${idx === 0 ? 'text-amber-400' : idx === 1 ? 'text-slate-300' : idx === 2 ? 'text-amber-600' : 'text-slate-500'}`}>
                        #{idx + 1}
                      </span>
                      {player.photoURL ? (
                        <img src={player.photoURL} alt="" referrerPolicy="no-referrer" className="w-5 h-5 rounded-full object-cover" />
                      ) : (
                        <div className="w-5 h-5 rounded-full bg-indigo-600 text-[10px] flex items-center justify-center font-bold text-white">
                          {player.displayName.charAt(0)}
                        </div>
                      )}
                      <span className="font-medium text-slate-200 truncate max-w-[100px]">{player.displayName}</span>
                    </div>
                    <div className="flex items-center gap-2 font-mono text-[11px] text-indigo-300">
                      <span>Tile {player.boardTile || 1}</span>
                      <span className="text-amber-400 font-bold">{player.xp} XP</span>
                    </div>
                  </div>
                ))}

                {adventurers.length === 0 && (
                  <p className="text-xs text-slate-500 text-center py-4 italic">
                    Connect Google account to initialize leaderboard.
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Bottom Action: Teleport to Cosmic Quests */}
          <div className="pt-4 border-t border-slate-800 space-y-2">
            <button
              onClick={onNavigateToQuests}
              className="w-full py-3 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold rounded-xl text-xs uppercase tracking-wider shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <span>⚔️ Play Cosmic Quests to Move Up</span>
              <span>&rarr;</span>
            </button>
            <p className="text-[10px] text-slate-500 text-center">
              Solving YouTube episodes advances your avatar tile by tile!
            </p>
          </div>
        </div>
      </div>

      {/* 3. ADVENTURER CHARACTER SHEET MODAL */}
      {selectedAdventurer && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-slate-900 border border-indigo-500/40 p-6 sm:p-8 rounded-3xl max-w-sm w-full space-y-4 shadow-2xl text-center relative animate-pop-in">
            {/* Top Miniature Ring */}
            <div className="w-20 h-20 mx-auto rounded-full border-4 border-amber-400 overflow-hidden shadow-[0_0_20px_rgba(251,191,36,0.4)]">
              {selectedAdventurer.photoURL ? (
                <img
                  src={selectedAdventurer.photoURL}
                  alt={selectedAdventurer.displayName}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-tr from-indigo-700 to-purple-600 flex items-center justify-center text-3xl font-black text-white">
                  {selectedAdventurer.displayName.charAt(0)}
                </div>
              )}
            </div>

            <div>
              <h3 className="text-xl font-bold text-white">
                {selectedAdventurer.displayName}
              </h3>
              <p className="text-xs text-indigo-400 font-semibold mt-0.5">
                {selectedAdventurer.cosmicTitle || 'Starlight Seeker'} · {selectedAdventurer.zodiacSign}
              </p>
            </div>

            {/* Character Stats Grid */}
            <div className="grid grid-cols-2 gap-2 text-xs p-3.5 bg-slate-800/80 rounded-2xl border border-slate-700 text-left">
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-semibold">Current Tile</span>
                <p className="font-bold text-amber-300 font-mono text-sm">
                  #{selectedAdventurer.boardTile || 1}
                </p>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-semibold">Celestial XP</span>
                <p className="font-bold text-indigo-300 font-mono text-sm">
                  {selectedAdventurer.xp} XP
                </p>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-semibold">Companion</span>
                <p className="font-semibold text-slate-200 truncate">
                  {selectedAdventurer.guardianSentinel || 'Durnin'}
                </p>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-semibold">Quests Solved</span>
                <p className="font-semibold text-slate-200">
                  {selectedAdventurer.completedQuestCount || 0} Episodes
                </p>
              </div>
            </div>

            <button
              onClick={() => setSelectedAdventurer(null)}
              className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold rounded-xl text-xs transition-colors"
            >
              Close Character Sheet
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

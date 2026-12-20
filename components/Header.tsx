import React, { useState } from 'react';
import { CelestialCompassIcon } from './icons/CelestialCompassIcon';
import { RestartIcon } from './icons/RestartIcon';
import { useUser } from '../contexts/UserContext';
import { getRankForXp, getNextRank } from '../services/gamificationService';
import type { ZodiacSign, FeatureView } from '../types';
import { ZODIAC_DATA } from '../constants';
import { cosmicAudio } from '../services/audioService';

interface HeaderProps {
  onReset: () => void;
  showReset: boolean;
  currentSign?: ZodiacSign | null;
  onSelectSign?: (sign: ZodiacSign) => void;
  onNavigate?: (feature: FeatureView) => void;
  onOpenMobileMenu?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onReset, showReset, currentSign, onSelectSign, onNavigate, onOpenMobileMenu }) => {
  const { user, firebaseUser, signInWithGoogle } = useUser();
  const [isSignPickerOpen, setIsSignPickerOpen] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(cosmicAudio.getIsPlaying());
  
  const rank = getRankForXp(user.xp);
  const nextRank = getNextRank(rank.name);

  const progress = nextRank 
    ? ((user.xp - rank.xpThreshold) / (nextRank.xpThreshold - rank.xpThreshold)) * 100
    : 100;

  const handleToggleAudio = () => {
    const playing = cosmicAudio.toggleAmbientSound();
    setIsAudioPlaying(playing);
    if (playing) {
      cosmicAudio.playChime(528);
    }
  };

  const handleSwitchSign = (sign: ZodiacSign) => {
    setIsSignPickerOpen(false);
    cosmicAudio.playChime(432);
    if (onSelectSign) {
      onSelectSign(sign);
    }
  };
  
  return (
    <header className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-indigo-950/20 transition-all duration-300">
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent opacity-60"></div>
      
      <div className="container mx-auto px-3 sm:px-6 lg:px-8 relative z-10">
        <div className="flex items-center justify-between h-16 gap-2">
          {/* Left: Mobile Menu Button + Brand Logo & Name */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            {showReset && onOpenMobileMenu && (
              <button
                onClick={onOpenMobileMenu}
                className="lg:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-400"
                aria-label="Open navigation menu"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            )}
            <div className="flex items-center gap-2 sm:gap-3 group cursor-pointer min-w-0" onClick={onReset} title="Return to Cosmic Sanctuary">
              <div className="relative flex-shrink-0">
                <div className="absolute inset-0 bg-indigo-500 rounded-full blur-md opacity-0 group-hover:opacity-40 transition-opacity duration-500 animate-pulse"></div>
                <CelestialCompassIcon className="w-7 h-7 sm:w-8 sm:h-8 text-indigo-400 relative z-10 transition-transform duration-700 group-hover:rotate-180 group-hover:scale-110" />
              </div>
              <h1 className={`text-lg sm:text-2xl font-bold tracking-tight truncate ${showReset ? 'hidden sm:block' : 'block'}`}>
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-200 via-purple-200 to-pink-200 animate-shimmer bg-[length:200%_auto] group-hover:text-white transition-colors">
                  Celestial Compass
                </span>
              </h1>
            </div>
          </div>

          {/* Center Sign Switcher (if sign selected) */}
          {currentSign && onSelectSign && (
            <div className="relative">
              <button
                onClick={() => setIsSignPickerOpen(!isSignPickerOpen)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800/80 hover:bg-slate-700/80 border border-indigo-500/30 text-xs sm:text-sm text-slate-200 transition-all shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                title="Switch active zodiac sign"
              >
                <span className="text-base text-violet-400">{currentSign.interpretations[0]?.symbol || '✨'}</span>
                <span className="font-semibold text-white">{currentSign.name}</span>
                <svg className={`w-3.5 h-3.5 text-slate-400 transition-transform ${isSignPickerOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Sign Picker Dropdown */}
              {isSignPickerOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setIsSignPickerOpen(false)} />
                  <div className="absolute left-1/2 -translate-x-1/2 mt-2 w-72 sm:w-80 bg-slate-900 border border-indigo-500/30 rounded-2xl shadow-2xl p-3 z-50 grid grid-cols-3 gap-1.5 animate-pop-in backdrop-blur-xl">
                    <div className="col-span-3 text-[11px] font-semibold text-indigo-300 uppercase tracking-wider px-2 py-1 border-b border-white/5 mb-1 flex justify-between items-center">
                      <span>Select Zodiac Sign</span>
                      <button onClick={() => setIsSignPickerOpen(false)} className="text-slate-400 hover:text-white">&times;</button>
                    </div>
                    {ZODIAC_DATA.map((s) => (
                      <button
                        key={s.name}
                        onClick={() => handleSwitchSign(s)}
                        className={`flex items-center gap-1.5 p-2 rounded-xl text-left text-xs transition-colors ${
                          currentSign.name === s.name
                            ? 'bg-indigo-600 text-white font-bold shadow'
                            : 'hover:bg-slate-800 text-slate-300 hover:text-white'
                        }`}
                      >
                        <span className="text-base">{s.interpretations[0]?.symbol}</span>
                        <span className="truncate">{s.name}</span>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}
          
          {/* Right Controls: Ambient Audio, Google Profile, XP, Reset */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Ambient Celestial Frequency Synthesizer */}
            <button
              onClick={handleToggleAudio}
              className={`p-2 rounded-full border transition-all text-xs flex items-center gap-1.5 ${
                isAudioPlaying 
                  ? 'bg-indigo-500/20 border-indigo-400 text-indigo-300 shadow-[0_0_12px_rgba(99,102,241,0.5)] animate-pulse' 
                  : 'bg-slate-800/60 border-white/10 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
              title={isAudioPlaying ? 'Mute Celestial Frequencies (528Hz)' : 'Activate Ambient Celestial Audio (528Hz Solfeggio)'}
              aria-label="Toggle ambient cosmic frequency"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isAudioPlaying ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
                )}
              </svg>
              <span className="hidden lg:inline font-mono text-[11px]">{isAudioPlaying ? '528Hz ON' : 'Audio'}</span>
            </button>

            {/* Google Profile Badge / Sign-in */}
            {firebaseUser ? (
              <button
                onClick={() => onNavigate && onNavigate('profile')}
                className="flex items-center gap-2 p-1 pl-1.5 pr-2.5 rounded-full bg-slate-800/80 hover:bg-slate-700/80 border border-indigo-500/30 text-xs text-white transition-all shadow-sm group"
                title="Google Account Connected - View Profile"
              >
                {firebaseUser.photoURL ? (
                  <img src={firebaseUser.photoURL} alt="Avatar" className="w-6 h-6 rounded-full object-cover border border-indigo-400" />
                ) : (
                  <div className="w-6 h-6 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center text-[10px]">
                    {firebaseUser.displayName?.charAt(0) || 'U'}
                  </div>
                )}
                <span className="hidden md:inline font-medium max-w-[90px] truncate">
                  {firebaseUser.displayName || 'Profile'}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_#34d399]" />
              </button>
            ) : (
              <button
                onClick={signInWithGoogle}
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-semibold text-white transition-all shadow-sm"
                title="Sign In with Google"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
                <span>Sign In</span>
              </button>
            )}

            {/* XP & Rank */}
            {user.name && showReset && (
              <div className="hidden sm:flex items-center gap-2.5 bg-slate-800/60 rounded-full px-3 py-1.5 border border-white/10 backdrop-blur-sm group hover:border-indigo-500/30 transition-colors">
                <div className="text-right">
                  <span className={`font-bold text-xs ${rank.color} uppercase tracking-wider`}>{rank.name}</span>
                  <div className="w-16 sm:w-20 h-1.5 bg-slate-700 rounded-full overflow-hidden mt-0.5 shadow-inner relative">
                    <div 
                      className="h-full bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 rounded-full xp-bar relative z-10 transition-all duration-1000" 
                      style={{ width: `${progress}%` }}
                    >
                      <div className="absolute inset-0 bg-white/30 animate-[shimmer_2s_linear_infinite]"></div>
                    </div>
                  </div>
                </div>
                <span className="text-xs font-mono font-semibold text-slate-300 group-hover:text-indigo-300 transition-colors">{user.xp} XP</span>
              </div>
            )}

            {/* Reset / Home */}
            {showReset && (
              <button
                onClick={onReset}
                className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs sm:text-sm text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500 group"
                aria-label="Start Over"
                title="Return to sign selection"
              >
                <RestartIcon className="w-4 h-4 group-hover:-rotate-90 transition-transform duration-500" />
                <span className="hidden sm:inline">Reset</span>
              </button>
            )}
          </div>
        </div>
      </div>
      <style>{`
        @keyframes shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
        .animate-shimmer {
          animation: shimmer 8s linear infinite;
        }
      `}</style>
    </header>
  );
};

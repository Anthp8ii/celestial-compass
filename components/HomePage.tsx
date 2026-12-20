import React, { useMemo } from 'react';
import type { ZodiacSign } from '../types';
import { ZodiacForm } from './ZodiacForm';
import { ZodiacSignGrid } from './ZodiacSignGrid';
import { useUser } from '../contexts/UserContext';
import { CelestialCompassIcon } from './icons/CelestialCompassIcon';
import { SparklesIcon } from './icons/SparklesIcon';
import { ZODIAC_DATA } from '../constants';

interface HomePageProps {
  onDateSubmit: (date: Date) => void;
  onSignSelect: (sign: ZodiacSign) => void;
  isLoading: boolean;
  error: string;
}

// Sentient background floating glyphs
const CELESTIAL_SYMBOLS = [
  '♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓',
  '🪐', '✨', '🌙', '☀️', '🌌', '☄️', '💫', '⭐️', '⚙️', '🐉', '🔮'
];

interface CelestialObject {
  id: number;
  symbol: string;
  style: React.CSSProperties;
}

const SentientBackground: React.FC = () => {
  const objects = useMemo(() => {
    const objs: CelestialObject[] = [];
    for (let i = 0; i < 28; i++) {
      objs.push({
        id: i,
        symbol: CELESTIAL_SYMBOLS[Math.floor(Math.random() * CELESTIAL_SYMBOLS.length)],
        style: {
          top: `${Math.random() * 100}%`,
          left: `${Math.random() * 100}%`,
          fontSize: `${Math.random() * 22 + 10}px`,
          animationDuration: `${Math.random() * 30 + 20}s`,
          animationDelay: `-${Math.random() * 20}s`,
          opacity: Math.random() * 0.18 + 0.04,
        },
      });
    }
    return objs;
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none -z-5">
      {objects.map((obj) => (
        <span
          key={obj.id}
          className="celestial-object absolute text-slate-300 select-none transition-all hover:scale-150 hover:text-indigo-400 hover:opacity-80 duration-500 ease-out"
          style={obj.style}
        >
          {obj.symbol}
        </span>
      ))}
    </div>
  );
};

export const HomePage: React.FC<HomePageProps> = ({
  onDateSubmit,
  onSignSelect,
  isLoading,
  error,
}) => {
  const { user, firebaseUser, signInWithGoogle } = useUser();

  // Check if a saved sign exists in localStorage or context
  const savedSignName = user.zodiacSign || (() => {
    try {
      return localStorage.getItem('celestial-compass-selected-sign');
    } catch {
      return null;
    }
  })();

  const savedSignObj = useMemo(() => {
    if (!savedSignName) return null;
    return ZODIAC_DATA.find((s) => s.name.toLowerCase() === savedSignName.toLowerCase()) || null;
  }, [savedSignName]);

  return (
    <div className="relative min-h-[calc(100vh-64px)] text-slate-200 overflow-hidden bg-slate-900 font-sans pb-16">
      {/* Deep Space Background */}
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-800 via-slate-900 to-black" />

      {/* Subtle Starfield (simplified on smaller devices for performance & clarity) */}
      <div className="absolute inset-0 -z-10 opacity-40 sm:opacity-50">
        <div className="starfield stars-sm" style={{ opacity: 0.3, animationDuration: '200s' }} />
        <div className="hidden sm:block starfield stars-md" style={{ opacity: 0.5, animationDuration: '150s' }} />
        <div className="hidden md:block starfield stars-lg" style={{ opacity: 0.7, animationDuration: '100s' }} />
      </div>

      {/* Floating glyphs only on medium+ screens to lessen clutter on mobile */}
      <div className="hidden md:block">
        <SentientBackground />
      </div>

      <div className="container mx-auto px-3 sm:px-4 py-5 sm:py-8 max-w-5xl relative z-10 space-y-6 sm:space-y-12 animate-fade-in">
        {/* Top Header / Account Banner */}
        <header className="bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 shadow-xl">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-indigo-600/20 border border-indigo-500/40 text-indigo-400">
              <CelestialCompassIcon className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-black tracking-tight text-white flex items-center gap-2">
                <span>Celestial Compass</span>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-400/30">
                  Orrery
                </span>
              </h1>
              <p className="text-xs text-slate-400">
                AI Astrology · 6 Sentinels · D&D Adventure Board
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {firebaseUser ? (
              <div className="flex items-center gap-2.5 p-1.5 pl-2.5 pr-4 rounded-full bg-slate-800 border border-indigo-500/40 text-xs">
                {firebaseUser.photoURL ? (
                  <img
                    src={firebaseUser.photoURL}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="w-6 h-6 rounded-full object-cover border border-indigo-400"
                  />
                ) : (
                  <div className="w-6 h-6 rounded-full bg-indigo-600 flex items-center justify-center font-bold text-white text-[10px]">
                    {firebaseUser.displayName?.charAt(0) || 'U'}
                  </div>
                )}
                <div>
                  <span className="font-semibold text-white block leading-tight">{firebaseUser.displayName}</span>
                  <span className="text-[10px] text-emerald-400 font-mono">Google Connected</span>
                </div>
              </div>
            ) : (
              <button
                onClick={signInWithGoogle}
                className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold rounded-xl text-xs shadow-md transition-all flex items-center gap-2"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
                <span>Sign In with Google</span>
              </button>
            )}
          </div>
        </header>

        {/* Hero Section */}
        <section className="text-center space-y-4 max-w-2xl mx-auto pt-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 text-xs font-semibold">
            <SparklesIcon className="w-3.5 h-3.5 text-amber-400" />
            <span>Select Your Sign Once · Auto-Saved for All Sessions</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
            Unlock Your
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300">
              Cosmic Identity
            </span>
          </h2>

          <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
            Select your constellation below or enter your birth date. Your sign is saved permanently so you never have to select it again.
          </p>

          {/* Quick Continue Card if user already has a saved sign */}
          {savedSignObj && (
            <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-indigo-950/90 via-purple-950/90 to-slate-900/90 border border-indigo-500/40 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4 text-left animate-pop-in mt-6">
              <div className="flex items-center gap-3.5">
                <span className="text-3xl">{savedSignObj.interpretations[0]?.symbol || '✨'}</span>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
                    Saved Constellation Found
                  </span>
                  <h3 className="text-base font-bold text-white">
                    Welcome back, {user.name || 'Star Seeker'} ({savedSignObj.name})
                  </h3>
                  <p className="text-xs text-slate-300">
                    Your daily briefing, tarot draw, and adventure board progress are ready.
                  </p>
                </div>
              </div>
              <button
                onClick={() => onSignSelect(savedSignObj)}
                className="w-full sm:w-auto px-5 py-2.5 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold rounded-xl text-xs uppercase tracking-wider shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <span>Enter as {savedSignObj.name}</span>
                <span>&rarr;</span>
              </button>
            </div>
          )}
        </section>

        {/* Method 1: Birthday Finder Card */}
        <section className="p-6 sm:p-8 max-w-xl mx-auto bg-slate-900/80 border border-slate-700/80 rounded-3xl shadow-2xl backdrop-blur-md relative overflow-hidden">
          <div className="absolute top-0 right-0 p-6 opacity-10 text-6xl">📅</div>
          <div className="relative z-10 space-y-3 text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">
              Option 1: Date of Birth
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              Calculate Your Sun Sign
            </h3>
            <p className="text-xs text-slate-400 font-light max-w-md mx-auto">
              Enter your birth date and the Celestial Orrery will align your constellation instantly.
            </p>
            <div className="pt-2">
              <ZodiacForm onSubmit={onDateSubmit} isLoading={isLoading} />
            </div>
            {error && (
              <p className="text-center text-red-400 text-xs mt-3 bg-red-900/20 p-2 rounded-lg">
                {error}
              </p>
            )}
          </div>
        </section>

        {/* Divider */}
        <div className="relative max-w-md mx-auto">
          <div className="absolute inset-0 flex items-center" aria-hidden="true">
            <div className="w-full border-t border-slate-700/50" />
          </div>
          <div className="relative flex justify-center">
            <span className="bg-slate-900 px-4 py-1 text-xs font-bold text-slate-400 uppercase tracking-widest border border-slate-700/50 rounded-full">
              Or Choose Directly
            </span>
          </div>
        </div>

        {/* Method 2: The 12 Constellations Grid */}
        <section className="space-y-4">
          <div className="text-center space-y-1">
            <div className="inline-block p-1 px-3.5 rounded-full bg-slate-800/80 border border-slate-700 text-[11px] font-bold text-indigo-400 tracking-widest uppercase">
              Option 2: 1-Click Select
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-white">
              The 12 Zodiac Houses
            </h3>
            <p className="text-xs text-slate-400">
              Click your sign to enter directly. It will be remembered across all visits.
            </p>
          </div>

          <ZodiacSignGrid onSignSelect={onSignSelect} />
        </section>

        {/* The 3 App Pillars Showcase (No embedded board canvas) */}
        <section className="pt-6 border-t border-slate-800 space-y-4">
          <div className="text-center space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
              What Awaits You
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              The Celestial Compass Realm
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-5 rounded-2xl bg-slate-800/60 border border-slate-700/70 space-y-2 hover:border-indigo-400/50 transition-colors">
              <span className="text-3xl">🧭</span>
              <h4 className="text-sm font-bold text-white">Celestial Compass</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Daily AI-synthesized horoscopes, Solfeggio soundscapes, personalized natal charts, and mystical tarot readings.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-800/60 border border-slate-700/70 space-y-2 hover:border-amber-400/50 transition-colors">
              <span className="text-3xl">⚔️</span>
              <h4 className="text-sm font-bold text-white">Cosmic Quests</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Watch YouTube transmissions, decode ancient astrolabe runes at secret timestamps with the 6 Sentinels, and unlock relic artifacts.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-800/60 border border-slate-700/70 space-y-2 hover:border-emerald-400/50 transition-colors">
              <span className="text-3xl">🎲</span>
              <h4 className="text-sm font-bold text-white">D&D Adventure Board</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Sign in with Google to place your miniature token on the 30-tile Orrery Starlight Trail. Advance across Sentinel realms as you solve quests!
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

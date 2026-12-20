import React, { useState, useEffect, useCallback, useMemo } from 'react';
import type { ZodiacSign, TarotCard, FeatureView } from '../types';
import { useUser } from '../contexts/UserContext';
import { getDailyHoroscope, getGenerativeContent, getSynthesizedFocus } from '../services/geminiService';
import { TAROT_DATA } from '../constants';
import { XP_VALUES } from '../services/gamificationService';
import { CalendarDaysIcon } from './icons/CalendarDaysIcon';
import { CardIcon } from './icons/CardIcon';
import { QuestsIcon } from './icons/QuestsIcon';
import { CheckCircleIcon } from './icons/CheckCircleIcon';
import { CompassIcon } from './icons/CompassIcon';
import { SparklesIcon } from './icons/SparklesIcon';
import { cosmicAudio } from '../services/audioService';

interface StoredHoroscope {
  horoscope: string;
  date: string;
}

interface StoredTarotReading {
  cardName: string;
  interpretation: string;
  date: string;
}

const SimpleMarkdown: React.FC<{ text: string }> = React.memo(({ text }) => {
  const safeText = text || '';
  const html = safeText.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br />');
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
});

const Section: React.FC<{ title: string; icon: React.FC<any>; children: React.ReactNode; cta?: React.ReactNode }> = ({ title, icon: Icon, children, cta }) => (
  <section className="bg-white/90 backdrop-blur-md border border-slate-200/80 rounded-2xl shadow-sm hover:shadow-md transition-shadow p-4 sm:p-6 animate-magical-reveal">
    <div className="flex flex-wrap justify-between items-center gap-2 mb-3 sm:mb-4">
      <h3 className="text-lg sm:text-xl font-bold text-slate-800 flex items-center gap-2">
        <Icon className="w-5 h-5 text-indigo-600 flex-shrink-0" />
        <span>{title}</span>
      </h3>
      {cta}
    </div>
    <div>{children}</div>
  </section>
);

// Calculate moon phase based on current date
function getMoonPhaseData() {
  const date = new Date();
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();

  // Simple astronomical approximation for moon age (0-29.53)
  const c = Math.floor(365.25 * year);
  const e = Math.floor(30.6 * month);
  const jd = c + e + day - 694039.09;
  const b = jd / 29.5305882;
  const phaseFraction = b - Math.floor(b);
  const illumination = Math.round((0.5 - 0.5 * Math.cos(2 * Math.PI * phaseFraction)) * 100);

  if (phaseFraction < 0.03 || phaseFraction > 0.97) return { name: 'New Moon', icon: '🌑', illumination: 1 };
  if (phaseFraction < 0.22) return { name: 'Waxing Crescent', icon: '🌒', illumination };
  if (phaseFraction < 0.28) return { name: 'First Quarter', icon: '🌓', illumination: 50 };
  if (phaseFraction < 0.47) return { name: 'Waxing Gibbous', icon: '🌔', illumination };
  if (phaseFraction < 0.53) return { name: 'Full Moon', icon: '🌕', illumination: 100 };
  if (phaseFraction < 0.72) return { name: 'Waning Gibbous', icon: '🌖', illumination };
  if (phaseFraction < 0.78) return { name: 'Last Quarter', icon: '🌗', illumination: 50 };
  return { name: 'Waning Crescent', icon: '🌘', illumination };
}

export const TodayView: React.FC<{ userSign: ZodiacSign; onNavigate: (feature: FeatureView) => void; }> = ({ userSign, onNavigate }) => {
  const { user, addXp } = useUser();
  
  // Horoscope State
  const [horoscope, setHoroscope] = useState<string>('');
  const [isHoroscopeLoading, setIsHoroscopeLoading] = useState(true);

  // Tarot State
  const [tarotCard, setTarotCard] = useState<TarotCard | null>(null);
  const [tarotInterpretation, setTarotInterpretation] = useState<string>('');
  const [isTarotLoading, setIsTarotLoading] = useState(true);

  // Focus State
  const [focus, setFocus] = useState<string>('');
  const [isFocusLoading, setIsFocusLoading] = useState(true);
  
  const today = new Date().toISOString().split('T')[0];
  const moonPhase = useMemo(() => getMoonPhaseData(), []);

  // Deterministic daily cosmic lucky elements based on sign and date
  const luckyElements = useMemo(() => {
    const seed = today.split('-').reduce((acc, part) => acc + parseInt(part, 10), 0) + userSign.name.length;
    const colors = ['Deep Azure', 'Celestial Gold', 'Rose Quartz', 'Amethyst Violet', 'Emerald Sea', 'Obsidian Radiance', 'Solar Amber'];
    const crystals = ['Lapis Lazuli', 'Moonstone', 'Labradorite', 'Citrine', 'Clear Quartz', 'Black Tourmaline', 'Carnelian'];
    const luckyNum = (seed % 12) + 1;
    const color = colors[seed % colors.length];
    const crystal = crystals[seed % crystals.length];
    const powerHour = `${((seed * 3) % 12) || 12}:00 ${(seed % 2 === 0) ? 'PM' : 'AM'}`;
    return { luckyNum, color, crystal, powerHour };
  }, [today, userSign.name]);

  // --- Data Fetching Callbacks ---
  const fetchHoroscope = useCallback(async () => {
    setIsHoroscopeLoading(true);
    try {
      const reading = await getDailyHoroscope(userSign.name);
      setHoroscope(reading);
      addXp(XP_VALUES.viewDailyHoroscope, "Viewed daily horoscope", 'viewDailyHoroscope');
      const newReading: StoredHoroscope = { horoscope: reading, date: today };
      localStorage.setItem('dailyHoroscope', JSON.stringify(newReading));
    } catch (e) {
      console.error(e);
      setHoroscope("The stars are aligning. Trust your inner compass today.");
    } finally {
      setIsHoroscopeLoading(false);
    }
  }, [userSign.name, today, addXp]);

  const fetchTarot = useCallback(async () => {
    setIsTarotLoading(true);
    try {
      const randomCard = TAROT_DATA[Math.floor(Math.random() * TAROT_DATA.length)];
      setTarotCard(randomCard);
      addXp(XP_VALUES.dailyTarotDraw, "Drew daily tarot", 'dailyTarotDraw');

      const prompt = `I am a ${userSign.name}. Today, I drew the **${randomCard.name}** tarot card. Its general meaning is: "${randomCard.description}". Please provide a short, mystical, and uplifting interpretation of what this card might mean for me today. Use markdown for formatting.`;
      const reading = await getGenerativeContent(prompt, 'tarotExplanation', randomCard.name);
      setTarotInterpretation(reading);
      
      const newReading: StoredTarotReading = { cardName: randomCard.name, interpretation: reading, date: today };
      localStorage.setItem('dailyTarot', JSON.stringify(newReading));
    } catch (e) {
      console.error(e);
      setTarotInterpretation("The sacred cards suggest patience and deep intuitive alignment today.");
    } finally {
      setIsTarotLoading(false);
    }
  }, [userSign.name, today, addXp]);

  // --- useEffect to load data on mount ---
  useEffect(() => {
    // Check for stored horoscope
    const storedHoroscopeData = localStorage.getItem('dailyHoroscope');
    if (storedHoroscopeData) {
      try {
        const reading: StoredHoroscope = JSON.parse(storedHoroscopeData);
        if (reading.date === today) {
          setHoroscope(reading.horoscope);
          setIsHoroscopeLoading(false);
        } else {
          fetchHoroscope();
        }
      } catch {
        fetchHoroscope();
      }
    } else {
      fetchHoroscope();
    }

    // Check for stored tarot
    const storedTarotData = localStorage.getItem('dailyTarot');
    if (storedTarotData) {
      try {
        const reading: StoredTarotReading = JSON.parse(storedTarotData);
        if (reading.date === today) {
          const card = TAROT_DATA.find(c => c.name === reading.cardName);
          if (card) {
            setTarotCard(card);
            setTarotInterpretation(reading.interpretation);
          }
          setIsTarotLoading(false);
        } else {
          fetchTarot();
        }
      } catch {
        fetchTarot();
      }
    } else {
      fetchTarot();
    }
  }, [fetchHoroscope, fetchTarot, today]);

  // Effect to generate the synthesized focus once horoscope and tarot are loaded
  useEffect(() => {
    if (!isHoroscopeLoading && !isTarotLoading && horoscope && tarotCard && !focus) {
      const getFocus = async () => {
        setIsFocusLoading(true);
        try {
          const tarotInfo = `${tarotCard.name}: ${tarotCard.description}`;
          const focusText = await getSynthesizedFocus(horoscope, tarotInfo, userSign.name);
          setFocus(focusText);
        } catch(e) {
          console.error("Focus synthesis failed:", e);
          setFocus("Anchor into deliberate stillness and trust your inner light.");
        } finally {
          setIsFocusLoading(false);
        }
      };
      getFocus();
    }

    if ((!isHoroscopeLoading && !horoscope) || (!isTarotLoading && !tarotCard)) {
      setIsFocusLoading(false);
    }
  }, [isHoroscopeLoading, isTarotLoading, horoscope, tarotCard, userSign.name, focus]);

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Featured Realm Banner: The Orrery Starlight Trail & Cosmic Quests */}
      <div 
        onClick={() => onNavigate('gameBoard')}
        className="bg-gradient-to-r from-indigo-900 via-purple-900 to-slate-900 text-white p-4 sm:p-5 rounded-2xl border border-indigo-500/40 shadow-xl cursor-pointer hover:border-indigo-400/80 transition-all flex flex-col sm:flex-row items-center justify-between gap-4 group"
      >
        <div className="flex items-center gap-3.5 text-center sm:text-left">
          <div className="w-12 h-12 rounded-2xl bg-indigo-600/30 border border-indigo-400 flex items-center justify-center text-2xl shadow-lg shadow-indigo-500/30 group-hover:scale-105 transition-transform flex-shrink-0">
            🎲
          </div>
          <div>
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
                Live Tabletop Multiplayer
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            </div>
            <h3 className="text-base sm:text-lg font-black text-white">
              The Orrery Starlight Trail & Cosmic Quests
            </h3>
            <p className="text-xs text-slate-300 line-clamp-1">
              Watch Google player avatars advance in real time as they complete YouTube ARG episodic quests!
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            onClick={(e) => { e.stopPropagation(); onNavigate('cosmicQuests'); }}
            className="px-3.5 py-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-xl text-xs font-semibold transition-colors"
          >
            Quests
          </button>
          <button
            onClick={() => onNavigate('gameBoard')}
            className="px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold rounded-xl text-xs shadow-md transition-all flex items-center gap-1.5"
          >
            <span>Open Game Board</span>
            <span>&rarr;</span>
          </button>
        </div>
      </div>

      {/* Welcome Header */}
      <header className="text-center py-2">
        <h2 className="text-3xl sm:text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 mb-1">
          Your Cosmic Briefing, {user.name}
        </h2>
        <div className="flex items-center justify-center gap-2 text-xs sm:text-sm text-slate-500 font-medium">
          <span>{userSign.name}</span>
          <span aria-hidden="true">·</span>
          <span>{new Date().toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
          <span aria-hidden="true">·</span>
          <span>Sun in {userSign.name}</span>
        </div>
      </header>

      {/* Real-time Celestial Weather & Transits Barometer */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-white/80 backdrop-blur-sm border border-slate-200/80 rounded-xl p-3.5 shadow-sm">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Lunar Phase</p>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-2xl">{moonPhase.icon}</span>
            <div>
              <p className="text-sm font-bold text-slate-800 leading-tight">{moonPhase.name}</p>
              <p className="text-xs text-slate-500">{moonPhase.illumination}% Illuminated</p>
            </div>
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-sm border border-slate-200/80 rounded-xl p-3.5 shadow-sm">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Harmonizing Color</p>
          <div className="flex items-center gap-2 mt-1">
            <span className="w-5 h-5 rounded-full bg-gradient-to-br from-indigo-500 to-pink-500 shadow-sm"></span>
            <div>
              <p className="text-sm font-bold text-slate-800 leading-tight">{luckyElements.color}</p>
              <p className="text-xs text-slate-500">Resonant Aura</p>
            </div>
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-sm border border-slate-200/80 rounded-xl p-3.5 shadow-sm">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Power Crystal</p>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-xl">💎</span>
            <div>
              <p className="text-sm font-bold text-slate-800 leading-tight">{luckyElements.crystal}</p>
              <p className="text-xs text-slate-500">Grounding Energy</p>
            </div>
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-sm border border-slate-200/80 rounded-xl p-3.5 shadow-sm">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Cosmic Number & Hour</p>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-xl">✨</span>
            <div>
              <p className="text-sm font-bold text-slate-800 leading-tight">Key #{luckyElements.luckyNum}</p>
              <p className="text-xs text-slate-500">Peak at {luckyElements.powerHour}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Transmedia Event: Cosmic Quests · Chronicles of the 6 Sentinels */}
      <div 
        onClick={() => onNavigate('cosmicQuests')}
        className="cursor-pointer group relative overflow-hidden rounded-2xl bg-gradient-to-r from-amber-950/80 via-slate-900 to-purple-950/80 border-2 border-amber-500/40 p-5 shadow-xl hover:shadow-amber-500/20 transition-all hover:scale-[1.01]"
      >
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-600 flex items-center justify-center text-3xl shadow-lg shadow-amber-500/30 flex-shrink-0 group-hover:rotate-12 transition-transform">
              ⚙️
            </div>
            <div>
              <div className="flex items-center gap-2 justify-center sm:justify-start">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-red-600 text-white animate-pulse">
                  NEW YOUTUBE EVENT
                </span>
                <span className="text-xs font-semibold text-amber-300">
                  Episode 1 Live Now
                </span>
              </div>
              <h3 className="text-lg font-black text-white mt-1 group-hover:text-amber-300 transition-colors">
                Cosmic Quests: The Broken Chronometer
              </h3>
              <p className="text-xs text-slate-300 mt-0.5">
                Join Durnin & the 6 Sentinels! Watch the transmission on YouTube and solve the Keystone Rune puzzle in full screen.
              </p>
            </div>
          </div>
          <button className="flex-shrink-0 px-4 py-2.5 bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 font-black rounded-xl text-xs uppercase tracking-wider shadow-md group-hover:from-amber-300 group-hover:to-orange-400 transition-all flex items-center gap-1.5">
            <span>Launch Quest</span>
            <span>&rarr;</span>
          </button>
        </div>
      </div>

      {/* Today's Cosmic Focus */}
      <Section 
        title="Today's Cosmic Focus" 
        icon={CompassIcon}
      >
        {isFocusLoading ? (
          <div className="flex items-center gap-2 text-slate-500 py-3">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-indigo-600"></div>
            <span className="text-sm">Synthesizing cosmic alignments...</span>
          </div>
        ) : (
          <div className="text-slate-700 prose prose-strong:text-indigo-900 leading-relaxed">
            <SimpleMarkdown text={focus} />
          </div>
        )}
      </Section>

      {/* Daily Horoscope */}
      <Section 
        title="Daily Horoscope" 
        icon={CalendarDaysIcon} 
        cta={
          <button 
            onClick={() => onNavigate('dailyHoroscope')} 
            className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 transition-colors flex items-center gap-1"
          >
            Deep Reading
            <span aria-hidden="true">&rarr;</span>
          </button>
        }
      >
        {isHoroscopeLoading ? (
          <div className="flex items-center gap-2 text-slate-500 py-3">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-indigo-600"></div>
            <span className="text-sm">Receiving transmission from the celestial sphere...</span>
          </div>
        ) : (
          <div className="text-slate-700 prose prose-strong:text-slate-900 leading-relaxed">
            <SimpleMarkdown text={horoscope} />
          </div>
        )}
      </Section>

      {/* Daily Tarot Card */}
      <Section 
        title="Daily Tarot Card" 
        icon={CardIcon}
        cta={
          <button 
            onClick={() => onNavigate('tarot')} 
            className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 transition-colors flex items-center gap-1"
          >
            Draw Spread
            <span aria-hidden="true">&rarr;</span>
          </button>
        }
      >
        {isTarotLoading ? (
          <div className="flex items-center gap-2 text-slate-500 py-3">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-indigo-600"></div>
            <span className="text-sm">Consulting the sacred deck...</span>
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
            {tarotCard && (
              <div 
                className="cursor-pointer group relative flex-shrink-0"
                onClick={() => {
                  cosmicAudio.playChime(639);
                  onNavigate('tarot');
                }}
                title="Inspect Tarot Card"
              >
                <img 
                  src={tarotCard.imageUrl} 
                  alt={tarotCard.name} 
                  className="w-24 sm:w-28 rounded-xl shadow-md border border-slate-200 group-hover:scale-105 group-hover:shadow-lg transition-transform duration-300" 
                />
                <span className="absolute bottom-1 right-1 bg-black/60 text-[10px] text-white px-1.5 py-0.5 rounded backdrop-blur-xs">
                  Inspect
                </span>
              </div>
            )}
            <div className="flex-1 text-center sm:text-left">
              <h4 className="font-bold text-lg text-slate-800 mb-1">{tarotCard?.name}</h4>
              <p className="text-xs text-indigo-600 font-medium mb-2">{tarotCard?.description}</p>
              <div className="text-slate-700 text-sm leading-relaxed prose prose-strong:text-slate-900">
                <SimpleMarkdown text={tarotInterpretation} />
              </div>
            </div>
          </div>
        )}
      </Section>

      {/* Daily Quests */}
      <Section 
        title="Daily Quests & XP" 
        icon={QuestsIcon}
        cta={
          <button 
            onClick={() => onNavigate('dailyQuests')} 
            className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 transition-colors flex items-center gap-1"
          >
            All Quests
            <span aria-hidden="true">&rarr;</span>
          </button>
        }
      >
        {user.dailyQuests.length > 0 ? (
          <ul className="space-y-2.5">
            {user.dailyQuests.map(quest => (
              <li 
                key={quest.id} 
                className={`flex items-center gap-3 p-3 rounded-xl border transition-colors ${
                  quest.completed 
                    ? 'bg-emerald-50/60 border-emerald-200/70 text-slate-600' 
                    : 'bg-slate-50/80 border-slate-200/80 hover:bg-slate-100/80 text-slate-800'
                }`}
              >
                {quest.completed ? (
                  <CheckCircleIcon className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                ) : (
                  <div className="w-5 h-5 rounded-full border-2 border-slate-300 bg-white flex-shrink-0" />
                )}
                <p className={`flex-1 text-sm font-medium ${quest.completed ? 'line-through text-slate-400' : ''}`}>
                  {quest.description}
                </p>
                <span className={`text-xs font-mono font-bold ${quest.completed ? 'text-emerald-700' : 'text-indigo-600'}`}>
                  +{quest.xp} XP
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-slate-500">No quests recorded today. Your cosmic journey awaits!</p>
        )}
      </Section>
    </div>
  );
};

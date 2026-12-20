import React from 'react';
import type { ZodiacSign, FeatureView } from '../types';
import { SignBanner } from './SignBanner';
import { InformationCircleIcon } from './icons/InformationCircleIcon';
import { ChatBubbleIcon } from './icons/ChatBubbleIcon';
import { UserGroupIcon } from './icons/UserGroupIcon';
import { CardIcon } from './icons/CardIcon';
import { BookOpenIcon } from './icons/BookOpenIcon';
import { UserCircleIcon } from './icons/UserCircleIcon';
import { PencilIcon } from './icons/PencilIcon';
import { RocketIcon } from './icons/RocketIcon';
import { GraduationCapIcon } from './icons/GraduationCapIcon';
import { MoonIcon } from './icons/MoonIcon';
import { CogIcon } from './icons/CogIcon';
import { ChevronDoubleLeftIcon } from './icons/ChevronDoubleLeftIcon';
import { ChevronDoubleRightIcon } from './icons/ChevronDoubleRightIcon';
import { ChartPieIcon } from './icons/ChartPieIcon';
import { CalendarDaysIcon } from './icons/CalendarDaysIcon';
import { PaintBrushIcon } from './icons/PaintBrushIcon';
import { PlayCircleIcon } from './icons/PlayCircleIcon';
import { OracleSphereIcon } from './icons/OracleSphereIcon';
import { RuneIcon } from './icons/RuneIcon';
import { CalculatorIcon } from './icons/CalculatorIcon';
import { QuestsIcon } from './icons/QuestsIcon';
import { SynastryIcon } from './icons/SynastryIcon';
import { AuraIcon } from './icons/AuraIcon';
import { SunIcon } from './icons/SunIcon';
import { Squares2X2Icon } from './icons/Squares2X2Icon';

interface SidebarProps {
  sign: ZodiacSign;
  activeFeature: FeatureView;
  onNavigate: (feature: FeatureView) => void;
  isCollapsed: boolean;
  onToggle: () => void;
  isMobileDrawer?: boolean;
}

const features: { id: FeatureView; label: string; icon: React.FC<React.SVGProps<SVGSVGElement>> }[] = [
    // Core Astrology
    { id: 'today', label: "Today's Briefing", icon: SunIcon },
    { id: 'gameBoard', label: 'Adventure Board (D&D)', icon: Squares2X2Icon },
    { id: 'cosmicQuests', label: 'Cosmic Quests (YouTube)', icon: PlayCircleIcon },
    { id: 'dailyQuests', label: 'Daily Quests', icon: QuestsIcon },
    { id: 'detail', label: 'Sign Details', icon: InformationCircleIcon },
    { id: 'natalChart', label: 'Natal Chart', icon: ChartPieIcon },
    { id: 'dailyHoroscope', label: 'Daily Horoscope', icon: CalendarDaysIcon },
    { id: 'chat', label: 'Cosmic Guide', icon: ChatBubbleIcon },
    { id: 'compatibility', label: 'Love Compatibility', icon: UserGroupIcon },
    { id: 'synastryChart', label: 'Synastry Chart', icon: SynastryIcon },
    { id: 'numerology', label: 'Numerology', icon: CalculatorIcon },
    // Creative & Divination
    { id: 'auraReading', label: 'Aura Reader', icon: AuraIcon },
    { id: 'oracleSphere', label: 'Oracle Sphere', icon: OracleSphereIcon },
    { id: 'tarot', label: 'Daily Tarot', icon: CardIcon },
    { id: 'runeCasting', label: 'Rune Casting', icon: RuneIcon },
    { id: 'tarotSchool', label: 'Tarot School', icon: GraduationCapIcon },
    { id: 'cosmicCanvas', label: 'Cosmic Canvas', icon: PaintBrushIcon },
    { id: 'videoOracle', label: 'Video Oracle', icon: PlayCircleIcon },
    { id: 'voyage', label: 'Cosmic Voyage', icon: RocketIcon },
    // Personal Tools
    { id: 'dreamJournal', label: 'Dream Journal', icon: MoonIcon },
    { id: 'notes', label: 'My Notes', icon: PencilIcon },
    // App & Learning
    { id: 'encyclopedia', label: 'Encyclopedia', icon: BookOpenIcon },
    { id: 'profile', label: 'My Profile', icon: UserCircleIcon },
    { id: 'cosmicFriends', label: 'Cosmic Friends', icon: UserGroupIcon },
    { id: 'settings', label: 'Settings & Privacy', icon: CogIcon },
    { id: 'aboutDeveloper', label: 'JINCX IO Apps', icon: Squares2X2Icon },
];

// Enhanced color mapping with gradient classes
const featureColors: Record<FeatureView, { text: string, hoverText: string, activeGradient: string, border: string }> = {
    today: { text: 'text-orange-400', hoverText: 'group-hover:text-orange-300', activeGradient: 'from-orange-500/20', border: 'bg-orange-500' },
    gameBoard: { text: 'text-emerald-400', hoverText: 'group-hover:text-emerald-300', activeGradient: 'from-emerald-500/20', border: 'bg-emerald-500' },
    cosmicQuests: { text: 'text-amber-400', hoverText: 'group-hover:text-amber-300', activeGradient: 'from-amber-500/20', border: 'bg-amber-500' },
    dailyQuests: { text: 'text-yellow-400', hoverText: 'group-hover:text-yellow-300', activeGradient: 'from-yellow-500/20', border: 'bg-yellow-500' },
    detail: { text: 'text-violet-400', hoverText: 'group-hover:text-violet-300', activeGradient: 'from-violet-500/20', border: 'bg-violet-500' },
    natalChart: { text: 'text-cyan-400', hoverText: 'group-hover:text-cyan-300', activeGradient: 'from-cyan-500/20', border: 'bg-cyan-500' },
    dailyHoroscope: { text: 'text-lime-400', hoverText: 'group-hover:text-lime-300', activeGradient: 'from-lime-500/20', border: 'bg-lime-500' },
    chat: { text: 'text-teal-400', hoverText: 'group-hover:text-teal-300', activeGradient: 'from-teal-500/20', border: 'bg-teal-500' },
    compatibility: { text: 'text-rose-400', hoverText: 'group-hover:text-rose-300', activeGradient: 'from-rose-500/20', border: 'bg-rose-500' },
    synastryChart: { text: 'text-purple-400', hoverText: 'group-hover:text-purple-300', activeGradient: 'from-purple-500/20', border: 'bg-purple-500' },
    numerology: { text: 'text-green-400', hoverText: 'group-hover:text-green-300', activeGradient: 'from-green-500/20', border: 'bg-green-500' },
    auraReading: { text: 'text-pink-400', hoverText: 'group-hover:text-pink-300', activeGradient: 'from-pink-500/20', border: 'bg-pink-500' },
    oracleSphere: { text: 'text-fuchsia-400', hoverText: 'group-hover:text-fuchsia-300', activeGradient: 'from-fuchsia-500/20', border: 'bg-fuchsia-500' },
    tarot: { text: 'text-amber-400', hoverText: 'group-hover:text-amber-300', activeGradient: 'from-amber-500/20', border: 'bg-amber-500' },
    runeCasting: { text: 'text-zinc-400', hoverText: 'group-hover:text-zinc-300', activeGradient: 'from-zinc-500/20', border: 'bg-zinc-500' },
    tarotSchool: { text: 'text-emerald-400', hoverText: 'group-hover:text-emerald-300', activeGradient: 'from-emerald-500/20', border: 'bg-emerald-500' },
    cosmicCanvas: { text: 'text-orange-400', hoverText: 'group-hover:text-orange-300', activeGradient: 'from-orange-500/20', border: 'bg-orange-500' },
    videoOracle: { text: 'text-red-400', hoverText: 'group-hover:text-red-300', activeGradient: 'from-red-500/20', border: 'bg-red-500' },
    voyage: { text: 'text-sky-400', hoverText: 'group-hover:text-sky-300', activeGradient: 'from-sky-500/20', border: 'bg-sky-500' },
    dreamJournal: { text: 'text-blue-400', hoverText: 'group-hover:text-blue-300', activeGradient: 'from-blue-500/20', border: 'bg-blue-500' },
    notes: { text: 'text-slate-400', hoverText: 'group-hover:text-slate-300', activeGradient: 'from-slate-500/20', border: 'bg-slate-500' },
    encyclopedia: { text: 'text-indigo-400', hoverText: 'group-hover:text-indigo-300', activeGradient: 'from-indigo-500/20', border: 'bg-indigo-500' },
    profile: { text: 'text-sky-400', hoverText: 'group-hover:text-sky-300', activeGradient: 'from-sky-500/20', border: 'bg-sky-500' },
    cosmicFriends: { text: 'text-pink-400', hoverText: 'group-hover:text-pink-300', activeGradient: 'from-pink-500/20', border: 'bg-pink-500' },
    settings: { text: 'text-gray-400', hoverText: 'group-hover:text-gray-300', activeGradient: 'from-gray-500/20', border: 'bg-gray-500' },
    aboutDeveloper: { text: 'text-blue-400', hoverText: 'group-hover:text-blue-300', activeGradient: 'from-blue-500/20', border: 'bg-blue-500' },
};

export const Sidebar: React.FC<SidebarProps> = ({ sign, activeFeature, onNavigate, isCollapsed, onToggle, isMobileDrawer = false }) => {
  return (
    <aside className={`relative flex flex-col transition-all duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] border-r border-white/5 shadow-2xl z-40 h-full ${isCollapsed ? 'w-20' : 'w-72'}`}>
      {/* Sentient Background */}
      <div className="absolute inset-0 bg-slate-900/95 backdrop-blur-xl z-0"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-indigo-950/20 to-slate-900 z-0 pointer-events-none"></div>
      
      {/* Content Container */}
      <div className="relative z-10 flex flex-col h-full">
          <div className="border-b border-white/5">
            <SignBanner sign={sign} isCollapsed={isCollapsed} />
            <div className="px-3 pt-2 pb-3">
              <button
                onClick={onToggle}
                className={`w-full flex items-center p-2 rounded-lg text-slate-400 hover:text-white transition-all duration-300 hover:bg-white/5 group border border-transparent hover:border-white/10 ${isCollapsed ? 'justify-center' : 'justify-between'}`}
                aria-label={isMobileDrawer ? "Close navigation menu" : (isCollapsed ? "Expand sidebar" : "Collapse sidebar")}
              >
                {!isCollapsed && (
                  <span className="text-xs font-medium uppercase tracking-widest pl-2">
                    {isMobileDrawer ? 'Close Menu' : 'Navigation'}
                  </span>
                )}
                {isMobileDrawer ? (
                  <span className="text-lg leading-none px-1">&times;</span>
                ) : (
                  <div className={`transition-transform duration-500 ${isCollapsed ? '' : 'rotate-180'}`}>
                    {isCollapsed ? <ChevronDoubleRightIcon className="w-5 h-5" /> : <ChevronDoubleLeftIcon className="w-5 h-5" />}
                  </div>
                )}
              </button>
            </div>
          </div>
          
          <nav className="flex-1 px-3 py-4 space-y-1 custom-scrollbar overflow-y-auto pb-20">
            {features.map((feature) => {
              const Icon = feature.icon;
              const isActive = activeFeature === feature.id;
              const colors = featureColors[feature.id] || {
                text: 'text-indigo-400',
                hoverText: 'group-hover:text-indigo-300',
                activeGradient: 'from-indigo-500/20',
                border: 'bg-indigo-500',
              };

              return (
                <button
                  key={feature.id}
                  onClick={() => onNavigate(feature.id)}
                  className={`group relative w-full flex items-center p-3 rounded-xl transition-all duration-300 overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                    isActive
                      ? `text-white shadow-lg`
                      : `text-slate-400 hover:bg-white/5`
                  } ${isCollapsed ? 'justify-center' : 'gap-4'}`}
                >
                  {/* Active State Background Gradient */}
                  {isActive && (
                      <div className={`absolute inset-0 bg-gradient-to-r ${colors.activeGradient} to-transparent opacity-100 transition-opacity duration-500`}></div>
                  )}
                  
                  {/* Hover State Background Glow (subtle) */}
                  <div className={`absolute inset-0 bg-gradient-to-r from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>

                  {/* Active Indicator Bar */}
                  <div className={`absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 rounded-r-full transition-all duration-300 ${isActive ? colors.border : 'bg-transparent'} ${isActive ? 'opacity-100' : 'opacity-0'}`}></div>

                  {/* Icon */}
                  <div className={`relative z-10 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 ${isActive ? colors.text : 'group-hover:text-slate-200'}`}>
                    <Icon className="w-6 h-6 flex-shrink-0" />
                  </div>

                  {/* Label */}
                  {!isCollapsed && (
                    <span className={`relative z-10 whitespace-nowrap font-medium transition-colors duration-300 ${isActive ? 'text-white' : 'group-hover:text-white'}`}>
                      {feature.label}
                    </span>
                  )}

                  {/* Sentient Orb (Active Only) */}
                  {isActive && !isCollapsed && (
                      <div className={`absolute right-4 w-2 h-2 rounded-full ${colors.border} blur-[2px] animate-pulse`}></div>
                  )}

                  {/* Tooltip for Collapsed State */}
                  {isCollapsed && (
                    <span className="sidebar-tooltip fixed left-20 ml-2 px-3 py-2 bg-slate-900/90 backdrop-blur-md border border-white/10 text-white text-xs font-medium rounded-lg shadow-xl whitespace-nowrap z-50 pointer-events-none">
                      {feature.label}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
      </div>
    </aside>
  );
};
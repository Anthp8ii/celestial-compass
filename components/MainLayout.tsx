import React from 'react';
import type { ZodiacSign, FeatureView } from '../types';
import { Sidebar } from './Sidebar';

interface MainLayoutProps {
  sign: ZodiacSign;
  activeFeature: FeatureView;
  onNavigate: (feature: FeatureView) => void;
  children: React.ReactNode;
  isSidebarCollapsed: boolean;
  onToggleSidebar: () => void;
  isMobileMenuOpen: boolean;
  onCloseMobileMenu: () => void;
  onOpenMobileMenu: () => void;
}

const MOBILE_QUICK_NAV: { id: FeatureView; label: string; emoji: string }[] = [
  { id: 'today', label: 'Today', emoji: '☀️' },
  { id: 'dailyHoroscope', label: 'Horoscope', emoji: '✨' },
  { id: 'tarot', label: 'Tarot', emoji: '🃏' },
  { id: 'chat', label: 'Guide', emoji: '🔮' },
];

export const MainLayout: React.FC<MainLayoutProps> = ({
  sign,
  activeFeature,
  onNavigate,
  children,
  isSidebarCollapsed,
  onToggleSidebar,
  isMobileMenuOpen,
  onCloseMobileMenu,
  onOpenMobileMenu,
}) => {
  const handleMobileNavigate = (feature: FeatureView) => {
    onNavigate(feature);
    onCloseMobileMenu();
  };

  return (
    <div className="flex h-[calc(100vh-64px)] overflow-hidden relative">
      {/* Desktop Persistent Sidebar */}
      <div className="hidden lg:flex">
        <Sidebar
          sign={sign}
          activeFeature={activeFeature}
          onNavigate={onNavigate}
          isCollapsed={isSidebarCollapsed}
          onToggle={onToggleSidebar}
        />
      </div>

      {/* Mobile Slide-Over Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm transition-opacity"
            onClick={onCloseMobileMenu}
            aria-hidden="true"
          />
          <div className="relative z-10 flex h-full max-w-[85vw]">
            <Sidebar
              sign={sign}
              activeFeature={activeFeature}
              onNavigate={handleMobileNavigate}
              isCollapsed={false}
              onToggle={onCloseMobileMenu}
              isMobileDrawer
            />
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 overflow-y-auto overflow-x-hidden custom-scrollbar p-3 sm:p-6 lg:p-8 pb-28 lg:pb-16 bg-gradient-to-b from-slate-100 via-slate-50 to-slate-100 text-slate-800">
        <div className="max-w-6xl xl:max-w-7xl mx-auto">
          {children}
        </div>
      </div>

      {/* Mobile Bottom Quick-Nav Bar (reduces clutter on small screens) */}
      <nav
        aria-label="Quick navigation"
        className="lg:hidden fixed bottom-7 left-0 right-0 z-40 bg-slate-900/95 backdrop-blur-lg border-t border-white/10 px-2 py-1.5 flex items-center justify-around shadow-2xl"
      >
        {MOBILE_QUICK_NAV.map((item) => {
          const active = activeFeature === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleMobileNavigate(item.id)}
              className={`flex flex-col items-center justify-center px-2.5 py-1 rounded-xl text-[11px] font-medium transition-colors ${
                active
                  ? 'text-indigo-300 bg-indigo-500/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <span className="text-base leading-none mb-0.5">{item.emoji}</span>
              <span>{item.label}</span>
            </button>
          );
        })}
        <button
          onClick={onOpenMobileMenu}
          className="flex flex-col items-center justify-center px-2.5 py-1 rounded-xl text-[11px] font-medium text-slate-400 hover:text-white transition-colors"
          aria-label="Open all features menu"
        >
          <span className="text-base leading-none mb-0.5">☰</span>
          <span>More</span>
        </button>
      </nav>
    </div>
  );
};

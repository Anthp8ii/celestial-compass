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
}

export const MainLayout: React.FC<MainLayoutProps> = ({ sign, activeFeature, onNavigate, children, isSidebarCollapsed, onToggleSidebar }) => {
  return (
    <div className="flex h-[calc(100vh-64px)] overflow-hidden">
      <Sidebar 
        sign={sign} 
        activeFeature={activeFeature} 
        onNavigate={onNavigate} 
        isCollapsed={isSidebarCollapsed}
        onToggle={onToggleSidebar}
      />
      <div className="flex-1 min-w-0 overflow-y-auto custom-scrollbar p-4 sm:p-8 pb-16 bg-gradient-to-b from-slate-100 via-slate-50 to-slate-100 text-slate-800">
        <div className="max-w-6xl mx-auto">
          {children}
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import type { ZodiacSign } from '../types';
import { Constellation } from './Constellation';
import { ZodiacSymbol3D } from './ZodiacSymbol3D';
import { useUser } from '../contexts/UserContext';

interface SignBannerProps {
  sign: ZodiacSign;
  isCollapsed: boolean;
}

export const SignBanner: React.FC<SignBannerProps> = ({ sign, isCollapsed }) => {
    const { user } = useUser();

    if (isCollapsed) {
        return (
            <div className="p-3 flex flex-col items-center gap-2 bg-slate-900/50 backdrop-blur-sm">
                 <ZodiacSymbol3D symbol={sign.interpretations[0].symbol} animationType={user.animation} className="text-4xl text-violet-400 drop-shadow-[0_0_10px_rgba(167,139,250,0.5)]" />
                 <p className="font-bold text-xs text-slate-300 uppercase tracking-widest">{sign.name.substring(0, 3)}</p>
            </div>
        )
    }

    return (
        <div className="relative p-6 overflow-hidden group">
            {/* Sentient Background Layers */}
            <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950"></div>
            <div className="absolute inset-0 opacity-30 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-violet-500/20 via-transparent to-transparent"></div>
            
            {/* Animated Constellation Background */}
            <div className="absolute -right-4 -top-4 w-40 h-40 opacity-10 text-white group-hover:opacity-20 transition-opacity duration-700 animate-pulse-slow">
                <Constellation stars={sign.stars} lines={sign.lines} />
            </div>

            <div className="relative flex items-center gap-5 z-10">
              <div className="relative">
                  <div className="absolute inset-0 bg-violet-500/20 rounded-full blur-xl animate-pulse"></div>
                  <ZodiacSymbol3D symbol={sign.interpretations[0].symbol} animationType={user.animation} className="text-6xl text-violet-300 drop-shadow-lg relative z-10" />
              </div>
              
              <div>
                <p className="text-xs font-medium text-indigo-300 uppercase tracking-widest mb-1">Cosmic Blueprint</p>
                <h2 className="text-3xl font-bold text-white tracking-tight leading-none bg-clip-text text-transparent bg-gradient-to-r from-white via-violet-200 to-indigo-200">
                  {sign.name}
                </h2>
                <div className="h-0.5 w-12 bg-gradient-to-r from-violet-500 to-transparent mt-2 rounded-full"></div>
              </div>
            </div>
        </div>
    );
}
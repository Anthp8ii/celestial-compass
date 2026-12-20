import React, { useState } from 'react';
import type { ZodiacSign } from '../types';
import { ZODIAC_DATA } from '../constants';
import { ZodiacSymbol3D } from './ZodiacSymbol3D';
import { useUser } from '../contexts/UserContext';

interface ZodiacSignGridProps {
    onSignSelect: (sign: ZodiacSign) => void;
}

const getElementStyles = (element: string) => {
    const el = element.toLowerCase();
    if (el.includes('fire')) {
        return {
            gradient: 'from-orange-500/20 via-red-500/10 to-transparent',
            border: 'group-hover:border-orange-500/50',
            shadow: 'group-hover:shadow-orange-500/20',
            text: 'text-orange-200',
            glow: 'bg-orange-500'
        };
    }
    if (el.includes('earth')) {
        return {
            gradient: 'from-emerald-500/20 via-green-500/10 to-transparent',
            border: 'group-hover:border-emerald-500/50',
            shadow: 'group-hover:shadow-emerald-500/20',
            text: 'text-emerald-200',
            glow: 'bg-emerald-500'
        };
    }
    if (el.includes('air')) {
        return {
            gradient: 'from-sky-500/20 via-indigo-500/10 to-transparent',
            border: 'group-hover:border-sky-500/50',
            shadow: 'group-hover:shadow-sky-500/20',
            text: 'text-sky-200',
            glow: 'bg-sky-500'
        };
    }
    if (el.includes('water')) {
        return {
            gradient: 'from-blue-500/20 via-violet-500/10 to-transparent',
            border: 'group-hover:border-blue-500/50',
            shadow: 'group-hover:shadow-blue-500/20',
            text: 'text-blue-200',
            glow: 'bg-blue-500'
        };
    }
    return {
        gradient: 'from-slate-500/20 via-gray-500/10 to-transparent',
        border: 'group-hover:border-slate-400',
        shadow: 'group-hover:shadow-slate-500/20',
        text: 'text-slate-200',
        glow: 'bg-slate-500'
    };
};

export const ZodiacSignGrid: React.FC<ZodiacSignGridProps> = ({ onSignSelect }) => {
    const { user } = useUser();
    const [hoveredSign, setHoveredSign] = useState<string | null>(null);

    return (
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 perspective-1000">
            {ZODIAC_DATA.map((sign, index) => {
                const element = sign.interpretations[0].element;
                const styles = getElementStyles(element);
                const isHovered = hoveredSign === sign.name;

                return (
                    <button
                        key={sign.name}
                        onClick={() => onSignSelect(sign)}
                        onMouseEnter={() => setHoveredSign(sign.name)}
                        onMouseLeave={() => setHoveredSign(null)}
                        className={`group relative flex flex-col items-center p-6 rounded-2xl border border-white/5 backdrop-blur-md transition-all duration-500 ease-out transform
                            ${styles.border} ${styles.shadow} hover:shadow-2xl hover:-translate-y-2 hover:scale-105
                            overflow-hidden bg-slate-900/40
                        `}
                        style={{
                            animation: `fadeInUp 0.5s ease-out forwards ${index * 0.05}s`,
                            opacity: 0, // Initial state for animation
                        }}
                    >
                        {/* Sentient Background Gradient */}
                        <div className={`absolute inset-0 bg-gradient-to-br ${styles.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                        
                        {/* Interactive Glow Orb */}
                        <div className={`absolute -top-10 -right-10 w-32 h-32 rounded-full ${styles.glow} blur-3xl opacity-0 group-hover:opacity-20 transition-all duration-700 group-hover:scale-150`}></div>

                        {/* Content Layer */}
                        <div className="relative z-10 flex flex-col items-center w-full">
                            <div className="mb-4 transform transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                                <ZodiacSymbol3D 
                                    symbol={sign.interpretations[0].symbol} 
                                    animationType={isHovered ? 'spin' : user.animation} 
                                    className={`text-5xl transition-colors duration-300 ${isHovered ? styles.text : 'text-slate-400'}`} 
                                />
                            </div>
                            
                            <h4 className={`text-xl font-bold tracking-wide transition-colors duration-300 ${isHovered ? 'text-white' : 'text-slate-300'}`}>
                                {sign.name}
                            </h4>
                            
                            <div className="h-px w-8 bg-slate-700 my-3 group-hover:w-16 group-hover:bg-white/30 transition-all duration-500"></div>
                            
                            <p className="text-xs uppercase tracking-wider font-medium text-slate-500 group-hover:text-slate-300 transition-colors">
                                {sign.dateRange}
                            </p>
                            
                            <div className={`mt-3 text-[10px] uppercase tracking-widest px-2 py-1 rounded-full border border-white/10 bg-black/20 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 text-slate-300`}>
                                {element}
                            </div>
                        </div>
                    </button>
                );
            })}
            <style>{`
                @keyframes fadeInUp {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .perspective-1000 {
                    perspective: 1000px;
                }
            `}</style>
        </div>
    );
};

import React from 'react';
import type { AnimationType } from '../types';

interface ZodiacSymbol3DProps {
  symbol: string;
  className?: string;
  animationType?: AnimationType;
}

export const ZodiacSymbol3D: React.FC<ZodiacSymbol3DProps> = ({ symbol, className, animationType = 'spin' }) => {
  const animationClass = animationType !== 'none' ? `animate-${animationType}` : '';

  return (
    <div className="zodiac-3d-container">
      <div className={`zodiac-3d-symbol ${animationClass} ${className}`}>
        <span className="zodiac-3d-symbol-inner">
          {symbol}
        </span>
      </div>
    </div>
  );
};


interface ZodiacAnimalSymbolProps {
  signName: string;
  className?: string;
  animationType?: AnimationType;
}

const SYMBOL_MAP: Record<string, string> = {
  'Aries': '🐏',
  'Taurus': '🐂',
  'Gemini': '👯',
  'Cancer': '🦀',
  'Leo': '🦁',
  'Virgo': '🌾',
  'Libra': '⚖️',
  'Scorpio': '🦂',
  'Sagittarius': '🏹',
  'Capricorn': '🐐',
  'Aquarius': '🏺',
  'Pisces': '🐠',
};

export const ZodiacAnimalSymbol: React.FC<ZodiacAnimalSymbolProps> = ({ signName, className, animationType = 'float' }) => {
  const symbol = SYMBOL_MAP[signName] || '<?> TBD';
  const animationClass = animationType !== 'none' ? `animate-${animationType}` : '';

  return (
    <div className="zodiac-3d-container">
      <div className={`zodiac-3d-symbol ${animationClass} ${className}`}>
        <span className="zodiac-3d-symbol-inner">
          {symbol}
        </span>
      </div>
    </div>
  );
};
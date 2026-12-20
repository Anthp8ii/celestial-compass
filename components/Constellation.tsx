import React from 'react';
import type { Star, ConstellationLine } from '../types';

interface ConstellationProps {
  stars: Star[];
  lines: ConstellationLine[];
}

export const Constellation: React.FC<ConstellationProps> = ({ stars, lines }) => {
  return (
    <div className="relative aspect-square w-full max-w-xs mx-auto p-4">
      <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="1.5" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        
        {/* Render lines */}
        <g>
          {lines.map((line, index) => {
            const [start, end] = line;
            return (
              <line
                key={`line-${index}`}
                x1={stars[start].x}
                y1={stars[start].y}
                x2={stars[end].x}
                y2={stars[end].y}
                stroke="rgba(20, 184, 166, 0.5)"
                strokeWidth="0.5"
                className="constellation-line"
              />
            );
          })}
        </g>
        
        {/* Render stars */}
        <g>
          {stars.map((star, index) => (
            <circle
              key={`star-${index}`}
              cx={star.x}
              cy={star.y}
              r="1.5"
              fill="white"
              className="constellation-star"
              style={{ filter: 'url(#glow)' }}
            />
          ))}
        </g>
      </svg>
      <style>{`
        @keyframes drawLine {
          from { stroke-dashoffset: 1; }
          to { stroke-dashoffset: 0; }
        }
        .constellation-line {
          stroke-dasharray: 1;
          stroke-dashoffset: 1;
          animation: drawLine 1s ease-out forwards;
          animation-delay: 0.2s;
        }

        @keyframes pulseStar {
          0%, 100% { transform: scale(1); opacity: 0.8; }
          50% { transform: scale(1.3); opacity: 1; }
        }
        .constellation-star {
          transform-origin: center;
          animation: pulseStar 4s infinite ease-in-out;
        }
        .constellation-star:nth-of-type(2n) {
          animation-delay: 1s;
        }
        .constellation-star:nth-of-type(3n) {
          animation-delay: 2s;
        }
      `}</style>
    </div>
  );
};
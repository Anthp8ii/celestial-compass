import React, { useState, useEffect } from 'react';

const CELESTIAL_SYMBOLS = [
  '♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓',
  '🪐', '✨', '🌙', '☀️', '🌌', '☄️', '💫', '⭐️', '⚫️'
];

interface CelestialObject {
  id: number;
  symbol: string;
  style: React.CSSProperties;
}

const generateCelestialObjects = (count: number): CelestialObject[] => {
  const objects: CelestialObject[] = [];
  for (let i = 0; i < count; i++) {
    objects.push({
      id: i,
      symbol: CELESTIAL_SYMBOLS[Math.floor(Math.random() * CELESTIAL_SYMBOLS.length)],
      style: {
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        fontSize: `${Math.random() * 20 + 12}px`,
        animationDuration: `${Math.random() * 20 + 15}s`,
        animationDelay: `-${Math.random() * 10}s`, // Negative delay starts animation partway through
        opacity: Math.random() * 0.5 + 0.3,
      },
    });
  }
  return objects;
};

// Generate objects once to prevent re-rendering on state change
const celestialObjects = generateCelestialObjects(40);

const handleInteraction = (e: React.MouseEvent<HTMLSpanElement>) => {
    const target = e.currentTarget;
    // Prevent re-triggering animation if already running
    if (target.classList.contains('interacted')) return;

    target.classList.add('interacted');
    setTimeout(() => {
        target.classList.remove('interacted');
    }, 500); // match animation duration
};

const loadingMessages = [
    "Connecting to the stars...",
    "Aligning the constellations...",
    "Reading the cosmic winds...",
    "Tuning into celestial frequencies...",
];

export const InteractiveLoader: React.FC = () => {
  const [message, setMessage] = useState(loadingMessages[0]);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
      const interval = setInterval(() => {
          setIsFading(true);
          setTimeout(() => {
              setMessage(prev => {
                  const currentIndex = loadingMessages.indexOf(prev);
                  const nextIndex = (currentIndex + 1) % loadingMessages.length;
                  return loadingMessages[nextIndex];
              });
              setIsFading(false);
          }, 500); // Duration of the fade-out transition
      }, 3000); // Time each message is displayed + transition time
      return () => clearInterval(interval);
  }, []);

  return (
    <div className="interactive-loader-container" aria-label="Loading interactive screen" role="alert" aria-busy="true">
      <div className="starfield stars-sm"></div>
      <div className="starfield stars-md"></div>
      <div className="starfield stars-lg"></div>
      <div className="celestial-objects">
        {celestialObjects.map(obj => (
          <span
            key={obj.id}
            className="celestial-object"
            style={obj.style}
            onClick={handleInteraction}
            aria-hidden="true"
          >
            {obj.symbol}
          </span>
        ))}
      </div>
      <div className="loader-text-container">
        <div className="inline-block animate-spin rounded-full h-10 w-10 border-b-2 border-amber-500"></div>
        <p className={`mt-4 text-amber-400 text-lg font-semibold transition-opacity duration-500 ${isFading ? 'opacity-0' : 'opacity-100'}`}>
            {message}
        </p>
        <p className="mt-2 text-slate-300 text-sm">Feel free to interact with the cosmos while you wait.</p>
      </div>
    </div>
  );
};
import React, { useState, useEffect, useRef } from 'react';
import type { SentinelCharacter } from '../types';
import { getCharacterImage, saveCharacterImage } from '../services/characterImageService';

interface CharacterPortraitProps {
  character: SentinelCharacter;
  size?: 'sm' | 'md' | 'lg' | 'full';
  isolated?: boolean; // Whether to crop/mask out the background and focus on the character
  allowUpload?: boolean; // Show upload button on hover/click
  className?: string;
}

const GLYPHS: Record<string, string> = {
  durnin: '⚙️',
  kaelum: '🐉',
  kynthia: '🔮',
  nara: '📖',
  valerius: '🔭',
  zephyrin: '🔨',
};

export const CharacterPortrait: React.FC<CharacterPortraitProps> = ({
  character,
  size = 'md',
  isolated = false,
  allowUpload = false,
  className = '',
}) => {
  const [currentSrc, setCurrentSrc] = useState<string>(() =>
    getCharacterImage(character.id, character.image)
  );
  const [imageError, setImageError] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleUpdate = (e: Event) => {
      const customEvent = e as CustomEvent<{ characterId: string }>;
      if (!customEvent.detail || customEvent.detail.characterId === character.id.toLowerCase()) {
        const updated = getCharacterImage(character.id, character.image);
        setCurrentSrc(updated);
        setImageError(false);
      }
    };

    window.addEventListener('sentinel-image-updated', handleUpdate);
    return () => window.removeEventListener('sentinel-image-updated', handleUpdate);
  }, [character.id, character.image]);

  const sizeClasses = {
    sm: 'w-12 h-12 text-sm',
    md: 'w-24 h-24 text-xl',
    lg: 'w-48 h-64 text-3xl',
    full: 'w-full aspect-[9/16] text-4xl',
  }[size];

  // Dynamic CSS Mask to isolate character from the background if requested
  const maskStyle: React.CSSProperties = isolated
    ? {
        WebkitMaskImage: 'radial-gradient(ellipse at 50% 35%, black 45%, rgba(0,0,0,0.6) 65%, transparent 88%)',
        maskImage: 'radial-gradient(ellipse at 50% 35%, black 45%, rgba(0,0,0,0.6) 65%, transparent 88%)',
      }
    : {};

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        if (result) {
          saveCharacterImage(character.id, result);
          setCurrentSrc(result);
          setImageError(false);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div
      className={`relative overflow-hidden rounded-2xl flex items-center justify-center transition-all group ${sizeClasses} ${className}`}
      style={{
        boxShadow: `0 0 25px ${character.themeColor}33`,
        border: `2px solid ${character.themeColor}55`,
      }}
    >
      {!imageError ? (
        <img
          src={currentSrc}
          alt={character.name}
          referrerPolicy="no-referrer"
          onError={() => {
            if (currentSrc !== character.image) {
              setCurrentSrc(character.image);
            } else {
              setImageError(true);
            }
          }}
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          style={maskStyle}
        />
      ) : (
        // Cinematic Procedural Silhouette Card when local file is loading
        <div
          className={`w-full h-full flex flex-col items-center justify-between p-4 bg-gradient-to-b ${character.fallbackGradient} relative text-white`}
        >
          {/* Background Ambient Glow */}
          <div
            className="absolute inset-0 opacity-40 mix-blend-screen pointer-events-none"
            style={{
              background: `radial-gradient(circle at 50% 40%, ${character.accentColor} 0%, transparent 70%)`,
            }}
          />

          {/* Top Element Tag */}
          <div className="z-10 flex justify-between w-full items-center">
            <span
              className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full text-white"
              style={{ backgroundColor: `${character.themeColor}99` }}
            >
              {character.element}
            </span>
            <span className="text-base">{GLYPHS[character.id] || '✦'}</span>
          </div>

          {/* Center Character Art Card */}
          <div className="z-10 flex flex-col items-center text-center my-auto">
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center text-3xl font-black text-white shadow-xl border-2"
              style={{
                borderColor: character.accentColor,
                backgroundColor: `${character.themeColor}44`,
                boxShadow: `0 0 20px ${character.accentColor}66`,
              }}
            >
              {GLYPHS[character.id] || character.name.charAt(0)}
            </div>
            <h4 className="font-extrabold text-white text-base mt-2 tracking-wide drop-shadow-md">
              {character.name}
            </h4>
            <p className="text-[11px] text-amber-200 font-medium line-clamp-1 max-w-[140px]">
              {character.title}
            </p>
          </div>

          {/* Bottom Quote Snippet */}
          <div className="z-10 w-full text-center border-t border-white/10 pt-2">
            <p className="text-[10px] text-slate-300 italic line-clamp-2">
              "{character.quote}"
            </p>
          </div>
        </div>
      )}

      {/* Upload Overlay if enabled */}
      {allowUpload && (
        <>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/*"
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white text-xs font-semibold gap-1 p-2 text-center backdrop-blur-xs cursor-pointer"
            title="Upload character image from your computer"
          >
            <span className="text-lg">📷</span>
            <span>Upload {character.name}.jpg</span>
          </button>
        </>
      )}

      {/* Corner Status Pill */}
      <div
        className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full shadow-sm"
        style={{ backgroundColor: character.accentColor }}
      />
    </div>
  );
};

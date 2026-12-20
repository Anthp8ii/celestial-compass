import React, { useState, useCallback, useEffect, useRef } from 'react';
import { useUser } from '../contexts/UserContext';
import { XP_VALUES } from '../services/gamificationService';
import { PlayCircleIcon } from './icons/PlayCircleIcon';
import { cosmicAudio } from '../services/audioService';

const presetIntentions = [
  'Deep inner peace & emotional sanctuary',
  'Courage to embark on a transformative journey',
  'Clarity and sovereign discernment in purpose',
  'Magnetic abundance and openhearted joy',
  'Release of outdated patterns and burdens',
];

export const VideoOracle: React.FC = () => {
  const { addXp } = useUser();
  const [prompt, setPrompt] = useState<string>('');
  const [isPlayingVisual, setIsPlayingVisual] = useState<boolean>(false);
  const [breathPhase, setBreathPhase] = useState<'Inhale...' | 'Hold...' | 'Exhale...'>('Inhale...');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  const startMeditation = useCallback(() => {
    if (!prompt.trim()) return;
    setIsPlayingVisual(true);
    addXp(XP_VALUES.generateOracleVideo, "Consulted the Video Oracle", 'generateOracleVideo');
    cosmicAudio.playChime(528);
  }, [prompt, addXp]);

  // Procedural Canvas Animation Loop for Sacred Visual Meditation
  useEffect(() => {
    if (!isPlayingVisual || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let time = 0;
    const particles = Array.from({ length: 120 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 2 + 0.5,
      speed: Math.random() * 0.8 + 0.2,
      angle: Math.random() * Math.PI * 2,
    }));

    // Breathing rhythm timer (4s in, 4s hold, 4s out)
    const breathInterval = window.setInterval(() => {
      const cycle = Math.floor((Date.now() / 4000) % 3);
      if (cycle === 0) setBreathPhase('Inhale...');
      else if (cycle === 1) setBreathPhase('Hold...');
      else setBreathPhase('Exhale...');
    }, 1000);

    const render = () => {
      time += 0.02;
      ctx.fillStyle = 'rgba(15, 23, 42, 0.2)'; // Smooth trail
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const cx = canvas.width / 2;
      const cy = canvas.height / 2;

      // Draw Rotating Celestial Vortex
      particles.forEach((p, idx) => {
        p.angle += 0.005 * p.speed;
        const dist = 60 + ((idx * 3 + time * 30) % (canvas.width / 2.2));
        const px = cx + Math.cos(p.angle) * dist;
        const py = cy + Math.sin(p.angle) * dist;

        ctx.fillStyle = idx % 2 === 0 ? 'rgba(216, 180, 254, 0.85)' : 'rgba(251, 191, 36, 0.8)';
        ctx.beginPath();
        ctx.arc(px, py, p.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // Sacred Breathing Pulsing Rings
      const pulse = Math.sin(time) * 35;
      [70, 130, 190].forEach((baseRadius, i) => {
        ctx.strokeStyle = i === 1 ? 'rgba(236, 72, 153, 0.4)' : 'rgba(147, 51, 234, 0.3)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, cy, Math.max(10, baseRadius + pulse), 0, Math.PI * 2);
        ctx.stroke();
      });

      // Central Harmonic Core
      const coreGrad = ctx.createRadialGradient(cx, cy, 2, cx, cy, 45 + pulse * 0.3);
      coreGrad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
      coreGrad.addColorStop(0.5, 'rgba(192, 132, 252, 0.5)');
      coreGrad.addColorStop(1, 'rgba(15, 23, 42, 0)');
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, 50, 0, Math.PI * 2);
      ctx.fill();

      animationFrameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      clearInterval(breathInterval);
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    };
  }, [isPlayingVisual]);

  return (
    <div className="animate-fade-in p-6 sm:p-8 bg-white border border-slate-200 rounded-2xl shadow-xl shadow-red-500/5 max-w-3xl mx-auto">
      <header className="text-center mb-6">
        <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-red-600 via-rose-600 to-amber-600">
          The Cosmic Visual Oracle
        </h2>
        <p className="text-slate-500 mt-2 text-sm">
          Immerse yourself in a real-time, interactive cosmic moving meditation tuned to your intention.
        </p>
      </header>

      {!isPlayingVisual ? (
        <div className="max-w-xl mx-auto space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
              Your Intention or Vision
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g. Seeking inner calm, courage for tomorrow's meeting, clarity of heart..."
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:ring-2 focus:ring-rose-500 focus:border-rose-500 outline-none transition-all resize-none shadow-inner"
              rows={3}
            />
          </div>

          <div>
            <p className="text-xs font-medium text-slate-400 mb-2">Or choose an archetypal intention:</p>
            <div className="flex flex-wrap gap-2">
              {presetIntentions.map((intent) => (
                <button
                  key={intent}
                  onClick={() => setPrompt(intent)}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-rose-50 hover:text-rose-700 text-slate-600 text-xs rounded-full border border-slate-200/80 transition-colors"
                >
                  {intent}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={startMeditation}
            disabled={!prompt.trim()}
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-rose-600 to-amber-600 text-white font-semibold rounded-xl hover:from-rose-700 hover:to-amber-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md focus:outline-none focus:ring-2 focus:ring-rose-500"
          >
            <PlayCircleIcon className="w-5 h-5" />
            Enter Visual Meditation
          </button>
        </div>
      ) : (
        <div className="flex flex-col items-center space-y-4 animate-fade-in">
          <div className="relative w-full aspect-square max-w-md rounded-2xl overflow-hidden border-2 border-rose-500/30 shadow-2xl bg-slate-950">
            <canvas ref={canvasRef} width={500} height={500} className="w-full h-full object-cover" />
            
            {/* Overlay Breath Indicator */}
            <div className="absolute top-4 left-4 right-4 flex justify-between items-center px-4 py-2 rounded-xl bg-slate-900/80 backdrop-blur-md border border-white/10 text-xs text-white">
              <span className="text-rose-300 font-mono tracking-widest">{breathPhase}</span>
              <span className="text-slate-400">Rhythm: 4-4-4</span>
            </div>

            {/* Intention Pill */}
            <div className="absolute bottom-4 left-4 right-4 bg-slate-900/85 backdrop-blur-md border border-white/10 rounded-xl p-3 text-center">
              <p className="text-xs text-slate-400 uppercase tracking-wider">Holding Intention</p>
              <p className="text-sm font-semibold text-rose-200 italic mt-0.5 line-clamp-2">"{prompt}"</p>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => setIsPlayingVisual(false)}
              className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium text-sm rounded-xl transition-colors"
            >
              Set New Intention
            </button>
            <button
              onClick={() => cosmicAudio.playChime(432)}
              className="px-5 py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-700 font-medium text-sm rounded-xl border border-rose-200 transition-colors"
            >
              Sound Chime (432Hz)
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

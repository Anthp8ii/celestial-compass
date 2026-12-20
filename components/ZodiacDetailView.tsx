import React, { useState } from 'react';
import type { ZodiacSign } from '../types';
import { ShareAndDownload } from './ShareAndDownload';
import { useUser } from '../contexts/UserContext';
import { XP_VALUES } from '../services/gamificationService';
import { ZodiacSymbol3D, ZodiacAnimalSymbol } from './ZodiacSymbol3D';
import { Planet3D } from './Planet3D';

interface ZodiacDetailViewProps {
  sign: ZodiacSign;
}

const TraitItem: React.FC<{ children: React.ReactNode, type: 'strength' | 'weakness' }> = ({ children, type }) => {
  const isStrength = type === 'strength';
  return (
    <li className="flex items-center gap-2 text-sm text-slate-700 py-0.5">
      <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${isStrength ? 'bg-teal-500' : 'bg-rose-400'}`} aria-hidden="true" />
      <span className="font-medium">{children}</span>
    </li>
  );
};

export const ZodiacDetailView: React.FC<ZodiacDetailViewProps> = ({ sign }) => {
  const { user, addXp, updateUser } = useUser();
  const [selectedInterpretationIndex, setSelectedInterpretationIndex] = useState(0);
  
  const selectedInterpretation = sign.interpretations[selectedInterpretationIndex];

  const handleInterpretationSelect = (index: number) => {
    setSelectedInterpretationIndex(index);
    const interpretation = sign.interpretations[index];
    const interpretationId = `${sign.name}-${interpretation.tradition}`;
    
    if (!user.viewedInterpretations.includes(interpretationId)) {
        addXp(XP_VALUES.learnInterpretation, `Learned ${interpretation.tradition} ${sign.name}`, 'learnInterpretation');
        updateUser({
            viewedInterpretations: [...user.viewedInterpretations, interpretationId]
        });
    }
  };

  const getContentForShare = () => {
    let content = `
Zodiac Sign: ${sign.name} (${selectedInterpretation.tradition})
Symbol: ${selectedInterpretation.symbol}
Element: ${selectedInterpretation.element}
Ruling Planet: ${selectedInterpretation.rulingPlanet}

Myth & History:
${selectedInterpretation.history}

Core Traits:
Strengths: ${selectedInterpretation.traits.strengths.join(', ')}
Weaknesses: ${selectedInterpretation.traits.weaknesses.join(', ')}
    `.trim();

    if (selectedInterpretation.symbolism) {
        content += `\n\nSymbolism:\n${selectedInterpretation.symbolism}`;
    }
    if (selectedInterpretation.compatibility) {
        content += `\n\nCompatibility:\n- Love: ${selectedInterpretation.compatibility.love}\n- Friendship: ${selectedInterpretation.compatibility.friendship}`;
    }
    if (selectedInterpretation.career) {
        content += `\n\nCareer Paths:\n${selectedInterpretation.career.join(', ')}`;
    }
    if (selectedInterpretation.health) {
        content += `\n\nHealth & Wellness:\n${selectedInterpretation.health}`;
    }
    if (selectedInterpretation.famousPeople) {
        content += `\n\nFamous ${sign.name}:\n${selectedInterpretation.famousPeople.join(', ')}`;
    }

    return content;
  };
  
  const handleShareAction = () => {
    addXp(XP_VALUES.shareOrDownload, `Shared ${sign.name} (${selectedInterpretation.tradition}) details`, 'shareOrDownload');
  };

  return (
    <div className="animate-fade-in p-6 sm:p-8 bg-white border border-slate-200 rounded-xl shadow-lg shadow-violet-500/10">
      <header className="text-center mb-8">
        <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-teal-600 to-cyan-600 mb-1">
          {sign.name}
        </h2>
        <div className="flex justify-center gap-4 text-slate-500 mb-6">
          <span>Planet: {selectedInterpretation.rulingPlanet}</span>
          <span>Element: {selectedInterpretation.element}</span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
          <div className="flex flex-col items-center justify-center h-48">
            <ZodiacAnimalSymbol signName={sign.name} animationType={user.animation} className="text-8xl" />
            <p className="mt-4 text-sm font-semibold text-slate-600">Symbolic Animal</p>
          </div>
          <div className="flex flex-col items-center justify-center h-48">
            <Planet3D planetName={selectedInterpretation.rulingPlanet} />
            <p className="mt-4 text-sm font-semibold text-slate-600">Ruling Planet</p>
          </div>
          <div className="flex flex-col items-center justify-center h-48">
            <ZodiacSymbol3D symbol={selectedInterpretation.symbol} animationType={user.animation} className="text-8xl text-teal-600" />
            <p className="mt-4 text-sm font-semibold text-slate-600">Glyph</p>
          </div>
        </div>
      </header>

      {sign.interpretations.length > 1 && (
        <nav className="flex justify-center border-b border-slate-200 mb-8">
            {sign.interpretations.map((interp, index) => (
                <button
                    key={interp.tradition}
                    onClick={() => handleInterpretationSelect(index)}
                    className={`px-4 py-3 -mb-px font-semibold text-sm transition-colors border-b-2 ${
                        selectedInterpretationIndex === index
                        ? 'border-teal-500 text-teal-600'
                        : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700'
                    }`}
                >
                    {interp.tradition}
                </button>
            ))}
        </nav>
      )}

      <section className="mb-8">
        <h3 className="text-2xl font-semibold text-teal-700 border-b-2 border-teal-200 pb-2 mb-4">Myth & History</h3>
        <p className="text-slate-600 leading-relaxed">{selectedInterpretation.history}</p>
      </section>

      <section className="mb-8">
        <h3 className="text-2xl font-semibold text-teal-700 border-b-2 border-teal-200 pb-2 mb-4">Core Traits</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-lg font-bold text-teal-600 mb-3">Strengths</h4>
            <ul className="space-y-1">
              {selectedInterpretation.traits.strengths.map(trait => <TraitItem key={trait} type="strength">{trait}</TraitItem>)}
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-bold text-rose-600 mb-3">Weaknesses</h4>
            <ul className="space-y-1">
              {selectedInterpretation.traits.weaknesses.map(trait => <TraitItem key={trait} type="weakness">{trait}</TraitItem>)}
            </ul>
          </div>
        </div>
      </section>

      {selectedInterpretation.symbolism && (
        <section className="mb-8">
          <h3 className="text-2xl font-semibold text-teal-700 border-b-2 border-teal-200 pb-2 mb-4">Symbolism Deep Dive</h3>
          <p className="text-slate-600 leading-relaxed">{selectedInterpretation.symbolism}</p>
        </section>
      )}

      {selectedInterpretation.compatibility && (
        <section className="mb-8">
          <h3 className="text-2xl font-semibold text-teal-700 border-b-2 border-teal-200 pb-2 mb-4">Cosmic Compatibility</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-lg font-bold text-rose-600 mb-3">Love & Romance</h4>
              <p className="text-slate-600">{selectedInterpretation.compatibility.love}</p>
            </div>
            <div>
              <h4 className="text-lg font-bold text-sky-600 mb-3">Friendship & Teamwork</h4>
              <p className="text-slate-600">{selectedInterpretation.compatibility.friendship}</p>
            </div>
          </div>
        </section>
      )}

      {selectedInterpretation.career && (
        <section className="mb-8">
          <h3 className="text-2xl font-semibold text-teal-700 border-b-2 border-teal-200 pb-2 mb-4">Career & Ambition</h3>
          <p className="text-slate-600 mb-3">Their natural traits make them well-suited for roles that require leadership, creativity, or precision. Ideal paths often include:</p>
          <div className="flex flex-wrap items-center gap-y-2 text-sm text-slate-700 font-medium">
            {selectedInterpretation.career.map((job, idx) => (
              <React.Fragment key={job}>
                {idx > 0 && <span className="text-slate-400 mx-2" aria-hidden="true">·</span>}
                <span>{job}</span>
              </React.Fragment>
            ))}
          </div>
        </section>
      )}

      {selectedInterpretation.health && (
        <section className="mb-8">
          <h3 className="text-2xl font-semibold text-teal-700 border-b-2 border-teal-200 pb-2 mb-4">Health & Wellness</h3>
          <p className="text-slate-600 leading-relaxed">{selectedInterpretation.health}</p>
        </section>
      )}

      {selectedInterpretation.famousPeople && (
        <section className="mb-8">
          <h3 className="text-2xl font-semibold text-teal-700 border-b-2 border-teal-200 pb-2 mb-4">Famous {sign.name}</h3>
          <p className="text-slate-600 leading-relaxed">{selectedInterpretation.famousPeople.join(', ')}.</p>
        </section>
      )}

      <ShareAndDownload
        contentToShare={getContentForShare}
        downloadFileName={`${sign.name}_${selectedInterpretation.tradition}_Details.txt`}
        shareTitle={`About ${sign.name} (${selectedInterpretation.tradition})`}
        onAction={handleShareAction}
      />
    </div>
  );
};
import React from 'react';

interface Planet3DProps {
  planetName: string;
}

const getFirstPlanet = (planetString: string): string => {
  return planetString.split(',')[0].trim().toLowerCase();
};

const PLANET_CLASS_MAP: Record<string, string> = {
  sun: 'planet-sun',
  moon: 'planet-moon',
  mercury: 'planet-mercury',
  venus: 'planet-venus',
  mars: 'planet-mars',
  jupiter: 'planet-jupiter',
  saturn: 'planet-saturn',
  uranus: 'planet-uranus',
  neptune: 'planet-neptune',
  pluto: 'planet-pluto',
};

export const Planet3D: React.FC<Planet3DProps> = ({ planetName }) => {
  const planetKey = getFirstPlanet(planetName);
  const planetClass = PLANET_CLASS_MAP[planetKey] || 'planet-default';

  return (
    <div className="planet-container" aria-label={`3D model of ${planetName}`}>
      <div className={`planet-3d ${planetClass}`}>
        {/* CSS handles the appearance, including Saturn's rings */}
      </div>
    </div>
  );
};
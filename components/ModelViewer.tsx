import React from 'react';

// Removed the global JSX namespace declaration that was overwriting React's IntrinsicElements
// and causing standard HTML tags (div, span, etc.) to be unrecognized across the application.

interface ModelViewerProps {
  modelUrl: string;
  className?: string;
}

export const ModelViewer: React.FC<ModelViewerProps> = ({ modelUrl, className }) => {
  return (
    // @ts-ignore
    <model-viewer
      src={modelUrl}
      alt="Interactive 3D model"
      autoRotate
      cameraControls
      disableZoom
      environmentImage="neutral"
      shadowIntensity="1"
      className={className}
    >
      <div className="w-full h-8 flex items-center justify-center text-slate-400 text-sm" slot="poster">
        Loading 3D model...
      </div>
    </model-viewer>
  );
};
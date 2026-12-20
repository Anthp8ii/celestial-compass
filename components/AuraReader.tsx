import React, { useState, useRef, useCallback, useEffect } from 'react';
import { useUser } from '../contexts/UserContext';
import { getAuraReading } from '../services/geminiService';
import { XP_VALUES } from '../services/gamificationService';

const SimpleMarkdown: React.FC<{ text: string }> = React.memo(({ text }) => {
  const safeText = text || '';
  const html = safeText
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br />');
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
});

export const AuraReader: React.FC = () => {
    const { addXp } = useUser();
    const [reading, setReading] = useState<string>('');
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string>('');
    const [scanState, setScanState] = useState<'idle' | 'scanning' | 'scanned'>('idle');
    
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [stream, setStream] = useState<MediaStream | null>(null);
    
    const [showPermissionDialog, setShowPermissionDialog] = useState(false);
    const [permissionError, setPermissionError] = useState('');

    const stopCamera = useCallback(() => {
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
            setStream(null);
        }
    }, [stream]);

    // Cleanup stream on component unmount
    useEffect(() => {
        return () => {
            stopCamera();
        };
    }, [stopCamera]);

    const handleStartCamera = useCallback(async () => {
        setError('');
        setPermissionError('');
        try {
            const mediaStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
            setStream(mediaStream);
            if (videoRef.current) {
                videoRef.current.srcObject = mediaStream;
            }
        } catch (err) {
            console.error("Camera access denied:", err);
            setError("Camera access is required for aura reading. Please enable it in your browser settings and refresh the page.");
        }
    }, []);
    
    const requestCameraAccess = useCallback(async () => {
        setPermissionError('');
        setError('');
        try {
            const permissionStatus = await navigator.permissions.query({ name: 'camera' as any });
            if (permissionStatus.state === 'granted') {
                await handleStartCamera();
            } else if (permissionStatus.state === 'prompt') {
                setShowPermissionDialog(true);
            } else { // denied
                setPermissionError("Camera access has been denied. Please enable it in your browser's site settings to use this feature.");
            }
        } catch (e) {
            console.warn("Permissions API not fully supported, proceeding directly.", e);
            await handleStartCamera(); // Fallback for browsers that don't support permissions.query for 'camera'
        }
    }, [handleStartCamera]);

    const handleScan = async () => {
        if (!videoRef.current || !canvasRef.current) return;
        
        setScanState('scanning');
        setIsLoading(true);
        setError('');
        
        // Wait for scan animation
        await new Promise(res => setTimeout(res, 1500));

        const video = videoRef.current;
        const canvas = canvasRef.current;
        canvas.width = 480;
        canvas.height = 480 * (video.videoHeight / video.videoWidth);
        
        const context = canvas.getContext('2d');
        if (!context) return;

        context.translate(canvas.width, 0);
        context.scale(-1, 1);
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        
        const imageDataUrl = canvas.toDataURL('image/jpeg');
        
        stopCamera();
        
        try {
            addXp(XP_VALUES.auraReading, "Scanned their aura", 'auraReading');
            const base64Image = imageDataUrl.split(',')[1];
            const result = await getAuraReading(base64Image);
            setReading(result);
            setScanState('scanned');
        } catch (err) {
            console.error(err);
            setError("The Oracle's vision is clouded. Please try again.");
            setScanState('idle');
        } finally {
            setIsLoading(false);
        }
    };

    const reset = () => {
        setReading('');
        setError('');
        setPermissionError('');
        setScanState('idle');
    };

    return (
        <div className="animate-fade-in p-6 sm:p-8 bg-white border border-slate-200 rounded-xl shadow-lg shadow-pink-500/10">
            {showPermissionDialog && (
                <div className="fixed inset-0 z-20 bg-slate-900/70 flex items-center justify-center backdrop-blur-sm animate-fade-in p-4">
                    <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-xl shadow-2xl shadow-pink-500/20 max-w-sm w-full text-center border border-pink-500/50 animate-magical-reveal">
                        <h3 className="text-xl font-bold text-white">Permission Required</h3>
                        <p className="text-slate-300 mt-2">
                            The Aura Reader needs access to your camera to scan your auric field.
                        </p>
                        <p className="text-xs text-slate-400 mt-4">Your browser will now ask for your permission. This is a standard security feature.</p>
                        <div className="mt-6 flex justify-end gap-3">
                            <button
                                onClick={() => setShowPermissionDialog(false)}
                                className="px-4 py-2 bg-slate-600 text-white rounded-md hover:bg-slate-500 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={() => {
                                    setShowPermissionDialog(false);
                                    handleStartCamera();
                                }}
                                className="px-4 py-2 bg-pink-600 text-white rounded-md hover:bg-pink-700 transition-colors"
                            >
                                Continue
                            </button>
                        </div>
                    </div>
                </div>
            )}
            <canvas ref={canvasRef} className="hidden"></canvas>
            <header className="text-center mb-8">
                <h2 className="text-3xl font-bold text-pink-700">Aura Reader</h2>
                <p className="text-slate-500 mt-2">Center your energy and reveal the colors of your aura.</p>
            </header>

            <div className="max-w-md mx-auto">
                {(error || permissionError) && <p className="text-center text-red-500 p-3 bg-red-50 rounded-lg mb-4">{error || permissionError}</p>}

                {scanState === 'idle' && !stream && (
                    <div className="text-center">
                        <p className="text-slate-600 mb-4">The cosmic lens needs to see you to read your auric field. Please grant camera access when prompted.</p>
                        <button onClick={requestCameraAccess} className="px-6 py-3 bg-pink-600 text-white font-semibold rounded-lg hover:bg-pink-700 transition-colors">
                            Activate Camera
                        </button>
                    </div>
                )}

                {(stream || scanState === 'scanning') && (
                    <div className="relative w-full aspect-square rounded-full overflow-hidden border-4 border-pink-300 shadow-lg camera-view mx-auto">
                        <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover"></video>
                        {scanState === 'scanning' && (
                            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                                <div className="absolute inset-0 scan-line"></div>
                            </div>
                        )}
                        <style>{`
                            @keyframes scan {
                                0% { top: 0; }
                                100% { top: 100%; }
                            }
                            .scan-line {
                                position: absolute;
                                left: 0;
                                right: 0;
                                height: 3px;
                                background: linear-gradient(to right, transparent, rgba(255, 255, 255, 0.8), transparent);
                                animation: scan 1.5s ease-in-out forwards;
                                box-shadow: 0 0 10px #fff;
                            }
                        `}</style>
                    </div>
                )}
                
                {stream && scanState === 'idle' && (
                     <div className="text-center mt-6 animate-fade-in">
                        <p className="text-slate-600 mb-4">Position your face in the center and hold still.</p>
                        <button onClick={handleScan} className="px-8 py-3 bg-pink-600 text-white font-semibold rounded-lg hover:bg-pink-700 transition-colors">
                           Scan My Aura
                        </button>
                    </div>
                )}

                <div className="min-h-[10rem] mt-8">
                    {isLoading && scanState === 'scanning' && (
                         <div className="text-center">
                            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-pink-500"></div>
                            <p className="mt-2 text-pink-600">Analyzing your energy...</p>
                        </div>
                    )}
                    {scanState === 'scanned' && reading && (
                        <div className="animate-fade-in">
                            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg prose prose-strong:text-pink-600 max-w-none">
                                <SimpleMarkdown text={reading} />
                            </div>
                            <button onClick={reset} className="w-full mt-4 px-6 py-2 bg-slate-200 text-slate-700 font-semibold rounded-lg hover:bg-slate-300 transition-colors">
                                Scan Again
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
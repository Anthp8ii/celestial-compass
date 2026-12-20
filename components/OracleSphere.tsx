import React, { useState, useRef, useCallback, useEffect } from 'react';
import { useUser } from '../contexts/UserContext';
import { getPalmReading, getTarotReadingFromQuestion } from '../services/geminiService';
import { XP_VALUES } from '../services/gamificationService';
import { useSpeechRecognition } from '../hooks/useSpeechRecognition';
import { HandRaisedIcon } from './icons/HandRaisedIcon';
import { MicrophoneIcon } from './icons/MicrophoneIcon';

const SimpleMarkdown: React.FC<{ text: string }> = React.memo(({ text }) => {
  const safeText = text || '';
  const html = safeText
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br />');
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
});

type Mode = 'palm' | 'tarot';

export const OracleSphere: React.FC = () => {
    const { addXp } = useUser();
    const [mode, setMode] = useState<Mode>('palm');
    const [reading, setReading] = useState<string>('');
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string>('');
    
    // Permission state
    const [showPermissionDialog, setShowPermissionDialog] = useState<{ type: 'camera' | 'microphone' | null }>({ type: null });
    const [permissionError, setPermissionError] = useState('');


    // Palm Reading State
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [stream, setStream] = useState<MediaStream | null>(null);
    const [capturedImage, setCapturedImage] = useState<string | null>(null);

    // Tarot Reading State
    const { isListening, transcript, startListening, stopListening, error: speechError, hasRecognitionSupport } = useSpeechRecognition();
    
    const resetState = useCallback(() => {
        setReading('');
        setError('');
        setPermissionError('');
        setIsLoading(false);
        setCapturedImage(null);
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
            setStream(null);
        }
    }, [stream]);

    // Cleanup stream on component unmount
    useEffect(() => {
        return () => {
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
            }
        };
    }, [stream]);

    const handleModeChange = (newMode: Mode) => {
        if (isLoading) return;
        resetState();
        setMode(newMode);
    };

    const handleStartCamera = useCallback(async () => {
        resetState();
        try {
            const mediaStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
            setStream(mediaStream);
            if (videoRef.current) {
                videoRef.current.srcObject = mediaStream;
            }
        } catch (err) {
            console.error("Camera access denied:", err);
            setError("Camera access is required for palm reading. Please enable it in your browser settings if you've previously denied it.");
        }
    }, [resetState]);

    const requestCameraAccess = useCallback(async () => {
        setPermissionError('');
        setError('');
        try {
            // Use of `as any` to support non-standard 'camera' permission name
            const permissionStatus = await navigator.permissions.query({ name: 'camera' as any });
            if (permissionStatus.state === 'granted') {
                await handleStartCamera();
            } else if (permissionStatus.state === 'prompt') {
                setShowPermissionDialog({ type: 'camera' });
            } else { // denied
                setPermissionError("Camera access has been denied. Please enable it in your browser's site settings to use this feature.");
            }
        } catch (e) {
            console.warn("Permissions API not fully supported, proceeding directly.", e);
            await handleStartCamera(); // Fallback for browsers that don't support permissions.query for 'camera'
        }
    }, [handleStartCamera]);
    
    const requestMicrophoneAccess = useCallback(async () => {
        setPermissionError('');
        setError('');
        if (!hasRecognitionSupport) {
            setError("Voice recognition is not supported by your browser. Please try Chrome or Safari.");
            return;
        }
        try {
             // Use of `as any` to support non-standard 'microphone' permission name
            const permissionStatus = await navigator.permissions.query({ name: 'microphone' as any });
            if (permissionStatus.state === 'granted') {
                startListening();
            } else if (permissionStatus.state === 'prompt') {
                setShowPermissionDialog({ type: 'microphone' });
            } else { // denied
                setPermissionError("Microphone access has been denied. Please enable it in your browser's site settings to use this feature.");
            }
        } catch (e) {
            console.warn("Permissions API not fully supported, proceeding directly.", e);
            startListening(); // Fallback
        }
    }, [hasRecognitionSupport, startListening]);

    const handleCapturePalm = async () => {
        if (!videoRef.current || !canvasRef.current) return;
        
        const video = videoRef.current;
        const canvas = canvasRef.current;
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        
        const context = canvas.getContext('2d');
        if (!context) return;

        context.translate(canvas.width, 0);
        context.scale(-1, 1);
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        
        const imageDataUrl = canvas.toDataURL('image/jpeg');
        setCapturedImage(imageDataUrl);
        
        stream?.getTracks().forEach(track => track.stop());
        setStream(null);
        
        setIsLoading(true);
        setError('');
        
        try {
            addXp(XP_VALUES.performPalmReading, "Received a palm reading", 'performPalmReading');
            const base64Image = imageDataUrl.split(',')[1];
            const result = await getPalmReading(base64Image);
            setReading(result);
        } catch (err) {
            console.error(err);
            setError("The Oracle's vision is clouded. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleGetTarotReading = async () => {
        if (!transcript.trim()) return;
        
        setIsLoading(true);
        setError('');
        
        try {
            addXp(XP_VALUES.performTarotReading, "Received a tarot reading", 'performTarotReading');
            const result = await getTarotReadingFromQuestion(transcript);
            setReading(result);
        } catch (err) {
            console.error(err);
            setError("The Oracle's vision is clouded. Please try again.");
        } finally {
            setIsLoading(false);
        }
    }

    const renderContent = () => {
        if (isLoading) {
            return (
                <div className="text-center">
                    <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-purple-300"></div>
                    <p className="mt-2 text-purple-200">The Oracle is consulting the cosmos...</p>
                </div>
            );
        }
        if (error || permissionError) {
             return <p className="text-center text-red-300 bg-red-900/50 p-3 rounded-lg">{error || permissionError}</p>
        }
        if (reading) {
            return (
                <div className="animate-fade-in">
                    <div className="p-4 bg-slate-900/50 border border-slate-700 rounded-lg prose prose-strong:text-purple-300 prose-p:text-slate-300 max-w-none">
                        <SimpleMarkdown text={reading} />
                    </div>
                     <button onClick={resetState} className="w-full mt-4 px-6 py-2 bg-slate-600 text-white font-semibold rounded-lg hover:bg-slate-700 transition-colors">
                        Ask Again
                    </button>
                </div>
            )
        }

        if (mode === 'palm') {
            return (
                <div className="text-center">
                    {stream ? (
                        <div className="animate-fade-in">
                            <div className="relative w-full max-w-sm mx-auto aspect-square rounded-lg overflow-hidden border-2 border-purple-400/50 shadow-lg camera-view">
                                <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover"></video>
                                <div className="hand-outline"></div>
                            </div>
                            <button onClick={handleCapturePalm} className="w-full mt-4 px-6 py-3 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-colors">
                                Read My Palm
                            </button>
                        </div>
                    ) : (
                        <div>
                            <p className="text-slate-300 mb-4">Present your dominant palm to the Oracle to reveal its secrets.</p>
                            <button onClick={requestCameraAccess} className="w-full px-6 py-3 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-colors">
                                Awaken the Vision
                            </button>
                        </div>
                    )}
                </div>
            );
        }
        
        if (mode === 'tarot') {
            return (
                <div className="text-center">
                     <p className="text-slate-300 mb-4">Speak your question to the Oracle and receive guidance from the cards.</p>
                    <button onClick={isListening ? stopListening : requestMicrophoneAccess} className={`w-full px-6 py-3 font-semibold rounded-lg transition-colors flex items-center justify-center gap-2 ${isListening ? 'bg-red-600 hover:bg-red-700 text-white' : 'bg-purple-600 hover:bg-purple-700 text-white'}`}>
                       <MicrophoneIcon className="w-5 h-5" />
                       {isListening ? 'Stop Listening' : 'Ask Your Question'}
                    </button>
                    
                    {isListening && (
                        <div className="flex justify-center items-center gap-1 h-10 mt-4">
                            <span className="w-1.5 h-2 bg-purple-300 rounded-full listening-indicator [animation-delay:-0.4s]"></span>
                            <span className="w-1.5 h-4 bg-purple-300 rounded-full listening-indicator [animation-delay:-0.2s]"></span>
                            <span className="w-1.5 h-6 bg-purple-300 rounded-full listening-indicator"></span>
                            <span className="w-1.5 h-4 bg-purple-300 rounded-full listening-indicator [animation-delay:-0.2s]"></span>
                            <span className="w-1.5 h-2 bg-purple-300 rounded-full listening-indicator [animation-delay:-0.4s]"></span>
                        </div>
                    )}

                    {transcript && !isListening && (
                        <div className="animate-fade-in mt-4">
                            <p className="text-sm text-slate-400 mb-2">Your question:</p>
                            <p className="p-3 bg-slate-900/50 border border-slate-700 rounded-lg text-slate-200 italic">"{transcript}"</p>
                            <button onClick={handleGetTarotReading} className="w-full mt-4 px-6 py-3 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-colors">
                                Reveal My Reading
                            </button>
                        </div>
                    )}
                    {speechError && <p className="text-red-400 text-sm mt-2">{speechError}</p>}
                </div>
            );
        }
    };
    
    return (
        <div className="animate-fade-in relative p-6 sm:p-8 bg-slate-800 border border-slate-700 rounded-xl shadow-lg shadow-purple-500/10 overflow-hidden h-full flex flex-col items-center justify-center text-center">
            <canvas ref={canvasRef} className="hidden"></canvas>
            
            {showPermissionDialog.type && (
                <div className="absolute inset-0 z-20 bg-slate-900/70 flex items-center justify-center backdrop-blur-sm animate-fade-in p-4">
                    <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-xl shadow-2xl shadow-purple-500/20 max-w-sm w-full text-center border border-purple-500/50 animate-magical-reveal">
                        <h3 className="text-xl font-bold text-white">Permission Required</h3>
                        <p className="text-slate-300 mt-2">
                            {showPermissionDialog.type === 'camera'
                                ? "The Oracle needs access to your camera to perform a palm reading."
                                : "The Oracle needs access to your microphone to hear your tarot question."
                            }
                        </p>
                        <p className="text-xs text-slate-400 mt-4">Your browser will now ask for your permission. This is a standard security feature.</p>
                        <div className="mt-6 flex justify-end gap-3">
                            <button
                                onClick={() => setShowPermissionDialog({ type: null })}
                                className="px-4 py-2 bg-slate-600 text-white rounded-md hover:bg-slate-500 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={() => {
                                    setShowPermissionDialog({ type: null });
                                    if (showPermissionDialog.type === 'camera') {
                                        handleStartCamera();
                                    } else {
                                        startListening();
                                    }
                                }}
                                className="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors"
                            >
                                Continue
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <div className="relative z-10 w-full max-w-md">
                <div className="flex justify-center mb-6">
                    <div className="w-32 h-32 rounded-full bg-gradient-to-br from-purple-500 to-indigo-700 oracle-sphere flex items-center justify-center border-2 border-purple-400/50">
                        {mode === 'palm' ? <HandRaisedIcon className="w-16 h-16 text-white/80" /> : <MicrophoneIcon className="w-16 h-16 text-white/80" />}
                    </div>
                </div>

                <header className="mb-6">
                    <h2 className="text-3xl font-bold text-white">The Oracle Sphere</h2>
                    <p className="text-slate-400 mt-2 text-sm">Engage with the cosmos for personal readings. The Oracle may require your permission to use your device's camera or microphone.</p>
                </header>

                <div className="flex justify-center p-1 bg-slate-700/50 rounded-lg mb-6">
                    <button onClick={() => handleModeChange('palm')} className={`w-1/2 py-2 text-sm font-semibold rounded-md transition-colors ${mode === 'palm' ? 'bg-purple-600 text-white' : 'text-slate-300 hover:bg-slate-600/50'}`}>Palm Reading</button>
                    <button onClick={() => handleModeChange('tarot')} className={`w-1/2 py-2 text-sm font-semibold rounded-md transition-colors ${mode === 'tarot' ? 'bg-purple-600 text-white' : 'text-slate-300 hover:bg-slate-600/50'}`}>Tarot Reading</button>
                </div>
                
                <div className="min-h-[14rem] flex flex-col justify-center">
                    {renderContent()}
                </div>
            </div>
        </div>
    );
};
import React, { useState } from 'react';
import { useUser } from '../contexts/UserContext';
import type { AnimationType } from '../types';

interface PolicyModalProps {
    onAcknowledge?: () => void;
    onClose: () => void;
    isInitialSetup: boolean;
}

export const PolicyModal: React.FC<PolicyModalProps> = ({ onAcknowledge, onClose, isInitialSetup }) => {
    const { user, updateUser } = useUser();
    const [isChecked, setIsChecked] = useState(!isInitialSetup);
    const [showDetails, setShowDetails] = useState(false);

    const animationOptions: { id: AnimationType, label: string }[] = [
        { id: 'spin', label: 'Spin' },
        { id: 'pulse', label: 'Pulse' },
        { id: 'float', label: 'Float' },
        { id: 'none', label: 'None' },
    ];

    const handleAnimationChange = (animation: AnimationType) => {
        updateUser({ animation });
    };
    
    const handleMainAction = () => {
        if (isInitialSetup) {
            onAcknowledge?.();
        } else {
            onClose();
        }
    };

    return (
        <div 
            className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-900/50"
            role="dialog"
            aria-modal="true"
            aria-labelledby="policy-title"
        >
            <div className="w-full max-w-lg bg-slate-50/80 backdrop-blur-lg border border-slate-300 rounded-2xl shadow-2xl p-6 sm:p-8 text-slate-800 animate-magical-reveal custom-scrollbar overflow-y-auto max-h-[90vh]">
                <h1 id="policy-title" className="text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 mb-4">
                    {isInitialSetup ? 'Welcome to Celestial Compass' : 'Privacy & Settings'}
                </h1>

                <p className="text-center text-slate-600 mb-6">
                    This app is designed to be a private, local-first experience.
                </p>

                <ul className="space-y-3 text-slate-700 text-sm mb-6">
                    <li className="flex items-start gap-3">
                        <span className="text-indigo-500 mt-1">✔</span>
                        <div><strong>Your Data is Yours:</strong> All your information (name, notes, progress) is stored <strong>only on this device</strong>. It is never uploaded to a server.</div>
                    </li>
                    <li className="flex items-start gap-3">
                        <span className="text-indigo-500 mt-1">✔</span>
                        <div><strong>No Accounts Needed:</strong> We don't use user accounts or passwords. Your journey is private to your browser.</div>
                    </li>
                    <li className="flex items-start gap-3">
                        <span className="text-indigo-500 mt-1">✔</span>
                        <div><strong>Full Control:</strong> You can view, download, or delete all your data at any time from the "My Profile" section.</div>
                    </li>
                </ul>
                
                <div className="mt-6 p-4 bg-slate-200/50 rounded-lg border border-slate-300/70">
                    <h2 className="text-lg font-semibold text-slate-700 mb-2">Animation Preference</h2>
                    <p className="text-sm text-slate-600 mb-3">Choose how 3D symbols animate. You can change this later.</p>
                    <fieldset className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        <legend className="sr-only">Select an animation style</legend>
                        {animationOptions.map((option) => (
                            <div key={option.id}>
                                <input
                                    type="radio"
                                    id={`anim-${option.id}`}
                                    name="animation-setting"
                                    value={option.id}
                                    checked={user.animation === option.id}
                                    onChange={() => handleAnimationChange(option.id)}
                                    className="sr-only peer"
                                />
                                <label
                                    htmlFor={`anim-${option.id}`}
                                    className="block w-full text-center py-2 px-1 rounded-lg border border-slate-300 cursor-pointer transition-colors peer-checked:bg-indigo-600 peer-checked:text-white peer-checked:border-indigo-600 hover:bg-slate-100 peer-focus:ring-2 peer-focus:ring-indigo-500 text-sm"
                                >
                                    {option.label}
                                </label>
                            </div>
                        ))}
                    </fieldset>
                </div>

                <div className="mt-6 text-sm">
                    <button onClick={() => setShowDetails(!showDetails)} className="text-indigo-600 hover:underline focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded">
                        {showDetails ? 'Hide details' : 'Learn more about how your data is stored'}
                    </button>
                    <div className={`transition-all duration-300 ease-in-out grid ${showDetails ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                        <div className="overflow-hidden">
                            <div className="mt-4 p-4 bg-slate-200/50 rounded-lg border border-slate-300/70 space-y-2 text-slate-700">
                                <h3 className="font-semibold text-slate-800">How Your Data is Stored</h3>
                                <p>This app uses your browser's <code>localStorage</code>. This is a private, secure space on your computer where websites can store data. It is not a cookie and isn't shared across websites. Think of it as a small, personal file cabinet just for Celestial Compass.</p>
                                <h3 className="font-semibold text-slate-800 mt-3">Managing Your Data</h3>
                                <p>You can view or clear this data at any time. Here’s how to find it in major browsers (typically by right-clicking the page and selecting "Inspect"):</p>
                                <ul className="list-disc list-inside space-y-1 text-xs">
                                    <li><strong>Chrome:</strong> Go to the "Application" tab, then "Local Storage" on the left.</li>
                                    <li><strong>Firefox:</strong> Go to the "Storage" tab, then "Local Storage" on the left.</li>
                                    <li><strong>Safari:</strong> First, enable the "Develop" menu in Safari's settings (Advanced). Then go to Develop &gt; Show Web Inspector, find the "Storage" tab, and then "Local Storage".</li>
                                </ul>
                                <p className="mt-2 text-xs">You can also manage all your app data from the "My Profile" section.</p>
                            </div>
                        </div>
                    </div>
                </div>

                {isInitialSetup && (
                    <div className="flex items-center gap-3 p-3 mt-6 bg-slate-200/50 rounded-lg border border-slate-300/70">
                        <input
                            type="checkbox"
                            id="policy-ack"
                            checked={isChecked}
                            onChange={(e) => setIsChecked(e.target.checked)}
                            className="h-5 w-5 rounded border-slate-400 text-indigo-600 focus:ring-indigo-500 shrink-0"
                        />
                        <label htmlFor="policy-ack" className="text-sm text-slate-700 cursor-pointer">
                            I understand that my data is stored locally on my device and I am responsible for it.
                        </label>
                    </div>
                )}

                <button
                    onClick={handleMainAction}
                    disabled={isInitialSetup && !isChecked}
                    className="w-full mt-6 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 disabled:bg-indigo-300 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-50 focus:ring-indigo-500 text-lg"
                >
                    {isInitialSetup ? 'Continue to the Cosmos' : 'Close'}
                </button>
            </div>
        </div>
    );
};
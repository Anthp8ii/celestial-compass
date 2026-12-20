import React, { useState } from 'react';

const POLICY_DATA = [
    {
        title: 'Security Policy',
        content: `Your security is a top priority. This application is designed to be a private, local-first experience.
        <ul>
            <li class="ml-4 list-disc mt-2"><strong>Local Storage:</strong> All your personal data, including your name, notes, and progress, is stored exclusively in your browser's local storage. It never leaves your device and is not uploaded to any server.</li>
            <li class="ml-4 list-disc mt-2"><strong>No Accounts:</strong> We do not have user accounts or server-side databases. Your journey is yours alone, contained within your browser.</li>
            <li class="ml-4 list-disc mt-2"><strong>API Communication:</strong> When you interact with AI features (like the Cosmic Guide or Dream Journal), your prompts are sent securely to the Google Gemini API to generate a response. These requests are stateless and not linked to a persistent user profile on their servers.</li>
        </ul>`
    },
    {
        title: 'Privacy Policy',
        content: `We believe in transparent and minimal data collection. Here is what this app stores and why:
        <ul>
            <li class="ml-4 list-disc mt-2"><strong>Name:</strong> To personalize your experience.</li>
            <li class="ml-4 list-disc mt-2"><strong>XP and Progress:</strong> To track your journey through the app's features and unlock new ranks. This includes which encyclopedia topics or tarot cards you have viewed.</li>
            <li class="ml-4 list-disc mt-2"><strong>Notes & Dream Journal Entries:</strong> Your personal reflections are saved locally for you to access later.</li>
            <li class="ml-4 list-disc mt-2"><strong>Daily Tarot:</strong> Your daily card draw is saved for the day so you can refer back to it.</li>
        </ul>
        <br/>
        This data is <strong>never</strong> sold, shared, or used for any purpose other than the core functionality of this application. You have full control to view, download, or delete this data at any time from your Profile page.`
    },
    {
        title: 'Cookie Policy',
        content: `This application does not use traditional tracking cookies. We use <strong>localStorage</strong>, a standard web browser feature, which allows us to save your user data (as described in the Privacy Policy) directly on your device. This is essential for the app to remember your progress between sessions. It is not used for tracking you across other websites or for advertising purposes. Clearing your browser's site data for this app will remove all your saved information.`
    },
    {
        title: 'Ad Settings',
        content: `This application is completely <strong>ad-free</strong>. We do not partner with any ad networks or display any form of advertising. Your cosmic journey will remain uninterrupted and focused on astrological discovery.`
    }
];


const AccordionItem: React.FC<{ title: string; content: string; isOpen: boolean; onClick: () => void; }> = ({ title, content, isOpen, onClick }) => {
    return (
        <div className="border-b border-slate-200">
            <h2>
                <button
                    type="button"
                    className="flex items-center justify-between w-full p-5 font-medium text-left text-slate-700 hover:bg-slate-100 transition-colors"
                    onClick={onClick}
                    aria-expanded={isOpen}
                >
                    <span className="text-lg">{title}</span>
                    <svg
                        className={`w-3 h-3 transform transition-transform ${isOpen ? 'rotate-180' : ''}`}
                        aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 10 6"
                    >
                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5 5 1 1 5" />
                    </svg>
                </button>
            </h2>
            <div className={`transition-all duration-300 ease-in-out grid ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                <div className="overflow-hidden">
                    <div className="p-5 border-t border-slate-200">
                        <div className="text-slate-600 leading-relaxed prose prose-strong:text-slate-800 max-w-none" dangerouslySetInnerHTML={{ __html: content }}></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

interface SettingsProps {
    onShowPolicyModal: () => void;
}

export const Settings: React.FC<SettingsProps> = ({ onShowPolicyModal }) => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const handleToggle = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="animate-fade-in bg-white border border-slate-200 rounded-xl shadow-lg shadow-gray-500/10 overflow-hidden">
             <header className="p-6 border-b border-slate-200 text-center">
                <h2 className="text-3xl font-bold text-slate-700">Settings & Privacy</h2>
                <p className="text-slate-500 mt-2">Your data, your control. Review our policies below.</p>
            </header>

            <div>
                {POLICY_DATA.map((policy, index) => (
                    <AccordionItem
                        key={policy.title}
                        title={policy.title}
                        content={policy.content}
                        isOpen={openIndex === index}
                        onClick={() => handleToggle(index)}
                    />
                ))}
            </div>
             <div className="p-5 border-t border-slate-200">
                <button 
                    onClick={onShowPolicyModal} 
                    className="w-full text-center px-4 py-2 text-sm text-indigo-700 bg-indigo-100 hover:bg-indigo-200 border border-indigo-200 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                    Review Welcome & Privacy Settings
                </button>
            </div>
        </div>
    );
};
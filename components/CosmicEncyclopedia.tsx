import React, { useState } from 'react';
import { ENCYCLOPEDIA_DATA } from '../constants';
import { useUser } from '../contexts/UserContext';
import { XP_VALUES } from '../services/gamificationService';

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
                        <p className="text-slate-600 leading-relaxed prose prose-strong:text-indigo-600 max-w-none" dangerouslySetInnerHTML={{ __html: content }}></p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export const CosmicEncyclopedia: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);
    const { user, addXp, updateUser } = useUser();

    const handleToggle = (index: number) => {
        const isOpeningANewTopic = openIndex !== index;
        
        if (isOpeningANewTopic) {
            const topic = ENCYCLOPEDIA_DATA[index];
            if (!user.viewedEncyclopediaTopics.includes(topic.title)) {
                addXp(XP_VALUES.viewEncyclopedia, `Read about ${topic.title}`, 'viewEncyclopedia');
                updateUser({
                    viewedEncyclopediaTopics: [...user.viewedEncyclopediaTopics, topic.title]
                });
            }
        }
        
        const newOpenIndex = openIndex === index ? null : index;
        setOpenIndex(newOpenIndex);
    };

    return (
        <div className="animate-fade-in bg-white border border-slate-200 rounded-xl shadow-lg shadow-indigo-500/10 overflow-hidden">
             <header className="p-6 border-b border-slate-200 text-center">
                <h2 className="text-3xl font-bold text-indigo-700">Cosmic Encyclopedia</h2>
            </header>

            <div>
                {ENCYCLOPEDIA_DATA.map((topic, index) => (
                    <AccordionItem
                        key={topic.title}
                        title={topic.title}
                        content={topic.content}
                        isOpen={openIndex === index}
                        onClick={() => handleToggle(index)}
                    />
                ))}
            </div>
        </div>
    );
};
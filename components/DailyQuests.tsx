import React from 'react';
import { useUser } from '../contexts/UserContext';
import { QuestsIcon } from './icons/QuestsIcon';
import { CheckCircleIcon } from './icons/CheckCircleIcon';

export const DailyQuests: React.FC = () => {
    const { user } = useUser();
    const { dailyQuests = [] } = user;

    const allQuestsCompleted = dailyQuests.every(q => q.completed);

    return (
        <div className="animate-fade-in p-6 sm:p-8 bg-white border border-slate-200 rounded-xl shadow-lg shadow-yellow-500/10 h-full">
            <header className="text-center mb-8">
                <div className="flex justify-center items-center gap-3">
                    <QuestsIcon className="w-8 h-8 text-yellow-600" />
                    <h2 className="text-3xl font-bold text-yellow-700">Daily Quests</h2>
                </div>
                <p className="text-slate-500 mt-2">Complete these tasks for bonus XP! A new set of quests appears each day.</p>
            </header>

            <div className="max-w-lg mx-auto">
                {dailyQuests.length > 0 ? (
                    <ul className="space-y-4">
                        {dailyQuests.map(quest => (
                            <li
                                key={quest.id}
                                className={`p-4 border rounded-lg flex items-center gap-4 transition-all duration-300 ${quest.completed ? 'bg-green-50 border-green-200' : 'bg-slate-50 border-slate-200'}`}
                            >
                                <div className="flex-shrink-0">
                                    {quest.completed ? (
                                        <CheckCircleIcon className="w-8 h-8 text-green-500" />
                                    ) : (
                                        <div className="w-8 h-8 rounded-full border-2 border-slate-300 bg-white" />
                                    )}
                                </div>
                                <div className="flex-1">
                                    <p className={`font-medium ${quest.completed ? 'text-slate-500 line-through' : 'text-slate-800'}`}>
                                        {quest.description}
                                    </p>
                                </div>
                                <div className={`px-3 py-1 text-sm font-bold rounded-full ${quest.completed ? 'bg-green-200 text-green-800' : 'bg-yellow-200 text-yellow-800'}`}>
                                    +{quest.xp} XP
                                </div>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="text-center text-slate-500">No quests available right now. Please check back tomorrow!</p>
                )}

                {allQuestsCompleted && dailyQuests.length > 0 && (
                    <div className="mt-8 text-center p-4 bg-green-100 border border-green-200 rounded-lg animate-fade-in">
                        <h3 className="text-lg font-bold text-green-800">Stellar Work!</h3>
                        <p className="text-green-700">You've completed all of today's quests. Return tomorrow for new challenges!</p>
                    </div>
                )}
            </div>
        </div>
    );
};
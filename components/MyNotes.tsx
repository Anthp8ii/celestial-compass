import React, { useState, useEffect, useRef } from 'react';
import { useUser } from '../contexts/UserContext';
import { XP_VALUES } from '../services/gamificationService';

export const MyNotes: React.FC = () => {
    const { user, updateUser, addXp } = useUser();
    const [notes, setNotes] = useState(user.notes);
    const [isSaving, setIsSaving] = useState(false);
    const timeoutRef = useRef<number | null>(null);
    const lastSavedNotesRef = useRef(user.notes);

    useEffect(() => {
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }

        timeoutRef.current = window.setTimeout(() => {
            if (notes !== lastSavedNotesRef.current) {
                updateUser({ notes });
                
                // Award XP only for significant additions (e.g., more than 20 new characters)
                if (notes.length > lastSavedNotesRef.current.length + 20) {
                     addXp(XP_VALUES.addNote, 'Added cosmic notes', 'addNote');
                }

                lastSavedNotesRef.current = notes;
                setIsSaving(true);
                setTimeout(() => setIsSaving(false), 1000);
            }
        }, 750); // Debounce saving

        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, [notes, updateUser, addXp]);

    return (
        <div className="animate-fade-in p-6 sm:p-8 bg-white border border-slate-200 rounded-xl shadow-lg shadow-slate-500/10 h-full flex flex-col">
            <header className="text-center mb-6">
                <h2 className="text-3xl font-bold text-slate-700">My Cosmic Notes</h2>
                <p className="text-slate-500 mt-2">A space for your thoughts, reflections, and cosmic discoveries.</p>
            </header>

            <div className="flex-1 flex flex-col">
                <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Jot down your astrological insights here..."
                    className="w-full flex-1 px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 placeholder-slate-400 focus:ring-2 focus:ring-slate-500 focus:border-slate-500 outline-none transition-all resize-none custom-scrollbar"
                    aria-label="Your Notes"
                />
                 <div className="text-right h-5 mt-2">
                    {isSaving && <p className="text-sm text-slate-500 animate-fade-in">Saving...</p>}
                 </div>
            </div>
        </div>
    );
};
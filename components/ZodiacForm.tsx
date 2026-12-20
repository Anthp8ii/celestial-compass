import React, { useState } from 'react';

interface ZodiacFormProps {
  onSubmit: (date: Date) => void;
  isLoading: boolean;
}

export const ZodiacForm: React.FC<ZodiacFormProps> = ({ onSubmit, isLoading }) => {
  const [date, setDate] = useState<string>('');
  const [error, setError] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!date) {
      setError('Please select your birth date.');
      return;
    }
    setError('');
    const selectedDate = new Date(date);
    // Adjust for timezone offset
    const userTimezoneOffset = selectedDate.getTimezoneOffset() * 60000;
    onSubmit(new Date(selectedDate.getTime() + userTimezoneOffset));
  };
  
  const today = new Date().toISOString().split('T')[0];

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto">
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="date"
          id="birthdate"
          value={date}
          onChange={(e) => {
            setDate(e.target.value);
            setError('');
          }}
          max={today}
          className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all appearance-none"
          style={{colorScheme: 'dark'}}
          aria-label="Birth Date"
        />
        <button
          type="submit"
          disabled={isLoading}
          className="w-full sm:w-auto px-6 py-3 bg-amber-600 text-white font-semibold rounded-lg hover:bg-amber-700 disabled:bg-amber-300 disabled:cursor-not-allowed disabled:text-slate-500 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-amber-500 whitespace-nowrap"
        >
          {isLoading ? 'Revealing...' : 'Discover Your Sign'}
        </button>
      </div>
      {error && <p className="text-red-500 text-center mt-3">{error}</p>}
    </form>
  );
};
import React, { useState, useEffect } from 'react';
import { useUser } from '../contexts/UserContext';
import type { AnimationType, SexualPreference, FeatureView } from '../types';
import { CELESTIAL_RANKS, getRankForXp, getNextRank, XP_VALUES } from '../services/gamificationService';
import { AwardIcon } from './icons/AwardIcon';
import { DownloadIcon } from './icons/DownloadIcon';
import { EyeIcon } from './icons/EyeIcon';
import { TrashIcon } from './icons/TrashIcon';
import { UserCircleIcon } from './icons/UserCircleIcon';
import { ZODIAC_DATA } from '../constants';

const COSMIC_TITLES = [
  'Starlight Seeker',
  'Solar Alchemist',
  'Lunar Mystic',
  'Celestial Wayfinder',
  'Cosmic Astrologer',
  'Eclipse Sentinel',
  'Nebula Weaver',
  'Galactic Hermit',
];

const CRYSTALS = [
  'Amethyst',
  'Lapis Lazuli',
  'Moonstone',
  'Labradorite',
  'Rose Quartz',
  'Citrine',
  'Obsidian',
  'Clear Quartz',
];

const ELEMENTS: Array<'Fire' | 'Earth' | 'Air' | 'Water'> = ['Fire', 'Earth', 'Air', 'Water'];

interface ProfileProps {
  onReset: () => void;
  onNavigate?: (feature: FeatureView) => void;
}

export const Profile: React.FC<ProfileProps> = ({ onReset, onNavigate }) => {
  const { 
    user, 
    updateUser, 
    addXp, 
    firebaseUser, 
    cosmicProfile, 
    updateCosmicProfile, 
    signInWithGoogle, 
    signOutUser,
    friends
  } = useUser();

  const [name, setName] = useState(user.name);
  const [sunSign, setSunSign] = useState(cosmicProfile?.sunSign || 'Aries');
  const [moonSign, setMoonSign] = useState(cosmicProfile?.moonSign || 'Taurus');
  const [risingSign, setRisingSign] = useState(cosmicProfile?.risingSign || 'Leo');
  const [cosmicTitle, setCosmicTitle] = useState(cosmicProfile?.cosmicTitle || COSMIC_TITLES[0]);
  const [favoriteElement, setFavoriteElement] = useState<'Fire' | 'Earth' | 'Air' | 'Water'>(cosmicProfile?.favoriteElement || 'Fire');
  const [favoriteCrystal, setFavoriteCrystal] = useState(cosmicProfile?.favoriteCrystal || CRYSTALS[0]);
  const [bio, setBio] = useState(cosmicProfile?.bio || '');
  
  const [isSaving, setIsSaving] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [isDataVisible, setIsDataVisible] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [authError, setAuthError] = useState('');

  // Sync state when cosmicProfile loads
  useEffect(() => {
    if (cosmicProfile) {
      if (cosmicProfile.displayName) setName(cosmicProfile.displayName);
      if (cosmicProfile.sunSign) setSunSign(cosmicProfile.sunSign);
      if (cosmicProfile.moonSign) setMoonSign(cosmicProfile.moonSign);
      if (cosmicProfile.risingSign) setRisingSign(cosmicProfile.risingSign);
      if (cosmicProfile.cosmicTitle) setCosmicTitle(cosmicProfile.cosmicTitle);
      if (cosmicProfile.favoriteElement) setFavoriteElement(cosmicProfile.favoriteElement);
      if (cosmicProfile.favoriteCrystal) setFavoriteCrystal(cosmicProfile.favoriteCrystal);
      if (cosmicProfile.bio) setBio(cosmicProfile.bio);
    }
  }, [cosmicProfile]);

  const rank = getRankForXp(user.xp);
  const nextRank = getNextRank(rank.name);
  const progress = nextRank 
    ? ((user.xp - rank.xpThreshold) / (nextRank.xpThreshold - rank.xpThreshold)) * 100
    : 100;

  const handleSaveProfile = async () => {
    setIsSaving(true);
    try {
      updateUser({ name: name.trim() });

      if (firebaseUser) {
        await updateCosmicProfile({
          displayName: name.trim(),
          sunSign,
          moonSign,
          risingSign,
          cosmicTitle,
          favoriteElement,
          favoriteCrystal,
          bio: bio.trim(),
        });
      }

      setShowConfirmation(true);
      setTimeout(() => setShowConfirmation(false), 3000);
    } catch (e) {
      console.error(e);
    } finally {
      setIsSaving(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setAuthError('');
    try {
      await signInWithGoogle();
    } catch (err: any) {
      setAuthError(err.message || 'Failed to sign in with Google. Please try again.');
    }
  };

  const handleAnimationChange = (animation: AnimationType) => {
    updateUser({ animation });
  };

  const handlePreferenceChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    updateUser({ sexualPreference: e.target.value as SexualPreference });
  };
  
  const animationOptions: { id: AnimationType, label: string }[] = [
    { id: 'spin', label: 'Spin' },
    { id: 'pulse', label: 'Pulse' },
    { id: 'float', label: 'Float' },
    { id: 'none', label: 'None' },
  ];

  const sexualPreferenceOptions: SexualPreference[] = [
    'Heterosexual', 'Gay', 'Lesbian', 'Bisexual',
    'Pansexual', 'Asexual', 'Queer', 'Questioning', 'Prefer not to say'
  ];

  const handleDownloadData = () => {
    const dataStr = JSON.stringify({ ...user, cosmicProfile, friends }, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.download = `celestial-compass-data-${user.name || 'seeker'}.json`;
    link.href = url;
    link.click();
    URL.revokeObjectURL(url);
    addXp(XP_VALUES.downloadData, "Downloaded user data", 'downloadData');
  };

  const handleDeleteData = () => {
    localStorage.removeItem('celestial-compass-user');
    onReset();
    setShowDeleteConfirm(false);
  };

  const acceptedFriendsCount = friends.filter(f => f.status === 'accepted').length;

  return (
    <div className="animate-fade-in p-6 sm:p-8 bg-white border border-slate-200 rounded-2xl shadow-xl shadow-indigo-500/5 max-w-2xl mx-auto space-y-8">
      {/* Header */}
      <header className="text-center">
        <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-700 via-purple-700 to-pink-700">
          Cosmic Profile & Stargazer Identity
        </h2>
        <p className="text-slate-500 text-sm mt-1">
          Personalize your astrological persona and connect with fellow seekers across the cosmos.
        </p>
      </header>

      {/* 1. Google Account Connection Card */}
      <div className={`p-5 rounded-2xl border transition-all ${
        firebaseUser 
          ? 'bg-gradient-to-br from-indigo-50/70 to-purple-50/60 border-indigo-200' 
          : 'bg-slate-50 border-slate-200'
      }`}>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-center sm:text-left">
            {firebaseUser?.photoURL ? (
              <img 
                src={firebaseUser.photoURL} 
                alt={firebaseUser.displayName || 'User Avatar'} 
                className="w-14 h-14 rounded-full border-2 border-indigo-400 shadow-md object-cover flex-shrink-0"
              />
            ) : (
              <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xl font-bold shadow-md flex-shrink-0">
                {name ? name.charAt(0).toUpperCase() : <UserCircleIcon className="w-8 h-8" />}
              </div>
            )}
            <div>
              <div className="flex items-center gap-2 justify-center sm:justify-start">
                <h3 className="font-bold text-slate-800 text-lg">
                  {firebaseUser ? (firebaseUser.displayName || name) : 'Guest Cosmic Seeker'}
                </h3>
                {firebaseUser && (
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-100 text-emerald-800 border border-emerald-300">
                    Google Connected
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                {firebaseUser ? firebaseUser.email : 'Sign in to save your profile to the cloud & add friends'}
              </p>
              {firebaseUser && onNavigate && (
                <div className="mt-2 flex items-center gap-2 text-xs">
                  <span className="font-medium text-indigo-700">
                    🌌 {acceptedFriendsCount} Cosmic {acceptedFriendsCount === 1 ? 'Friend' : 'Friends'}
                  </span>
                  <span>·</span>
                  <button 
                    onClick={() => onNavigate('cosmicFriends')}
                    className="text-indigo-600 font-semibold hover:underline"
                  >
                    View Friends Hub &rarr;
                  </button>
                </div>
              )}
            </div>
          </div>

          <div>
            {firebaseUser ? (
              <button
                onClick={signOutUser}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-red-600 bg-white hover:bg-red-50 border border-slate-200 rounded-xl transition-colors shadow-sm"
              >
                Sign Out
              </button>
            ) : (
              <button
                onClick={handleGoogleSignIn}
                className="flex items-center gap-2.5 px-4 py-2.5 bg-white hover:bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm font-semibold text-slate-700 shadow-sm hover:shadow transition-all focus:ring-2 focus:ring-indigo-400"
              >
                {/* Google "G" Icon */}
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
                Sign In with Google
              </button>
            )}
          </div>
        </div>
        {authError && <p className="text-xs text-red-600 mt-3">{authError}</p>}
      </div>

      {/* 2. Bulked-Up Cosmic Profile Identity */}
      <div className="space-y-5">
        <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2 border-b pb-2">
          <span>✨</span>
          <span>Astrological Identity & Persona</span>
        </h3>

        {/* Display Name */}
        <div>
          <label htmlFor="display-name" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
            Display Name
          </label>
          <input
            id="display-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name or spiritual pseudonym..."
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-sm"
          />
        </div>

        {/* Cosmic Title */}
        <div>
          <label htmlFor="cosmic-title" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
            Cosmic Archetype & Title
          </label>
          <select
            id="cosmic-title"
            value={cosmicTitle}
            onChange={(e) => setCosmicTitle(e.target.value)}
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
          >
            {COSMIC_TITLES.map(title => (
              <option key={title} value={title}>{title}</option>
            ))}
          </select>
        </div>

        {/* The Big 3 Astrology Placements */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              ☀️ Sun Sign
            </label>
            <select
              value={sunSign}
              onChange={(e) => setSunSign(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 focus:ring-2 focus:ring-indigo-500 text-sm"
            >
              {ZODIAC_DATA.map(s => (
                <option key={s.name} value={s.name}>{s.interpretations[0]?.symbol} {s.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              🌙 Moon Sign
            </label>
            <select
              value={moonSign}
              onChange={(e) => setMoonSign(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 focus:ring-2 focus:ring-indigo-500 text-sm"
            >
              {ZODIAC_DATA.map(s => (
                <option key={s.name} value={s.name}>{s.interpretations[0]?.symbol} {s.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              🌅 Rising Sign
            </label>
            <select
              value={risingSign}
              onChange={(e) => setRisingSign(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 focus:ring-2 focus:ring-indigo-500 text-sm"
            >
              {ZODIAC_DATA.map(s => (
                <option key={s.name} value={s.name}>{s.interpretations[0]?.symbol} {s.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Element & Crystal Affinity */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Sacred Element
            </label>
            <select
              value={favoriteElement}
              onChange={(e) => setFavoriteElement(e.target.value as any)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 focus:ring-2 focus:ring-indigo-500 text-sm"
            >
              {ELEMENTS.map(el => (
                <option key={el} value={el}>{el} Element</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Power Crystal
            </label>
            <select
              value={favoriteCrystal}
              onChange={(e) => setFavoriteCrystal(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 focus:ring-2 focus:ring-indigo-500 text-sm"
            >
              {CRYSTALS.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Cosmic Bio */}
        <div>
          <label htmlFor="bio" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
            Spiritual Bio & Personal Mantra
          </label>
          <textarea
            id="bio"
            rows={2}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Share what guides your journey (visible to your friends)..."
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 placeholder-slate-400 focus:ring-2 focus:ring-indigo-500 outline-none text-sm resize-none"
          />
        </div>

        {/* Identity & Sexual Preference */}
        <div>
          <label htmlFor="preference" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
            Identity & Alignment Preference
          </label>
          <select
            id="preference"
            value={user.sexualPreference || 'Prefer not to say'}
            onChange={handlePreferenceChange}
            className="w-full px-4 py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
          >
            {sexualPreferenceOptions.map(option => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </div>

        {/* Save Button */}
        <div className="pt-2">
          <button
            onClick={handleSaveProfile}
            disabled={isSaving}
            className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold rounded-xl transition-all shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-400 text-sm flex items-center justify-center gap-2"
          >
            {isSaving ? 'Saving Cosmic Alignment...' : 'Save Profile & Sync to Cloud'}
          </button>
          {showConfirmation && (
            <p className="text-center text-xs font-bold text-emerald-600 mt-2 animate-fade-in">
              ✨ Profile successfully updated and broadcast to the cosmos!
            </p>
          )}
        </div>
      </div>

      {/* 3. 3D Symbol Animation Preference */}
      <div className="border-t pt-6">
        <h3 className="text-base font-bold text-slate-800 mb-2">3D Symbol Animation</h3>
        <fieldset className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          <legend className="sr-only">Select an animation style</legend>
          {animationOptions.map((option) => (
            <div key={option.id}>
              <input
                type="radio"
                id={option.id}
                name="animation"
                value={option.id}
                checked={user.animation === option.id}
                onChange={() => handleAnimationChange(option.id)}
                className="sr-only peer"
              />
              <label
                htmlFor={option.id}
                className="block w-full text-center py-2.5 px-2 rounded-xl border border-slate-200 cursor-pointer transition-colors peer-checked:bg-indigo-600 peer-checked:text-white peer-checked:border-indigo-600 hover:bg-slate-50 text-xs font-medium"
              >
                {option.label}
              </label>
            </div>
          ))}
        </fieldset>
      </div>

      {/* 4. Celestial Progress Section */}
      <div className="border-t pt-6">
        <h3 className="text-base font-bold text-slate-800 mb-3 flex items-center gap-2">
          <AwardIcon className="w-5 h-5 text-indigo-600" />
          Celestial Rank & Experience
        </h3>
        <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
          <div className="flex justify-between items-baseline mb-1">
            <span className={`font-bold text-sm ${rank.color}`}>{rank.name}</span>
            <span className="text-xs text-slate-500 font-mono">{user.xp} / {nextRank ? nextRank.xpThreshold : 'Max'} XP</span>
          </div>
          <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden shadow-inner">
            <div className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full xp-bar" style={{ width: `${progress}%` }}></div>
          </div>
          <p className="text-xs text-slate-500 mt-2 text-center">
            {nextRank ? `${nextRank.xpThreshold - user.xp} XP to ${nextRank.name}` : "You have attained the supreme rank!"}
          </p>

          <details className="mt-3">
            <summary className="text-xs font-medium text-slate-600 cursor-pointer hover:text-indigo-700">View All Ranks</summary>
            <ul className="mt-2 space-y-1">
              {CELESTIAL_RANKS.map(r => (
                <li key={r.name} className={`text-xs p-1.5 rounded flex justify-between items-center ${user.xp >= r.xpThreshold ? 'bg-indigo-50 font-semibold' : ''}`}>
                  <span className={r.color}>{r.name}</span>
                  <span className="text-slate-400 font-mono">{r.xpThreshold} XP</span>
                </li>
              ))}
            </ul>
          </details>
        </div>
      </div>

      {/* 5. Data Privacy & Export */}
      <div className="border-t pt-6 space-y-3">
        <h3 className="text-base font-bold text-slate-800">Data Management</h3>
        <p className="text-xs text-slate-500">
          Export your complete cosmic data record or delete local history at any time.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <button onClick={() => setIsDataVisible(!isDataVisible)} className="flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl transition-colors">
            <EyeIcon className="w-4 h-4"/> {isDataVisible ? 'Hide' : 'Inspect'} Data
          </button>
          <button onClick={handleDownloadData} className="flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl transition-colors">
            <DownloadIcon className="w-4 h-4" /> Export JSON
          </button>
          <button onClick={() => setShowDeleteConfirm(true)} className="flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 rounded-xl transition-colors">
            <TrashIcon className="w-4 h-4" /> Reset Data
          </button>
        </div>

        {isDataVisible && (
          <div className="mt-3 animate-fade-in">
            <pre className="text-[11px] p-3 bg-slate-900 text-slate-200 rounded-xl overflow-x-auto custom-scrollbar max-h-48">
              <code>{JSON.stringify({ localUser: user, cloudProfile: cosmicProfile, friendsCount: friends.length }, null, 2)}</code>
            </pre>
          </div>
        )}
      </div>

      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center animate-fade-in p-4">
          <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-sm w-full animate-pop-in border border-slate-200">
            <h3 className="text-lg font-bold text-red-700">Delete Local Data?</h3>
            <p className="text-slate-600 text-xs mt-2">
              This will clear your local quests, XP record, and local notes on this browser.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button onClick={() => setShowDeleteConfirm(false)} className="px-3.5 py-2 bg-slate-100 text-slate-700 text-xs font-semibold rounded-xl hover:bg-slate-200">
                Cancel
              </button>
              <button onClick={handleDeleteData} className="px-3.5 py-2 bg-red-600 text-white text-xs font-semibold rounded-xl hover:bg-red-700">
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

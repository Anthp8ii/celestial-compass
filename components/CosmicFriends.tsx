import React, { useState, useEffect, useMemo } from 'react';
import { useUser } from '../contexts/UserContext';
import type { CosmicUserProfile, Friendship, ZodiacSign, FeatureView } from '../types';
import { fetchDiscoverableUsers } from '../services/firebaseService';
import { UserGroupIcon } from './icons/UserGroupIcon';
import { SparklesIcon } from './icons/SparklesIcon';
import { CheckCircleIcon } from './icons/CheckCircleIcon';
import { ZODIAC_DATA } from '../constants';
import { cosmicAudio } from '../services/audioService';

// Seed community of cosmic seekers to ensure the directory is immediately vibrant
const SEED_EXPLORERS: CosmicUserProfile[] = [
  {
    id: 'seed-stargazer-1',
    displayName: 'Aria Starlight',
    email: 'aria.starlight@cosmos.org',
    photoURL: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    zodiacSign: 'Leo',
    sunSign: 'Leo',
    moonSign: 'Sagittarius',
    risingSign: 'Aries',
    cosmicTitle: 'Solar Alchemist',
    favoriteElement: 'Fire',
    favoriteCrystal: 'Citrine',
    bio: 'Channeling creative vitality and solar warmth into everyday magic.',
    xp: 420,
  },
  {
    id: 'seed-stargazer-2',
    displayName: 'Rowan Silvermoon',
    email: 'rowan.moon@cosmos.org',
    photoURL: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    zodiacSign: 'Pisces',
    sunSign: 'Pisces',
    moonSign: 'Cancer',
    risingSign: 'Scorpio',
    cosmicTitle: 'Lunar Mystic',
    favoriteElement: 'Water',
    favoriteCrystal: 'Moonstone',
    bio: 'Diving into dream symbolism, nocturnal intuition, and poetic reflection.',
    xp: 680,
  },
  {
    id: 'seed-stargazer-3',
    displayName: 'Zephyr Vance',
    email: 'zephyr.v@cosmos.org',
    photoURL: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    zodiacSign: 'Gemini',
    sunSign: 'Gemini',
    moonSign: 'Aquarius',
    risingSign: 'Libra',
    cosmicTitle: 'Celestial Wayfinder',
    favoriteElement: 'Air',
    favoriteCrystal: 'Lapis Lazuli',
    bio: 'Mapping the stars and celebrating curiosity across all realms.',
    xp: 350,
  },
  {
    id: 'seed-stargazer-4',
    displayName: 'Theron Stone',
    email: 'theron.stone@cosmos.org',
    photoURL: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    zodiacSign: 'Taurus',
    sunSign: 'Taurus',
    moonSign: 'Virgo',
    risingSign: 'Capricorn',
    cosmicTitle: 'Earth Guardian',
    favoriteElement: 'Earth',
    favoriteCrystal: 'Obsidian',
    bio: 'Rooted in patience, sacred geometry, and herbal alchemy.',
    xp: 510,
  },
];

interface CosmicFriendsProps {
  userSign: ZodiacSign;
  onNavigate: (feature: FeatureView) => void;
}

export const CosmicFriends: React.FC<CosmicFriendsProps> = ({ userSign, onNavigate }) => {
  const { 
    firebaseUser, 
    cosmicProfile, 
    friends, 
    signInWithGoogle, 
    sendFriendRequest, 
    acceptFriendRequest, 
    removeFriend 
  } = useUser();

  const [activeTab, setActiveTab] = useState<'myCircle' | 'discover' | 'requests'>('myCircle');
  const [searchQuery, setSearchQuery] = useState('');
  const [onlineUsers, setOnlineUsers] = useState<CosmicUserProfile[]>([]);
  const [isLoadingDirectory, setIsLoadingDirectory] = useState(false);
  const [selectedUserModal, setSelectedUserModal] = useState<CosmicUserProfile | null>(null);

  // Load real Firestore users & combine with seed explorers
  useEffect(() => {
    let isMounted = true;
    async function loadDirectory() {
      setIsLoadingDirectory(true);
      try {
        const liveUsers = await fetchDiscoverableUsers(firebaseUser?.uid);
        if (isMounted) {
          // Merge unique users
          const liveIds = new Set(liveUsers.map(u => u.id));
          const filteredSeed = SEED_EXPLORERS.filter(s => !liveIds.has(s.id) && s.id !== firebaseUser?.uid);
          setOnlineUsers([...liveUsers, ...filteredSeed]);
        }
      } catch (err) {
        console.warn("Using default celestial community:", err);
        if (isMounted) setOnlineUsers(SEED_EXPLORERS);
      } finally {
        if (isMounted) setIsLoadingDirectory(false);
      }
    }
    loadDirectory();
    return () => { isMounted = false; };
  }, [firebaseUser]);

  // Derived lists
  const acceptedFriends = useMemo(() => friends.filter(f => f.status === 'accepted'), [friends]);
  const incomingRequests = useMemo(() => friends.filter(f => f.status === 'incoming'), [friends]);
  const pendingSentRequests = useMemo(() => friends.filter(f => f.status === 'pending'), [friends]);

  // Filtered discoverable users
  const filteredUsers = useMemo(() => {
    const friendIdSet = new Set(friends.map(f => f.friendId));
    return onlineUsers.filter(u => {
      if (u.id === firebaseUser?.uid) return false;
      const matchesSearch = !searchQuery.trim() || 
        u.displayName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (u.zodiacSign || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
        (u.cosmicTitle || '').toLowerCase().includes(searchQuery.toLowerCase());
      return matchesSearch;
    });
  }, [onlineUsers, searchQuery, friends, firebaseUser]);

  // Calculate quick compatibility between two signs
  const getCompatibilityScore = (sign1: string, sign2: string) => {
    const s1 = ZODIAC_DATA.find(z => z.name.toLowerCase() === sign1.toLowerCase());
    const s2 = ZODIAC_DATA.find(z => z.name.toLowerCase() === sign2.toLowerCase());
    const el1 = s1?.interpretations[0]?.element || 'Fire';
    const el2 = s2?.interpretations[0]?.element || 'Fire';

    if (el1 === el2) return { score: 96, label: 'Divine Elemental Harmony' };
    if ((el1 === 'Fire' && el2 === 'Air') || (el1 === 'Air' && el2 === 'Fire')) return { score: 93, label: 'Magnetic Alchemy' };
    if ((el1 === 'Water' && el2 === 'Earth') || (el1 === 'Earth' && el2 === 'Water')) return { score: 91, label: 'Deeply Nourishing Grounding' };
    return { score: 82, label: 'Transformative Synergy' };
  };

  const handleSendRequest = async (target: CosmicUserProfile) => {
    if (!firebaseUser) {
      alert("Please sign in with your Google account first to add cosmic friends!");
      return;
    }
    cosmicAudio.playChime(528);
    await sendFriendRequest(target);
  };

  const handleAccept = async (friendId: string) => {
    cosmicAudio.playChime(639);
    await acceptFriendRequest(friendId);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto animate-fade-in">
      {/* Top Banner */}
      <header className="text-center py-2">
        <h2 className="text-3xl sm:text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 flex items-center justify-center gap-3">
          <UserGroupIcon className="w-8 h-8 text-indigo-600 inline" />
          <span>Cosmic Friends & Soul Connections</span>
        </h2>
        <p className="text-sm text-slate-500 mt-1 max-w-xl mx-auto">
          Add fellow stargazers, exchange astrological insights, and observe the celestial alignments binding your charts together.
        </p>
      </header>

      {/* Google Sign-in Prompt if Not Signed In */}
      {!firebaseUser && (
        <div className="p-5 rounded-2xl bg-gradient-to-r from-indigo-900 via-purple-900 to-slate-900 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4 border border-indigo-500/30">
          <div className="text-center sm:text-left">
            <h3 className="font-bold text-lg flex items-center justify-center sm:justify-start gap-2 text-indigo-200">
              <SparklesIcon className="w-5 h-5 text-amber-300" />
              Connect with Google to Unlock Social Starfields
            </h3>
            <p className="text-xs text-slate-300 mt-1">
              Sign in with your Google account to create your shareable profile, send friend requests, and bond with stargazers worldwide.
            </p>
          </div>
          <button
            onClick={signInWithGoogle}
            className="flex-shrink-0 flex items-center gap-2.5 px-5 py-2.5 bg-white hover:bg-slate-100 text-slate-800 font-semibold text-xs sm:text-sm rounded-xl shadow-lg transition-all"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
            </svg>
            Sign In with Google
          </button>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex border-b border-slate-200">
        <button
          onClick={() => setActiveTab('myCircle')}
          className={`py-3 px-5 text-sm font-bold border-b-2 transition-colors flex items-center gap-2 ${
            activeTab === 'myCircle'
              ? 'border-indigo-600 text-indigo-600'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <span>My Cosmic Circle</span>
          <span className="px-2 py-0.5 rounded-full text-xs bg-indigo-100 text-indigo-700 font-mono">
            {acceptedFriends.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('discover')}
          className={`py-3 px-5 text-sm font-bold border-b-2 transition-colors flex items-center gap-2 ${
            activeTab === 'discover'
              ? 'border-indigo-600 text-indigo-600'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <span>Discover Seekers</span>
          <span className="px-2 py-0.5 rounded-full text-xs bg-purple-100 text-purple-700 font-mono">
            {onlineUsers.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('requests')}
          className={`py-3 px-5 text-sm font-bold border-b-2 transition-colors flex items-center gap-2 ${
            activeTab === 'requests'
              ? 'border-indigo-600 text-indigo-600'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <span>Requests</span>
          {incomingRequests.length > 0 && (
            <span className="px-2 py-0.5 rounded-full text-xs bg-rose-500 text-white font-mono animate-pulse">
              {incomingRequests.length}
            </span>
          )}
        </button>
      </div>

      {/* TAB 1: MY CIRCLE */}
      {activeTab === 'myCircle' && (
        <div className="space-y-4">
          {acceptedFriends.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {acceptedFriends.map(friend => {
                const compat = getCompatibilityScore(userSign.name, friend.zodiacSign);
                return (
                  <div 
                    key={friend.friendId}
                    className="p-5 bg-white border border-slate-200/80 rounded-2xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div className="flex items-start gap-3.5">
                      {friend.photoURL ? (
                        <img 
                          src={friend.photoURL} 
                          alt={friend.displayName} 
                          className="w-13 h-13 rounded-full object-cover border-2 border-indigo-300 shadow-sm flex-shrink-0"
                        />
                      ) : (
                        <div className="w-13 h-13 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 text-white flex items-center justify-center font-bold text-lg flex-shrink-0">
                          {friend.displayName.charAt(0)}
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h4 className="font-bold text-slate-800 text-base truncate">
                            {friend.displayName}
                          </h4>
                          <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 font-semibold border border-indigo-200">
                            {friend.zodiacSign}
                          </span>
                        </div>
                        <div className="mt-1 flex items-center gap-1.5 text-xs text-emerald-600 font-medium">
                          <span>✨ {compat.score}% Harmony</span>
                          <span>·</span>
                          <span className="text-slate-500 truncate">{compat.label}</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                      <button
                        onClick={() => onNavigate('synastryChart')}
                        className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 transition-colors"
                      >
                        Synastry Reading &rarr;
                      </button>
                      <button
                        onClick={() => removeFriend(friend.friendId)}
                        className="text-xs text-slate-400 hover:text-red-500 transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-2xl border border-slate-200 p-8 space-y-3">
              <div className="w-14 h-14 mx-auto rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center text-2xl">
                🌌
              </div>
              <h3 className="text-lg font-bold text-slate-800">Your Cosmic Circle is Waiting</h3>
              <p className="text-sm text-slate-500 max-w-sm mx-auto">
                You haven't added any cosmic companions yet. Explore the directory to find stargazers with resonant alignments!
              </p>
              <button
                onClick={() => setActiveTab('discover')}
                className="mt-2 px-5 py-2.5 bg-indigo-600 text-white font-semibold text-xs rounded-xl hover:bg-indigo-700 shadow"
              >
                Browse Stargazers
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: DISCOVER SEEKERS */}
      {activeTab === 'discover' && (
        <div className="space-y-4">
          {/* Search bar */}
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, zodiac sign, or cosmic archetype..."
              className="w-full px-4 py-3 pl-10 bg-white border border-slate-300 rounded-xl text-slate-800 placeholder-slate-400 focus:ring-2 focus:ring-indigo-500 outline-none shadow-sm text-sm"
            />
            <span className="absolute left-3.5 top-3.5 text-slate-400">🔍</span>
          </div>

          {/* Stargazers Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredUsers.map(seeker => {
              const compat = getCompatibilityScore(userSign.name, seeker.zodiacSign || 'Aries');
              const isFriend = friends.some(f => f.friendId === seeker.id && f.status === 'accepted');
              const isPending = friends.some(f => f.friendId === seeker.id && f.status === 'pending');
              const isIncoming = friends.some(f => f.friendId === seeker.id && f.status === 'incoming');

              return (
                <div 
                  key={seeker.id}
                  className="p-5 bg-white border border-slate-200/80 rounded-2xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div className="flex items-start gap-3.5">
                    {seeker.photoURL ? (
                      <img 
                        src={seeker.photoURL} 
                        alt={seeker.displayName} 
                        className="w-14 h-14 rounded-full object-cover border-2 border-purple-300 shadow-sm flex-shrink-0"
                      />
                    ) : (
                      <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-purple-500 to-indigo-600 text-white flex items-center justify-center font-bold text-lg flex-shrink-0">
                        {seeker.displayName.charAt(0)}
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-slate-800 text-base truncate">
                          {seeker.displayName}
                        </h4>
                        <span className="text-xs px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 font-semibold border border-purple-200">
                          {seeker.zodiacSign}
                        </span>
                      </div>
                      <p className="text-xs text-indigo-600 font-medium">
                        {seeker.cosmicTitle || 'Starlight Seeker'}
                      </p>
                      <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                        <span>☀️ {seeker.sunSign || seeker.zodiacSign}</span>
                        <span>·</span>
                        <span>🌙 {seeker.moonSign || 'Moon'}</span>
                        <span>·</span>
                        <span>🌅 {seeker.risingSign || 'Rising'}</span>
                      </div>
                    </div>
                  </div>

                  {seeker.bio && (
                    <p className="text-xs text-slate-600 mt-3 line-clamp-2 italic bg-slate-50 p-2 rounded-lg">
                      "{seeker.bio}"
                    </p>
                  )}

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-emerald-600">
                      ✨ {compat.score}% Synergy
                    </span>

                    <div>
                      {isFriend ? (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200">
                          <CheckCircleIcon className="w-4 h-4" /> Connected
                        </span>
                      ) : isPending ? (
                        <span className="text-xs text-slate-400 font-medium px-3 py-1.5 bg-slate-50 rounded-xl border">
                          Request Sent
                        </span>
                      ) : isIncoming ? (
                        <button
                          onClick={() => handleAccept(seeker.id)}
                          className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-xl shadow"
                        >
                          Accept
                        </button>
                      ) : (
                        <button
                          onClick={() => handleSendRequest(seeker)}
                          className="px-3.5 py-1.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold text-xs rounded-xl shadow transition-all"
                        >
                          + Add Friend
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: REQUESTS */}
      {activeTab === 'requests' && (
        <div className="space-y-6">
          {/* Incoming */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-3">
              Incoming Friend Requests ({incomingRequests.length})
            </h3>
            {incomingRequests.length > 0 ? (
              <div className="space-y-3">
                {incomingRequests.map(req => (
                  <div 
                    key={req.friendId}
                    className="p-4 bg-white border border-slate-200 rounded-2xl flex items-center justify-between gap-3 shadow-sm"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-purple-500 text-white font-bold flex items-center justify-center">
                        {req.displayName.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-slate-800 text-sm">{req.displayName}</p>
                        <p className="text-xs text-indigo-600">{req.zodiacSign} Seeker</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleAccept(req.friendId)}
                        className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-xl shadow"
                      >
                        Accept
                      </button>
                      <button
                        onClick={() => removeFriend(req.friendId)}
                        className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold text-xs rounded-xl"
                      >
                        Decline
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-400 italic">No pending incoming requests.</p>
            )}
          </div>

          {/* Pending Sent */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-3">
              Sent Requests Awaiting Acceptance ({pendingSentRequests.length})
            </h3>
            {pendingSentRequests.length > 0 ? (
              <div className="space-y-3">
                {pendingSentRequests.map(req => (
                  <div 
                    key={req.friendId}
                    className="p-4 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-400 text-white font-bold flex items-center justify-center">
                        {req.displayName.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-slate-700 text-sm">{req.displayName}</p>
                        <p className="text-xs text-slate-400">{req.zodiacSign}</p>
                      </div>
                    </div>
                    <span className="text-xs text-slate-400 font-medium">Pending Celestial Response...</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-400 italic">No sent requests pending.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

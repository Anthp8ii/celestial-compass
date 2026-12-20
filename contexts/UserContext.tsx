import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { AnimationType, Quest, SexualPreference, CosmicUserProfile, Friendship } from '../types';
import { getQuestsForToday } from '../services/questService';
import { XP_VALUES } from '../services/gamificationService';
import { 
  auth, 
  signInWithGoogle as fbSignIn, 
  signOutUser as fbSignOut, 
  fetchUserProfile, 
  saveUserProfile, 
  subscribeToFriends, 
  sendFriendRequest as fbSendFriendRequest,
  acceptFriendRequest as fbAcceptFriendRequest,
  removeFriend as fbRemoveFriend,
  type FirebaseUser
} from '../services/firebaseService';
import { onAuthStateChanged } from 'firebase/auth';

// A simple event dispatcher to show XP toasts from anywhere in the app asynchronously
export const dispatchXpToast = (amount: number, reason: string) => {
  if (amount <= 0) return;
  setTimeout(() => {
    const event = new CustomEvent('show-xp-toast', { detail: { amount, reason } });
    window.dispatchEvent(event);
  }, 0);
};

interface UserState {
  name: string;
  zodiacSign?: string;
  guardianSentinel: string;
  sentinelBondXp: Record<string, number>;
  sexualPreference: SexualPreference | null;
  animation: AnimationType;
  notes: string;
  xp: number;
  viewedEncyclopediaTopics: string[];
  viewedInterpretations: string[];
  hasAcknowledgedPolicies: boolean;
  dailyQuests: Quest[];
  lastQuestDate: string | null;
}

interface UserContextType {
  user: UserState;
  firebaseUser: FirebaseUser | null;
  cosmicProfile: CosmicUserProfile | null;
  friends: Friendship[];
  isAuthLoading: boolean;
  isLoading: boolean;
  updateUser: (updates: Partial<UserState>) => void;
  updateCosmicProfile: (updates: Partial<CosmicUserProfile>) => Promise<void>;
  setGuardianSentinel: (sentinelId: string) => void;
  addSentinelBondXp: (sentinelId: string, amount: number, reason: string) => void;
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
  sendFriendRequest: (targetUser: CosmicUserProfile) => Promise<void>;
  acceptFriendRequest: (targetUserId: string) => Promise<void>;
  removeFriend: (targetUserId: string) => Promise<void>;
  addXp: (amount: number, reason: string, actionId?: keyof typeof XP_VALUES) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

const defaultState: UserState = {
  name: '',
  zodiacSign: undefined,
  guardianSentinel: 'durnin',
  sentinelBondXp: {
    durnin: 0,
    kaelum: 0,
    kynthia: 0,
    nara: 0,
    valerius: 0,
    zephyrin: 0,
  },
  sexualPreference: null,
  animation: 'float',
  notes: '',
  xp: 0,
  viewedEncyclopediaTopics: [],
  viewedInterpretations: [],
  hasAcknowledgedPolicies: false,
  dailyQuests: [],
  lastQuestDate: null,
};

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserState>(defaultState);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [cosmicProfile, setCosmicProfile] = useState<CosmicUserProfile | null>(null);
  const [friends, setFriends] = useState<Friendship[]>([]);
  const [isAuthLoading, setIsAuthLoading] = useState<boolean>(true);

  // 1. Load Local Storage
  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('celestial-compass-user');
      const savedSign = localStorage.getItem('celestial-compass-selected-sign') || undefined;
      if (storedUser) {
        const parsedUser = JSON.parse(storedUser);
        const { quests, date } = getQuestsForToday(parsedUser.lastQuestDate, parsedUser.dailyQuests);
        setUser({
          ...defaultState,
          ...parsedUser,
          zodiacSign: parsedUser.zodiacSign || savedSign,
          dailyQuests: quests,
          lastQuestDate: date,
        });
      } else {
        setUser({
          ...defaultState,
          zodiacSign: savedSign,
        });
      }
    } catch (error) {
      console.error("Failed to parse user from localStorage", error);
      setUser(defaultState);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // 2. Listen to Firebase Authentication State
  useEffect(() => {
    if (!auth) {
      setIsAuthLoading(false);
      return;
    }
    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      setFirebaseUser(fbUser);
      setIsAuthLoading(false);

      if (fbUser) {
        // Sync or fetch profile from Firestore
        try {
          const profile = await fetchUserProfile(fbUser.uid);
          if (profile) {
            setCosmicProfile(profile);
            // Sync local name and XP if available
            setUser(prev => ({
              ...prev,
              name: prev.name || profile.displayName || fbUser.displayName || 'Stargazer',
              xp: Math.max(prev.xp, profile.xp || 0),
            }));
          } else {
            // Create initial Firestore Profile from Google account details
            const newProfile: CosmicUserProfile = {
              id: fbUser.uid,
              displayName: fbUser.displayName || user.name || 'Cosmic Seeker',
              email: fbUser.email || '',
              photoURL: fbUser.photoURL || undefined,
              zodiacSign: 'Aries',
              sunSign: 'Aries',
              moonSign: 'Taurus',
              risingSign: 'Leo',
              bio: 'Exploring the stars and seeking celestial connection.',
              cosmicTitle: 'Starlight Seeker',
              favoriteElement: 'Fire',
              favoriteCrystal: 'Amethyst',
              xp: user.xp,
            };
            await saveUserProfile(newProfile);
            setCosmicProfile(newProfile);
          }
        } catch (e) {
          console.warn("Could not sync Firestore profile on sign in:", e);
        }
      } else {
        setCosmicProfile(null);
        setFriends([]);
      }
    });

    return () => unsubscribe();
  }, [user.name, user.xp]);

  // 3. Listen to Real-time Friends when Authenticated
  useEffect(() => {
    if (!firebaseUser) {
      setFriends([]);
      return;
    }
    const unsubscribeFriends = subscribeToFriends(firebaseUser.uid, (list) => {
      setFriends(list);
    });
    return () => {
      if (unsubscribeFriends) unsubscribeFriends();
    };
  }, [firebaseUser]);

  const updateUser = useCallback((updates: Partial<UserState>) => {
    setUser(prevUser => {
      const newState = { ...prevUser, ...updates };
      try {
        localStorage.setItem('celestial-compass-user', JSON.stringify(newState));
        if (updates.zodiacSign) {
          localStorage.setItem('celestial-compass-selected-sign', updates.zodiacSign);
        }
      } catch (error) {
        console.error("Failed to save user to localStorage", error);
      }
      return newState;
    });

    // If authenticated, also sync name, zodiacSign, and xp to Firestore
    if (firebaseUser && (updates.name || updates.zodiacSign || updates.xp !== undefined)) {
      saveUserProfile({
        id: firebaseUser.uid,
        ...(updates.name ? { displayName: updates.name } : {}),
        ...(updates.zodiacSign ? { zodiacSign: updates.zodiacSign } : {}),
        ...(updates.xp !== undefined ? { xp: updates.xp } : {}),
      }).catch(err => console.warn("Firestore sync error:", err));
    }
  }, [firebaseUser]);

  const updateCosmicProfile = useCallback(async (updates: Partial<CosmicUserProfile>) => {
    if (!firebaseUser) return;
    const merged = {
      ...(cosmicProfile || {}),
      ...updates,
      id: firebaseUser.uid,
    } as CosmicUserProfile;
    setCosmicProfile(merged);

    if (updates.displayName) {
      setUser(prev => ({ ...prev, name: updates.displayName! }));
    }

    await saveUserProfile(merged);
  }, [firebaseUser, cosmicProfile]);

  const signInWithGoogle = useCallback(async () => {
    try {
      const loggedUser = await fbSignIn();
      dispatchXpToast(50, "Connected Google Cosmic Profile! (+50 XP)");
    } catch (err) {
      console.error("Google sign in failed:", err);
      throw err;
    }
  }, []);

  const signOutUser = useCallback(async () => {
    try {
      await fbSignOut();
      setCosmicProfile(null);
      setFriends([]);
    } catch (err) {
      console.error("Sign out error:", err);
    }
  }, []);

  const sendFriendRequest = useCallback(async (targetUser: CosmicUserProfile) => {
    if (!firebaseUser || !cosmicProfile) {
      throw new Error("Please sign in with Google to add friends.");
    }
    await fbSendFriendRequest(cosmicProfile, targetUser);
    dispatchXpToast(25, `Sent cosmic request to ${targetUser.displayName}!`);
  }, [firebaseUser, cosmicProfile]);

  const acceptFriendRequest = useCallback(async (targetUserId: string) => {
    if (!firebaseUser) return;
    await fbAcceptFriendRequest(firebaseUser.uid, targetUserId);
    dispatchXpToast(35, "Cosmic friendship bonded! (+35 XP)");
  }, [firebaseUser]);

  const removeFriend = useCallback(async (targetUserId: string) => {
    if (!firebaseUser) return;
    await fbRemoveFriend(firebaseUser.uid, targetUserId);
  }, [firebaseUser]);

  const setGuardianSentinel = useCallback((sentinelId: string) => {
    setUser(prev => {
      const newState = { ...prev, guardianSentinel: sentinelId };
      try {
        localStorage.setItem('celestial-compass-user', JSON.stringify(newState));
      } catch (err) {
        console.error("Failed to save sentinel to localStorage", err);
      }
      return newState;
    });

    if (firebaseUser) {
      saveUserProfile({
        id: firebaseUser.uid,
        guardianSentinel: sentinelId,
      }).catch(() => {});
    }

    dispatchXpToast(15, `Bonded with Guardian Sentinel ${sentinelId.toUpperCase()}! (+15 XP)`);
  }, [firebaseUser]);

  const addSentinelBondXp = useCallback((sentinelId: string, amount: number, reason: string) => {
    if (amount <= 0) return;

    setUser(prev => {
      const currentBond = prev.sentinelBondXp[sentinelId] || 0;
      const updatedBondMap = {
        ...prev.sentinelBondXp,
        [sentinelId]: currentBond + amount,
      };

      const newState = {
        ...prev,
        sentinelBondXp: updatedBondMap,
      };

      try {
        localStorage.setItem('celestial-compass-user', JSON.stringify(newState));
      } catch (err) {
        console.error("Failed to save bond xp to localStorage", err);
      }

      return newState;
    });

    setTimeout(() => {
      dispatchXpToast(amount, `${reason} (+${amount} Bond XP)`);
    }, 0);
  }, []);

  const addXp = useCallback((amount: number, reason: string, actionId?: keyof typeof XP_VALUES) => {
    if (amount <= 0 && !actionId) return;
    
    let bonusToast: { amount: number; reason: string } | null = null;

    setUser(prevUser => {
      let newXp = prevUser.xp + amount;
      let newQuests = [...prevUser.dailyQuests];

      if (actionId) {
        const questIndex = newQuests.findIndex(q => q.action === actionId && !q.completed);
        if (questIndex !== -1) {
          const completedQuest = newQuests[questIndex];
          newQuests[questIndex] = { ...completedQuest, completed: true };
          newXp += completedQuest.xp;
          bonusToast = {
            amount: completedQuest.xp,
            reason: `Quest Complete: ${completedQuest.description}`,
          };
        }
      }

      // Also automatically increase bond with active Guardian Sentinel (+50% of action XP)
      const activeSentinel = prevUser.guardianSentinel || 'durnin';
      const sentinelBondGain = Math.max(5, Math.round(amount * 0.5));
      const currentBond = prevUser.sentinelBondXp[activeSentinel] || 0;
      const newBondMap = {
        ...prevUser.sentinelBondXp,
        [activeSentinel]: currentBond + sentinelBondGain,
      };

      const newState = {
        ...prevUser,
        xp: newXp,
        dailyQuests: newQuests,
        sentinelBondXp: newBondMap,
      };

      try {
        localStorage.setItem('celestial-compass-user', JSON.stringify(newState));
      } catch (error) {
        console.error("Failed to save user to localStorage", error);
      }

      // Sync XP and Guardian to Firestore if signed in
      if (firebaseUser) {
        saveUserProfile({
          id: firebaseUser.uid,
          xp: newXp,
          guardianSentinel: activeSentinel,
        }).catch(() => {});
      }

      return newState;
    });

    // Dispatch toasts asynchronously outside render cycle
    setTimeout(() => {
      if (bonusToast) {
        dispatchXpToast(bonusToast.amount, bonusToast.reason);
      }
      if (amount > 0) {
        dispatchXpToast(amount, reason);
      }
    }, 0);
  }, [firebaseUser]);

  return (
    <UserContext.Provider value={{ 
      user, 
      firebaseUser, 
      cosmicProfile, 
      friends, 
      isAuthLoading, 
      isLoading, 
      updateUser, 
      updateCosmicProfile, 
      setGuardianSentinel,
      addSentinelBondXp,
      signInWithGoogle, 
      signOutUser, 
      sendFriendRequest, 
      acceptFriendRequest, 
      removeFriend, 
      addXp 
    }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = (): UserContextType => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

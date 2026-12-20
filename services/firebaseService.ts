import { initializeApp, getApps, getApp } from 'firebase/app';
import { 
  getAuth, 
  GoogleAuthProvider, 
  signInWithPopup, 
  signOut, 
  onAuthStateChanged,
  type User as FirebaseUser
} from 'firebase/auth';
export type { FirebaseUser };
import { 
  getFirestore, 
  doc, 
  getDoc, 
  setDoc, 
  getDocs, 
  collection, 
  deleteDoc, 
  onSnapshot, 
  getDocFromServer,
  serverTimestamp,
  query,
  limit
} from 'firebase/firestore';
import type { CosmicUserProfile, Friendship } from '../types';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || '',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || '',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || '',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '',
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || '',
  firestoreDatabaseId: import.meta.env.VITE_FIREBASE_FIRESTORE_DATABASE_ID || '',
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey && firebaseConfig.projectId
);

// 1. Initialize Firebase App (only if configured)
export const app = isFirebaseConfigured
  ? (getApps().length === 0 ? initializeApp(firebaseConfig) : getApp())
  : null;

// 2. Initialize Auth
export const auth = app ? getAuth(app) : null;
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

// 3. Initialize Firestore with the provisioned database ID
export const db = app ? getFirestore(app, firebaseConfig.firestoreDatabaseId || undefined) : null;

// Validate Connection to Firestore (Per mandatory skill requirement)
async function testConnection() {
  if (!db) return;
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.warn("Please check your Firebase configuration.", error);
    }
  }
}
testConnection();

// Auth Helpers
export async function signInWithGoogle(): Promise<FirebaseUser> {
  if (!auth) {
    throw new Error('Firebase is not configured. Add VITE_FIREBASE_* environment variables to enable Google Sign-In.');
  }
  const result = await signInWithPopup(auth, googleProvider);
  return result.user;
}

export async function signOutUser(): Promise<void> {
  if (!auth) return;
  await signOut(auth);
}

// User Profile Firestore Methods
export async function fetchUserProfile(uid: string): Promise<CosmicUserProfile | null> {
  if (!db) return null;
  try {
    const userDocRef = doc(db, 'users', uid);
    const snap = await getDoc(userDocRef);
    if (snap.exists()) {
      return snap.data() as CosmicUserProfile;
    }
    return null;
  } catch (err) {
    console.error("Error fetching user profile from Firestore:", err);
    return null;
  }
}

export async function saveUserProfile(profile: Partial<CosmicUserProfile> & { id: string }): Promise<void> {
  if (!db) return;
  try {
    const userDocRef = doc(db, 'users', profile.id);
    const existing = await getDoc(userDocRef);
    const now = new Date().toISOString();

    if (existing.exists()) {
      await setDoc(userDocRef, {
        ...existing.data(),
        ...profile,
        updatedAt: now,
      }, { merge: true });
    } else {
      await setDoc(userDocRef, {
        displayName: profile.displayName || 'Stargazer',
        email: profile.email || '',
        photoURL: profile.photoURL || '',
        zodiacSign: profile.zodiacSign || 'Aries',
        sunSign: profile.sunSign || profile.zodiacSign || 'Aries',
        moonSign: profile.moonSign || 'Taurus',
        risingSign: profile.risingSign || 'Leo',
        bio: profile.bio || 'Exploring the cosmic dance of the universe.',
        cosmicTitle: profile.cosmicTitle || 'Starlight Seeker',
        favoriteElement: profile.favoriteElement || 'Fire',
        favoriteCrystal: profile.favoriteCrystal || 'Amethyst',
        xp: profile.xp || 0,
        createdAt: now,
        updatedAt: now,
        ...profile,
      }, { merge: true });
    }
  } catch (err) {
    console.error("Error saving user profile to Firestore:", err);
    throw err;
  }
}

// Fetch Other Cosmic Seekers for Friend Discovery
export async function fetchDiscoverableUsers(currentUserId?: string): Promise<CosmicUserProfile[]> {
  if (!db) return [];
  try {
    const usersCol = collection(db, 'users');
    const q = query(usersCol, limit(30));
    const snap = await getDocs(q);
    const list: CosmicUserProfile[] = [];

    snap.forEach((d) => {
      if (!currentUserId || d.id !== currentUserId) {
        list.push({ id: d.id, ...d.data() } as CosmicUserProfile);
      }
    });

    return list;
  } catch (err) {
    console.warn("Could not query discoverable users (ensure authenticated):", err);
    return [];
  }
}

// Friendship Methods
export async function sendFriendRequest(
  currentUser: CosmicUserProfile,
  targetUser: CosmicUserProfile
): Promise<void> {
  if (!db) return;
  const now = new Date().toISOString();

  // In Current User's friends subcollection: status is 'pending'
  const myFriendDoc = doc(db, 'users', currentUser.id, 'friends', targetUser.id);
  await setDoc(myFriendDoc, {
    friendId: targetUser.id,
    displayName: targetUser.displayName || 'Cosmic Seeker',
    photoURL: targetUser.photoURL || '',
    zodiacSign: targetUser.zodiacSign || 'Aries',
    status: 'pending',
    createdAt: now,
  });

  // In Target User's friends subcollection: status is 'incoming'
  const targetFriendDoc = doc(db, 'users', targetUser.id, 'friends', currentUser.id);
  await setDoc(targetFriendDoc, {
    friendId: currentUser.id,
    displayName: currentUser.displayName || 'Cosmic Seeker',
    photoURL: currentUser.photoURL || '',
    zodiacSign: currentUser.zodiacSign || 'Aries',
    status: 'incoming',
    createdAt: now,
  });
}

export async function acceptFriendRequest(
  currentUserId: string,
  targetUserId: string
): Promise<void> {
  if (!db) return;
  const now = new Date().toISOString();

  // Accept on current user's document
  const myFriendDoc = doc(db, 'users', currentUserId, 'friends', targetUserId);
  await setDoc(myFriendDoc, { status: 'accepted', updatedAt: now }, { merge: true });

  // Accept on target user's document
  const targetFriendDoc = doc(db, 'users', targetUserId, 'friends', currentUserId);
  await setDoc(targetFriendDoc, { status: 'accepted', updatedAt: now }, { merge: true });
}

export async function removeFriend(
  currentUserId: string,
  targetUserId: string
): Promise<void> {
  if (!db) return;
  const myFriendDoc = doc(db, 'users', currentUserId, 'friends', targetUserId);
  await deleteDoc(myFriendDoc);

  const targetFriendDoc = doc(db, 'users', targetUserId, 'friends', currentUserId);
  await deleteDoc(targetFriendDoc);
}

// Real-time listener for friends
export function subscribeToFriends(
  userId: string,
  callback: (friends: Friendship[]) => void
) {
  if (!db) {
    callback([]);
    return () => {};
  }
  const friendsCol = collection(db, 'users', userId, 'friends');
  return onSnapshot(friendsCol, (snap) => {
    const list: Friendship[] = [];
    snap.forEach((d) => {
      list.push(d.data() as Friendship);
    });
    callback(list);
  }, (err) => {
    console.warn("Friends subscription notice:", err);
  });
}

// Real-time listener for all active players on the adventure board
export function subscribeToAllAdventurers(
  callback: (adventurers: CosmicUserProfile[]) => void
) {
  if (!db) {
    callback([]);
    return () => {};
  }
  const usersCol = collection(db, 'users');
  return onSnapshot(usersCol, (snap) => {
    const list: CosmicUserProfile[] = [];
    snap.forEach((d) => {
      const data = d.data();
      const xp = Number(data.xp) || 0;
      const quests = Number(data.completedQuestCount) || 0;
      // Calculate tile position: base tile 1 + 1 tile per 75 XP + 3 tiles per quest completed, capped at 30
      const calculatedTile = Math.min(30, Math.max(1, Math.floor(xp / 75) + quests * 3 + 1));
      
      list.push({
        id: d.id,
        displayName: data.displayName || 'Stargazer',
        email: data.email || '',
        photoURL: data.photoURL,
        zodiacSign: data.zodiacSign || 'Aries',
        sunSign: data.sunSign,
        moonSign: data.moonSign,
        risingSign: data.risingSign,
        bio: data.bio,
        cosmicTitle: data.cosmicTitle || 'Starlight Seeker',
        favoriteElement: data.favoriteElement,
        favoriteCrystal: data.favoriteCrystal,
        xp: xp,
        boardTile: Number(data.boardTile) || calculatedTile,
        guardianSentinel: data.guardianSentinel || 'Durnin',
        completedQuestCount: quests,
        lastQuestSolved: data.lastQuestSolved,
        createdAt: data.createdAt,
        updatedAt: data.updatedAt,
      });
    });
    list.sort((a, b) => (b.xp || 0) - (a.xp || 0));
    callback(list);
  }, (err) => {
    console.warn("Adventurers board subscription notice:", err);
  });
}

export async function updateUserBoardTile(userId: string, tile: number, questCount?: number): Promise<void> {
  if (!db) return;
  try {
    const userDoc = doc(db, 'users', userId);
    await setDoc(userDoc, {
      boardTile: tile,
      ...(questCount !== undefined ? { completedQuestCount: questCount } : {}),
      updatedAt: new Date().toISOString(),
    }, { merge: true });
  } catch (err) {
    console.warn("Could not sync board tile to Firestore:", err);
  }
}

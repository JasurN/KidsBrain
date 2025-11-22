import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User as FirebaseUser,
  updateProfile,
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from './firebase.config';
import { User } from '../types';

export const authService = {
  // Sign up with email and password
  signUp: async (
    email: string,
    password: string,
    name: string,
    age: number,
    parentEmail?: string
  ): Promise<User> => {
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      // Update display name
      await updateProfile(userCredential.user, { displayName: name });

      // Create user document in Firestore
      const userData: User = {
        id: userCredential.user.uid,
        name,
        email,
        age,
        parentEmail,
        createdAt: new Date(),
      };

      await setDoc(doc(db, 'users', userCredential.user.uid), userData);

      return userData;
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  // Sign in with email and password
  signIn: async (email: string, password: string): Promise<User> => {
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      // Get user data from Firestore
      const userDoc = await getDoc(doc(db, 'users', userCredential.user.uid));

      if (userDoc.exists()) {
        return userDoc.data() as User;
      }

      // Fallback user data
      return {
        id: userCredential.user.uid,
        name: userCredential.user.displayName || 'User',
        email: userCredential.user.email || email,
        age: 7,
        createdAt: new Date(),
      };
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  // Sign out
  signOut: async (): Promise<void> => {
    try {
      await signOut(auth);
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  // Get current user
  getCurrentUser: (): FirebaseUser | null => {
    return auth.currentUser;
  },

  // Listen to auth state changes
  onAuthStateChange: (callback: (user: FirebaseUser | null) => void) => {
    return onAuthStateChanged(auth, callback);
  },

  // Get user data from Firestore
  getUserData: async (userId: string): Promise<User | null> => {
    try {
      const userDoc = await getDoc(doc(db, 'users', userId));
      if (userDoc.exists()) {
        return userDoc.data() as User;
      }
      return null;
    } catch (error) {
      console.error('Error getting user data:', error);
      return null;
    }
  },

  // Update user data
  updateUserData: async (
    userId: string,
    data: Partial<User>
  ): Promise<void> => {
    try {
      await setDoc(doc(db, 'users', userId), data, { merge: true });
    } catch (error: any) {
      throw new Error(error.message);
    }
  },
};

export default authService;

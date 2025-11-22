import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  query,
  where,
  orderBy,
  limit,
} from 'firebase/firestore';
import { db } from './firebase.config';
import { Question, ModuleId, ModuleProgress } from '../types';

export const firestoreService = {
  // Questions
  getQuestions: async (
    moduleId: ModuleId,
    level: number
  ): Promise<Question[]> => {
    try {
      const q = query(
        collection(db, 'questions'),
        where('moduleId', '==', moduleId),
        where('level', '==', level),
        orderBy('id')
      );

      const snapshot = await getDocs(q);
      return snapshot.docs.map((doc) => doc.data() as Question);
    } catch (error) {
      console.error('Error fetching questions:', error);
      return [];
    }
  },

  getRandomQuestions: async (
    moduleId: ModuleId,
    count: number = 5
  ): Promise<Question[]> => {
    try {
      const q = query(
        collection(db, 'questions'),
        where('moduleId', '==', moduleId),
        limit(count * 2) // Get more than needed for randomization
      );

      const snapshot = await getDocs(q);
      const questions = snapshot.docs.map((doc) => doc.data() as Question);

      // Shuffle and take required count
      return questions
        .sort(() => Math.random() - 0.5)
        .slice(0, count);
    } catch (error) {
      console.error('Error fetching random questions:', error);
      return [];
    }
  },

  // Progress
  saveProgress: async (
    userId: string,
    moduleId: ModuleId,
    progress: ModuleProgress
  ): Promise<void> => {
    try {
      await setDoc(
        doc(db, 'progress', `${userId}_${moduleId}`),
        {
          ...progress,
          userId,
          updatedAt: new Date(),
        },
        { merge: true }
      );
    } catch (error) {
      console.error('Error saving progress:', error);
    }
  },

  getProgress: async (
    userId: string,
    moduleId: ModuleId
  ): Promise<ModuleProgress | null> => {
    try {
      const docRef = doc(db, 'progress', `${userId}_${moduleId}`);
      const snapshot = await getDoc(docRef);

      if (snapshot.exists()) {
        return snapshot.data() as ModuleProgress;
      }
      return null;
    } catch (error) {
      console.error('Error getting progress:', error);
      return null;
    }
  },

  getAllProgress: async (
    userId: string
  ): Promise<Record<ModuleId, ModuleProgress>> => {
    try {
      const q = query(
        collection(db, 'progress'),
        where('userId', '==', userId)
      );

      const snapshot = await getDocs(q);
      const progressMap: Record<string, ModuleProgress> = {};

      snapshot.docs.forEach((doc) => {
        const data = doc.data() as ModuleProgress;
        progressMap[data.moduleId] = data;
      });

      return progressMap as Record<ModuleId, ModuleProgress>;
    } catch (error) {
      console.error('Error getting all progress:', error);
      return {} as Record<ModuleId, ModuleProgress>;
    }
  },

  // Badges
  saveBadge: async (userId: string, badgeId: string): Promise<void> => {
    try {
      await setDoc(
        doc(db, 'userBadges', `${userId}_${badgeId}`),
        {
          userId,
          badgeId,
          earnedAt: new Date(),
        }
      );
    } catch (error) {
      console.error('Error saving badge:', error);
    }
  },

  getUserBadges: async (userId: string): Promise<string[]> => {
    try {
      const q = query(
        collection(db, 'userBadges'),
        where('userId', '==', userId)
      );

      const snapshot = await getDocs(q);
      return snapshot.docs.map((doc) => doc.data().badgeId);
    } catch (error) {
      console.error('Error getting user badges:', error);
      return [];
    }
  },

  // Daily Challenge
  getDailyChallenge: async (date: string): Promise<Question[]> => {
    try {
      const docRef = doc(db, 'dailyChallenges', date);
      const snapshot = await getDoc(docRef);

      if (snapshot.exists()) {
        return snapshot.data().questions as Question[];
      }

      // If no challenge for today, get random questions from all modules
      const allModules: ModuleId[] = [
        'savodxonlik',
        'matematika',
        'mantiq',
        'it',
        'ai',
        'robotics',
      ];

      const questions: Question[] = [];
      for (const moduleId of allModules) {
        const moduleQuestions = await firestoreService.getRandomQuestions(
          moduleId,
          1
        );
        questions.push(...moduleQuestions);
      }

      return questions.slice(0, 5);
    } catch (error) {
      console.error('Error getting daily challenge:', error);
      return [];
    }
  },

  saveDailyChallengeResult: async (
    userId: string,
    date: string,
    score: number
  ): Promise<void> => {
    try {
      await setDoc(doc(db, 'dailyChallengeResults', `${userId}_${date}`), {
        userId,
        date,
        score,
        completedAt: new Date(),
      });
    } catch (error) {
      console.error('Error saving daily challenge result:', error);
    }
  },
};

export default firestoreService;

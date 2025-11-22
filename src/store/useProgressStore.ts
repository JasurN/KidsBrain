import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ModuleId, ModuleProgress } from '../types';

interface ProgressState {
  progress: Record<ModuleId, ModuleProgress>;
  dailyStreak: number;
  totalScore: number;
  lastPlayedDate: string | null;

  // Actions
  initializeProgress: () => void;
  updateModuleProgress: (moduleId: ModuleId, data: Partial<ModuleProgress>) => void;
  addScore: (moduleId: ModuleId, score: number) => void;
  completeQuestion: (moduleId: ModuleId) => void;
  levelUp: (moduleId: ModuleId) => void;
  updateDailyStreak: () => void;
  getModuleProgress: (moduleId: ModuleId) => ModuleProgress;
}

const defaultModuleProgress = (moduleId: ModuleId): ModuleProgress => ({
  moduleId,
  currentLevel: 1,
  totalScore: 0,
  completedQuestions: 0,
  badges: [],
  lastPlayed: new Date(),
});

const defaultProgress: Record<ModuleId, ModuleProgress> = {
  savodxonlik: defaultModuleProgress('savodxonlik'),
  matematika: defaultModuleProgress('matematika'),
  mantiq: defaultModuleProgress('mantiq'),
  it: defaultModuleProgress('it'),
  ai: defaultModuleProgress('ai'),
  robotics: defaultModuleProgress('robotics'),
};

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      progress: defaultProgress,
      dailyStreak: 0,
      totalScore: 0,
      lastPlayedDate: null,

      initializeProgress: () => {
        set({ progress: defaultProgress });
      },

      updateModuleProgress: (moduleId, data) =>
        set((state) => ({
          progress: {
            ...state.progress,
            [moduleId]: {
              ...state.progress[moduleId],
              ...data,
              lastPlayed: new Date(),
            },
          },
        })),

      addScore: (moduleId, score) =>
        set((state) => {
          const currentProgress = state.progress[moduleId];
          return {
            progress: {
              ...state.progress,
              [moduleId]: {
                ...currentProgress,
                totalScore: currentProgress.totalScore + score,
                lastPlayed: new Date(),
              },
            },
            totalScore: state.totalScore + score,
          };
        }),

      completeQuestion: (moduleId) =>
        set((state) => {
          const currentProgress = state.progress[moduleId];
          return {
            progress: {
              ...state.progress,
              [moduleId]: {
                ...currentProgress,
                completedQuestions: currentProgress.completedQuestions + 1,
                lastPlayed: new Date(),
              },
            },
          };
        }),

      levelUp: (moduleId) =>
        set((state) => {
          const currentProgress = state.progress[moduleId];
          const newLevel = Math.min(currentProgress.currentLevel + 1, 10);
          return {
            progress: {
              ...state.progress,
              [moduleId]: {
                ...currentProgress,
                currentLevel: newLevel,
                lastPlayed: new Date(),
              },
            },
          };
        }),

      updateDailyStreak: () => {
        const today = new Date().toDateString();
        const { lastPlayedDate, dailyStreak } = get();

        if (lastPlayedDate === today) {
          return; // Already played today
        }

        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);

        if (lastPlayedDate === yesterday.toDateString()) {
          // Consecutive day
          set({
            dailyStreak: dailyStreak + 1,
            lastPlayedDate: today,
          });
        } else {
          // Streak broken
          set({
            dailyStreak: 1,
            lastPlayedDate: today,
          });
        }
      },

      getModuleProgress: (moduleId) => {
        return get().progress[moduleId];
      },
    }),
    {
      name: 'kidsbrain-progress',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

export default useProgressStore;

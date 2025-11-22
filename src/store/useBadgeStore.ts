import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Badge, ModuleId } from '../types';

// Badge definitions
export const AllBadges: Badge[] = [
  // Module completion badges
  {
    id: 'savodxonlik_master',
    name: "So'z Ustasi",
    description: "Savodxonlik modulini to'liq tugatdingiz!",
    icon: '📚',
    moduleId: 'savodxonlik',
    requirement: { type: 'completion', value: 10 },
  },
  {
    id: 'matematika_master',
    name: 'Matematik',
    description: "Matematika modulini to'liq tugatdingiz!",
    icon: '🔢',
    moduleId: 'matematika',
    requirement: { type: 'completion', value: 10 },
  },
  {
    id: 'mantiq_master',
    name: 'Mantiqchi',
    description: "Mantiq modulini to'liq tugatdingiz!",
    icon: '🧩',
    moduleId: 'mantiq',
    requirement: { type: 'completion', value: 10 },
  },
  {
    id: 'it_master',
    name: 'IT Mutaxassis',
    description: "IT modulini to'liq tugatdingiz!",
    icon: '💻',
    moduleId: 'it',
    requirement: { type: 'completion', value: 10 },
  },
  {
    id: 'ai_master',
    name: 'AI Ekspert',
    description: "AI modulini to'liq tugatdingiz!",
    icon: '🤖',
    moduleId: 'ai',
    requirement: { type: 'completion', value: 10 },
  },
  {
    id: 'robotics_master',
    name: 'Robot Quruvchi',
    description: "Robotics modulini to'liq tugatdingiz!",
    icon: '⚙️',
    moduleId: 'robotics',
    requirement: { type: 'completion', value: 10 },
  },

  // Streak badges
  {
    id: 'streak_3',
    name: '3 Kunlik Streak',
    description: '3 kun ketma-ket o\'yin o\'ynading!',
    icon: '🔥',
    requirement: { type: 'streak', value: 3 },
  },
  {
    id: 'streak_7',
    name: 'Haftalik Streak',
    description: '7 kun ketma-ket o\'yin o\'ynading!',
    icon: '⭐',
    requirement: { type: 'streak', value: 7 },
  },
  {
    id: 'streak_30',
    name: 'Oylik Streak',
    description: '30 kun ketma-ket o\'yin o\'ynading!',
    icon: '🏆',
    requirement: { type: 'streak', value: 30 },
  },

  // Score badges
  {
    id: 'score_100',
    name: 'Yulduzcha',
    description: '100 ball to\'pladingiz!',
    icon: '✨',
    requirement: { type: 'score', value: 100 },
  },
  {
    id: 'score_500',
    name: 'Super Yulduz',
    description: '500 ball to\'pladingiz!',
    icon: '🌟',
    requirement: { type: 'score', value: 500 },
  },
  {
    id: 'score_1000',
    name: 'Mega Yulduz',
    description: '1000 ball to\'pladingiz!',
    icon: '💫',
    requirement: { type: 'score', value: 1000 },
  },
];

interface BadgeState {
  earnedBadges: string[];
  newBadge: Badge | null;

  // Actions
  earnBadge: (badgeId: string) => void;
  checkAndAwardBadges: (
    moduleId: ModuleId,
    level: number,
    totalScore: number,
    streak: number
  ) => Badge[];
  clearNewBadge: () => void;
  hasBadge: (badgeId: string) => boolean;
}

export const useBadgeStore = create<BadgeState>()(
  persist(
    (set, get) => ({
      earnedBadges: [],
      newBadge: null,

      earnBadge: (badgeId) => {
        const { earnedBadges } = get();
        if (!earnedBadges.includes(badgeId)) {
          const badge = AllBadges.find((b) => b.id === badgeId);
          set({
            earnedBadges: [...earnedBadges, badgeId],
            newBadge: badge || null,
          });
        }
      },

      checkAndAwardBadges: (moduleId, level, totalScore, streak) => {
        const { earnedBadges, earnBadge } = get();
        const newBadges: Badge[] = [];

        AllBadges.forEach((badge) => {
          if (earnedBadges.includes(badge.id)) return;

          let earned = false;

          switch (badge.requirement.type) {
            case 'completion':
              if (badge.moduleId === moduleId && level >= badge.requirement.value) {
                earned = true;
              }
              break;
            case 'score':
              if (totalScore >= badge.requirement.value) {
                earned = true;
              }
              break;
            case 'streak':
              if (streak >= badge.requirement.value) {
                earned = true;
              }
              break;
          }

          if (earned) {
            earnBadge(badge.id);
            newBadges.push(badge);
          }
        });

        return newBadges;
      },

      clearNewBadge: () => set({ newBadge: null }),

      hasBadge: (badgeId) => get().earnedBadges.includes(badgeId),
    }),
    {
      name: 'kidsbrain-badges',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        earnedBadges: state.earnedBadges,
      }),
    }
  )
);

export default useBadgeStore;

// KidsBrain App - TypeScript Types

// User types
export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  age: number;
  createdAt: Date;
  parentEmail?: string;
}

// Module types
export type ModuleId = 'savodxonlik' | 'matematika' | 'mantiq' | 'it' | 'ai' | 'robotics';

export interface ModuleProgress {
  moduleId: ModuleId;
  currentLevel: number;
  totalScore: number;
  completedQuestions: number;
  badges: string[];
  lastPlayed: Date;
}

// Question types
export type QuestionType = 'multiple_choice' | 'drag_drop' | 'fill_blank' | 'memory' | 'maze' | 'sequence';

export interface Question {
  id: string;
  moduleId: ModuleId;
  level: number;
  type: QuestionType;
  question: string;
  options?: (string | number)[];
  answer: string | number | string[];
  feedback: {
    correct: string;
    wrong: string;
  };
  points: number;
  media?: {
    image?: string;
    audio?: string;
    animation?: string;
  };
}

// Game state types
export interface GameState {
  currentQuestion: number;
  totalQuestions: number;
  score: number;
  correctAnswers: number;
  wrongAnswers: number;
  timeSpent: number;
}

// Badge types
export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  moduleId?: ModuleId;
  requirement: {
    type: 'level' | 'score' | 'streak' | 'completion';
    value: number;
  };
  earnedAt?: Date;
}

// Daily Challenge types
export interface DailyChallenge {
  id: string;
  date: string;
  questions: Question[];
  completed: boolean;
  score?: number;
}

// Navigation types
export type RootStackParamList = {
  Home: undefined;
  ModuleLevels: { moduleId: ModuleId };
  Quiz: { moduleId: ModuleId; level: number };
  Result: { gameState: GameState; moduleId: ModuleId };
  Profile: undefined;
  DailyChallenge: undefined;
  ParentDashboard: undefined;
  Settings: undefined;
};

// Store types
export interface UserStore {
  user: User | null;
  isLoading: boolean;
  setUser: (user: User) => void;
  clearUser: () => void;
}

export interface ProgressStore {
  progress: Record<ModuleId, ModuleProgress>;
  updateProgress: (moduleId: ModuleId, data: Partial<ModuleProgress>) => void;
  addScore: (moduleId: ModuleId, score: number) => void;
  completeLevel: (moduleId: ModuleId) => void;
}

export interface BadgeStore {
  badges: Badge[];
  earnedBadges: string[];
  earnBadge: (badgeId: string) => void;
  checkBadgeEligibility: (moduleId: ModuleId) => void;
}

export interface SettingsStore {
  soundEnabled: boolean;
  musicEnabled: boolean;
  notificationsEnabled: boolean;
  language: 'uz' | 'ru' | 'en';
  toggleSound: () => void;
  toggleMusic: () => void;
  toggleNotifications: () => void;
  setLanguage: (lang: 'uz' | 'ru' | 'en') => void;
}

// Component prop types
export interface ModuleCardProps {
  module: {
    id: ModuleId;
    name: string;
    icon: string;
    primaryColor: string;
    secondaryColor: string;
  };
  progress?: number;
  onPress: () => void;
}

export interface ProgressBarProps {
  progress: number;
  color?: string;
  trackColor?: string;
  height?: number;
  animated?: boolean;
}

export interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  loading?: boolean;
  icon?: string;
}

export interface BadgeDisplayProps {
  badge: Badge;
  earned: boolean;
  size?: 'small' | 'medium' | 'large';
}

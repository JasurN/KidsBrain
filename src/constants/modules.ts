// KidsBrain App - Module Definitions
// 6 ta modul ma'lumotlari

import { Colors } from './colors';

export interface ModuleInfo {
  id: string;
  name: string;
  nameUz: string;
  description: string;
  icon: string;
  primaryColor: string;
  secondaryColor: string;
  levels: number;
}

export const Modules: ModuleInfo[] = [
  {
    id: 'savodxonlik',
    name: 'Savodxonlik',
    nameUz: 'Savodxonlik',
    description: 'Harflar, so\'zlar, jumla tuzish',
    icon: '📚',
    primaryColor: Colors.modules.savodxonlik.primary,
    secondaryColor: Colors.modules.savodxonlik.secondary,
    levels: 10,
  },
  {
    id: 'matematika',
    name: 'Matematika',
    nameUz: 'Matematika',
    description: 'Raqamlar, qo\'shish, ayirish',
    icon: '🔢',
    primaryColor: Colors.modules.matematika.primary,
    secondaryColor: Colors.modules.matematika.secondary,
    levels: 10,
  },
  {
    id: 'mantiq',
    name: 'Mantiq & Kognitiv',
    nameUz: 'Mantiq',
    description: 'Pattern, memory, ketma-ketlik',
    icon: '🧩',
    primaryColor: Colors.modules.mantiq.primary,
    secondaryColor: Colors.modules.mantiq.secondary,
    levels: 10,
  },
  {
    id: 'it',
    name: 'IT',
    nameUz: 'IT',
    description: 'Kompyuter, internet, algoritmlar',
    icon: '💻',
    primaryColor: Colors.modules.it.primary,
    secondaryColor: Colors.modules.it.secondary,
    levels: 10,
  },
  {
    id: 'ai',
    name: 'AI',
    nameUz: 'Sun\'iy Intellekt',
    description: 'Chatbot, tasvir tanish, ovoz',
    icon: '🤖',
    primaryColor: Colors.modules.ai.primary,
    secondaryColor: Colors.modules.ai.secondary,
    levels: 10,
  },
  {
    id: 'robotics',
    name: 'Robotics',
    nameUz: 'Robototexnika',
    description: 'Robot qismlari, labirint, kodlash',
    icon: '⚙️',
    primaryColor: Colors.modules.robotics.primary,
    secondaryColor: Colors.modules.robotics.secondary,
    levels: 10,
  },
];

// Module icons for visual representation
export const ModuleIcons: Record<string, string> = {
  savodxonlik: '📚',
  matematika: '🔢',
  mantiq: '🧩',
  it: '💻',
  ai: '🤖',
  robotics: '⚙️',
};

// Level definitions
export const Levels = {
  beginner: { min: 1, max: 3, label: 'Boshlang\'ich' },
  intermediate: { min: 4, max: 6, label: 'O\'rta' },
  advanced: { min: 7, max: 10, label: 'Yuqori' },
};

export default Modules;

// KidsBrain App - Color System
// TZ asosida barcha ranglar

export const Colors = {
  // Primary Module Colors
  modules: {
    savodxonlik: {
      primary: '#FFD93D',
      secondary: '#FFCA3A',
    },
    matematika: {
      primary: '#6BCB77',
      secondary: '#43AA8B',
    },
    mantiq: {
      primary: '#4D96FF',
      secondary: '#355C7D',
    },
    it: {
      primary: '#FF6B6B',
      secondary: '#FF8E72',
    },
    ai: {
      primary: '#845EC2',
      secondary: '#D65DB1',
    },
    robotics: {
      primary: '#00C9A7',
      secondary: '#007F66',
    },
  },

  // UI Colors
  ui: {
    header: '#FF6F61',
    background: '#FFFFFF',
    backgroundSecondary: '#F0F0F0',
    card: '#FFFFFF',
    shadow: 'rgba(0, 0, 0, 0.2)',
  },

  // Feedback Colors
  feedback: {
    correct: '#6BCB77',
    wrong: '#FF6F61',
    selected: '#FFD93D',
    border: '#FFCA3A',
  },

  // Progress Bar
  progress: {
    track: '#E0E0E0',
    fill: '#6BCB77',
  },

  // Button Colors
  button: {
    primary: '#FF6F61',
    secondary: '#4D96FF',
    text: '#FFFFFF',
    disabled: '#CCCCCC',
  },

  // Text Colors
  text: {
    primary: '#333333',
    secondary: '#666666',
    light: '#999999',
    white: '#FFFFFF',
  },

  // Badge Colors
  badge: {
    background: '#FFD93D',
    text: '#FFFFFF',
    gold: '#FFD700',
    silver: '#C0C0C0',
    bronze: '#CD7F32',
  },
};

// Module colors array for easy iteration
export const ModuleColors = [
  { id: 'savodxonlik', name: 'Savodxonlik', ...Colors.modules.savodxonlik },
  { id: 'matematika', name: 'Matematika', ...Colors.modules.matematika },
  { id: 'mantiq', name: 'Mantiq & Kognitiv', ...Colors.modules.mantiq },
  { id: 'it', name: 'IT', ...Colors.modules.it },
  { id: 'ai', name: 'AI', ...Colors.modules.ai },
  { id: 'robotics', name: 'Robotics', ...Colors.modules.robotics },
];

export default Colors;

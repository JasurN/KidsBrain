import { Audio } from 'expo-av';
import { useSettingsStore } from '../store';

// Audio manager for game sounds
class AudioManager {
  private sounds: Map<string, Audio.Sound> = new Map();

  async loadSounds() {
    // In production, these would be actual audio files
    // For now, we'll create placeholder functionality
    console.log('Audio sounds loaded');
  }

  async playCorrect() {
    const { soundEnabled } = useSettingsStore.getState();
    if (!soundEnabled) return;

    try {
      const { sound } = await Audio.Sound.createAsync(
        // require('../../assets/audio/correct.mp3') // Would use actual file
        { uri: 'https://example.com/correct.mp3' }, // Placeholder
        { shouldPlay: true, volume: 0.5 }
      );

      sound.setOnPlaybackStatusUpdate((status) => {
        if (status.isLoaded && status.didJustFinish) {
          sound.unloadAsync();
        }
      });
    } catch (error) {
      console.log('Sound not available');
    }
  }

  async playWrong() {
    const { soundEnabled } = useSettingsStore.getState();
    if (!soundEnabled) return;

    try {
      const { sound } = await Audio.Sound.createAsync(
        { uri: 'https://example.com/wrong.mp3' }, // Placeholder
        { shouldPlay: true, volume: 0.5 }
      );

      sound.setOnPlaybackStatusUpdate((status) => {
        if (status.isLoaded && status.didJustFinish) {
          sound.unloadAsync();
        }
      });
    } catch (error) {
      console.log('Sound not available');
    }
  }

  async playLevelUp() {
    const { soundEnabled } = useSettingsStore.getState();
    if (!soundEnabled) return;

    try {
      const { sound } = await Audio.Sound.createAsync(
        { uri: 'https://example.com/levelup.mp3' }, // Placeholder
        { shouldPlay: true, volume: 0.7 }
      );

      sound.setOnPlaybackStatusUpdate((status) => {
        if (status.isLoaded && status.didJustFinish) {
          sound.unloadAsync();
        }
      });
    } catch (error) {
      console.log('Sound not available');
    }
  }

  async playBadgeUnlock() {
    const { soundEnabled } = useSettingsStore.getState();
    if (!soundEnabled) return;

    try {
      const { sound } = await Audio.Sound.createAsync(
        { uri: 'https://example.com/badge.mp3' }, // Placeholder
        { shouldPlay: true, volume: 0.8 }
      );

      sound.setOnPlaybackStatusUpdate((status) => {
        if (status.isLoaded && status.didJustFinish) {
          sound.unloadAsync();
        }
      });
    } catch (error) {
      console.log('Sound not available');
    }
  }

  async playButtonTap() {
    const { soundEnabled } = useSettingsStore.getState();
    if (!soundEnabled) return;

    // Short tap sound
    try {
      const { sound } = await Audio.Sound.createAsync(
        { uri: 'https://example.com/tap.mp3' }, // Placeholder
        { shouldPlay: true, volume: 0.3 }
      );

      sound.setOnPlaybackStatusUpdate((status) => {
        if (status.isLoaded && status.didJustFinish) {
          sound.unloadAsync();
        }
      });
    } catch (error) {
      console.log('Sound not available');
    }
  }

  // Simple vibration feedback (for devices that support it)
  vibrate() {
    // Using Expo Haptics would be better in production
    console.log('Vibration feedback');
  }
}

export const audioManager = new AudioManager();
export default audioManager;

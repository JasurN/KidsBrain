import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { Colors, Spacing, BorderRadius, Shadows, Typography } from '../../constants';
import { SimpleProgressBar } from './ProgressBar';
import { ModuleCardProps } from '../../types';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);
const { width } = Dimensions.get('window');
const cardWidth = (width - Spacing.lg * 3) / 2;

export const ModuleCard: React.FC<ModuleCardProps> = ({
  module,
  progress = 0,
  onPress,
}) => {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.95, {
      damping: 15,
      stiffness: 150,
    });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, {
      damping: 15,
      stiffness: 150,
    });
  };

  return (
    <AnimatedTouchable
      style={[
        styles.card,
        { backgroundColor: module.primaryColor },
        animatedStyle,
      ]}
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      activeOpacity={0.9}
    >
      <View style={styles.iconContainer}>
        <Text style={styles.icon}>{module.icon}</Text>
      </View>

      <Text style={styles.name} numberOfLines={2}>
        {module.name}
      </Text>

      <View style={styles.progressContainer}>
        <SimpleProgressBar
          progress={progress}
          color={module.secondaryColor}
          trackColor="rgba(255, 255, 255, 0.3)"
          height={6}
        />
      </View>
    </AnimatedTouchable>
  );
};

const styles = StyleSheet.create({
  card: {
    width: cardWidth,
    aspectRatio: 1,
    borderRadius: BorderRadius.xl,
    padding: Spacing.md,
    justifyContent: 'space-between',
    ...Shadows.card,
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: BorderRadius.round,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 28,
  },
  name: {
    ...Typography.body,
    fontWeight: '700',
    color: Colors.text.primary,
    fontSize: 14,
  },
  progressContainer: {
    width: '100%',
  },
});

export default ModuleCard;

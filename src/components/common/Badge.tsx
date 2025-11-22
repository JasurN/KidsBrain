import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withSequence,
  withDelay,
  runOnJS,
} from 'react-native-reanimated';
import { Colors, Spacing, BorderRadius, Shadows, Typography } from '../../constants';
import { BadgeDisplayProps } from '../../types';

export const BadgeDisplay: React.FC<BadgeDisplayProps> = ({
  badge,
  earned,
  size = 'medium',
}) => {
  const sizeStyles = {
    small: { width: 60, height: 60, iconSize: 24, fontSize: 10 },
    medium: { width: 80, height: 80, iconSize: 32, fontSize: 12 },
    large: { width: 100, height: 100, iconSize: 40, fontSize: 14 },
  };

  const { width, height, iconSize, fontSize } = sizeStyles[size];

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.badge,
          {
            width,
            height,
            backgroundColor: earned
              ? Colors.badge.background
              : Colors.progress.track,
          },
        ]}
      >
        <Text style={[styles.icon, { fontSize: iconSize, opacity: earned ? 1 : 0.3 }]}>
          {badge.icon}
        </Text>
      </View>
      <Text
        style={[
          styles.name,
          { fontSize, color: earned ? Colors.text.primary : Colors.text.light },
        ]}
        numberOfLines={2}
      >
        {badge.name}
      </Text>
    </View>
  );
};

// Animated badge for unlock celebration
export const AnimatedBadge: React.FC<{
  badge: BadgeDisplayProps['badge'];
  onAnimationComplete?: () => void;
}> = ({ badge, onAnimationComplete }) => {
  const scale = useSharedValue(0);
  const rotate = useSharedValue(0);

  React.useEffect(() => {
    scale.value = withSequence(
      withSpring(1.2, { damping: 8, stiffness: 100 }),
      withSpring(1, { damping: 15 })
    );
    rotate.value = withSequence(
      withSpring(15),
      withSpring(-15),
      withSpring(0)
    );

    if (onAnimationComplete) {
      const timeout = setTimeout(() => {
        onAnimationComplete();
      }, 1000);
      return () => clearTimeout(timeout);
    }
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: scale.value },
      { rotate: `${rotate.value}deg` },
    ],
  }));

  return (
    <Animated.View style={[styles.animatedContainer, animatedStyle]}>
      <View style={[styles.badge, styles.earnedBadge]}>
        <Text style={styles.largeIcon}>{badge.icon}</Text>
      </View>
      <Text style={styles.earnedName}>{badge.name}</Text>
      <Text style={styles.earnedDescription}>{badge.description}</Text>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: Spacing.xs,
  },
  badge: {
    borderRadius: BorderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.small,
  },
  icon: {
    textAlign: 'center',
  },
  name: {
    ...Typography.caption,
    textAlign: 'center',
    maxWidth: 80,
  },
  animatedContainer: {
    alignItems: 'center',
    padding: Spacing.xl,
  },
  earnedBadge: {
    width: 120,
    height: 120,
    backgroundColor: Colors.badge.gold,
  },
  largeIcon: {
    fontSize: 60,
  },
  earnedName: {
    ...Typography.title,
    color: Colors.text.primary,
    marginTop: Spacing.md,
  },
  earnedDescription: {
    ...Typography.body,
    color: Colors.text.secondary,
    textAlign: 'center',
    marginTop: Spacing.sm,
  },
});

export default BadgeDisplay;

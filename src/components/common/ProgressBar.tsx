import React, { useEffect } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { Colors, Spacing, BorderRadius, Animations } from '../../constants';
import { ProgressBarProps } from '../../types';

export const ProgressBar: React.FC<ProgressBarProps> = ({
  progress,
  color = Colors.progress.fill,
  trackColor = Colors.progress.track,
  height = 12,
  animated = true,
}) => {
  const progressWidth = useSharedValue(0);

  useEffect(() => {
    const clampedProgress = Math.min(Math.max(progress, 0), 100);
    if (animated) {
      progressWidth.value = withTiming(clampedProgress, {
        duration: Animations.normal,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
      });
    } else {
      progressWidth.value = clampedProgress;
    }
  }, [progress, animated]);

  const animatedStyle = useAnimatedStyle(() => ({
    width: `${progressWidth.value}%`,
  }));

  return (
    <View style={styles.container}>
      <View style={[styles.track, { backgroundColor: trackColor, height }]}>
        <Animated.View
          style={[
            styles.fill,
            { backgroundColor: color, height },
            animatedStyle,
          ]}
        />
      </View>
      <Text style={styles.percentage}>{Math.round(progress)}%</Text>
    </View>
  );
};

// Simplified version without percentage text
export const SimpleProgressBar: React.FC<Omit<ProgressBarProps, 'showPercentage'>> = ({
  progress,
  color = Colors.progress.fill,
  trackColor = Colors.progress.track,
  height = 8,
  animated = true,
}) => {
  const progressWidth = useSharedValue(0);

  useEffect(() => {
    const clampedProgress = Math.min(Math.max(progress, 0), 100);
    if (animated) {
      progressWidth.value = withTiming(clampedProgress, {
        duration: Animations.normal,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
      });
    } else {
      progressWidth.value = clampedProgress;
    }
  }, [progress, animated]);

  const animatedStyle = useAnimatedStyle(() => ({
    width: `${progressWidth.value}%`,
  }));

  return (
    <View style={[styles.track, { backgroundColor: trackColor, height }]}>
      <Animated.View
        style={[
          styles.fill,
          { backgroundColor: color, height },
          animatedStyle,
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  track: {
    flex: 1,
    borderRadius: BorderRadius.full,
    overflow: 'hidden',
  },
  fill: {
    borderRadius: BorderRadius.full,
  },
  percentage: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.text.secondary,
    minWidth: 35,
    textAlign: 'right',
  },
});

export default ProgressBar;

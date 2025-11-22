import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import Animated, {
  FadeIn,
  BounceIn,
  SlideInUp,
} from 'react-native-reanimated';

import { Button, AnimatedBadge } from '../../components/common';
import { Colors, Spacing, BorderRadius, Shadows, Typography } from '../../constants';
import { Modules } from '../../constants/modules';
import { useProgressStore, useBadgeStore, AllBadges } from '../../store';
import { RootStackParamList, Badge } from '../../types';

type NavigationProp = StackNavigationProp<RootStackParamList>;
type RouteType = RouteProp<RootStackParamList, 'Result'>;

const ResultScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteType>();
  const { gameState, moduleId } = route.params;

  const { progress, levelUp, totalScore, dailyStreak } = useProgressStore();
  const { checkAndAwardBadges, newBadge, clearNewBadge } = useBadgeStore();

  const [showBadge, setShowBadge] = useState(false);
  const [earnedBadge, setEarnedBadge] = useState<Badge | null>(null);

  const module = Modules.find((m) => m.id === moduleId);
  const moduleProgress = progress[moduleId];

  const passThreshold = 0.7; // 70% correct to pass
  const passRate = gameState.correctAnswers / gameState.totalQuestions;
  const passed = passRate >= passThreshold;

  useEffect(() => {
    if (passed) {
      levelUp(moduleId);

      // Check for new badges
      const newBadges = checkAndAwardBadges(
        moduleId,
        moduleProgress.currentLevel + 1,
        totalScore + gameState.score,
        dailyStreak
      );

      if (newBadges.length > 0) {
        setEarnedBadge(newBadges[0]);
        setTimeout(() => setShowBadge(true), 1500);
      }
    }
  }, []);

  const handlePlayAgain = () => {
    navigation.goBack();
  };

  const handleGoHome = () => {
    navigation.navigate('Home');
  };

  const handleBadgeAnimationComplete = () => {
    setShowBadge(false);
    clearNewBadge();
  };

  const getResultEmoji = () => {
    if (passRate === 1) return '🏆';
    if (passRate >= 0.8) return '🌟';
    if (passRate >= 0.6) return '👍';
    return '💪';
  };

  const getResultMessage = () => {
    if (passRate === 1) return "Mukammal! Barcha javoblar to'g'ri!";
    if (passRate >= 0.8) return "Ajoyib natija!";
    if (passed) return "Yaxshi! Level tugadi!";
    return "Yana harakat qiling!";
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Badge Animation Modal */}
      {showBadge && earnedBadge && (
        <View style={styles.badgeOverlay}>
          <AnimatedBadge
            badge={earnedBadge}
            onAnimationComplete={handleBadgeAnimationComplete}
          />
        </View>
      )}

      <View style={styles.content}>
        {/* Result Emoji */}
        <Animated.View entering={BounceIn.delay(200)}>
          <Text style={styles.emoji}>{getResultEmoji()}</Text>
        </Animated.View>

        {/* Result Message */}
        <Animated.Text
          entering={FadeIn.delay(400)}
          style={styles.message}
        >
          {getResultMessage()}
        </Animated.Text>

        {/* Score Card */}
        <Animated.View
          entering={SlideInUp.delay(600)}
          style={[
            styles.scoreCard,
            { backgroundColor: module?.primaryColor || Colors.button.primary },
          ]}
        >
          <View style={styles.scoreRow}>
            <View style={styles.scoreItem}>
              <Text style={styles.scoreValue}>{gameState.score}</Text>
              <Text style={styles.scoreLabel}>Ball</Text>
            </View>
            <View style={styles.scoreDivider} />
            <View style={styles.scoreItem}>
              <Text style={styles.scoreValue}>
                {gameState.correctAnswers}/{gameState.totalQuestions}
              </Text>
              <Text style={styles.scoreLabel}>To'g'ri</Text>
            </View>
            <View style={styles.scoreDivider} />
            <View style={styles.scoreItem}>
              <Text style={styles.scoreValue}>
                {Math.round(passRate * 100)}%
              </Text>
              <Text style={styles.scoreLabel}>Foiz</Text>
            </View>
          </View>
        </Animated.View>

        {/* Stats */}
        <Animated.View
          entering={SlideInUp.delay(800)}
          style={styles.statsContainer}
        >
          <View style={styles.statRow}>
            <Text style={styles.statIcon}>✅</Text>
            <Text style={styles.statText}>To'g'ri javoblar</Text>
            <Text style={styles.statValue}>{gameState.correctAnswers}</Text>
          </View>
          <View style={styles.statRow}>
            <Text style={styles.statIcon}>❌</Text>
            <Text style={styles.statText}>Xato javoblar</Text>
            <Text style={styles.statValue}>{gameState.wrongAnswers}</Text>
          </View>
          {passed && (
            <View style={styles.statRow}>
              <Text style={styles.statIcon}>⬆️</Text>
              <Text style={styles.statText}>Keyingi level</Text>
              <Text style={styles.statValue}>
                {Math.min(moduleProgress.currentLevel + 1, 10)}
              </Text>
            </View>
          )}
        </Animated.View>

        {/* Buttons */}
        <Animated.View
          entering={FadeIn.delay(1000)}
          style={styles.buttonContainer}
        >
          {!passed && (
            <Button
              title="Qayta o'ynash"
              onPress={handlePlayAgain}
              variant="secondary"
              icon="🔄"
            />
          )}
          <Button
            title="Bosh sahifa"
            onPress={handleGoHome}
            icon="🏠"
          />
        </Animated.View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.ui.background,
  },
  content: {
    flex: 1,
    padding: Spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: {
    fontSize: 80,
    marginBottom: Spacing.lg,
  },
  message: {
    ...Typography.title,
    color: Colors.text.primary,
    textAlign: 'center',
    marginBottom: Spacing.xl,
  },
  scoreCard: {
    width: '100%',
    borderRadius: BorderRadius.xl,
    padding: Spacing.xl,
    ...Shadows.medium,
  },
  scoreRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  scoreItem: {
    alignItems: 'center',
  },
  scoreValue: {
    ...Typography.title,
    fontSize: 28,
    color: Colors.text.white,
  },
  scoreLabel: {
    ...Typography.caption,
    color: Colors.text.white,
    opacity: 0.8,
    marginTop: Spacing.xs,
  },
  scoreDivider: {
    width: 1,
    height: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  statsContainer: {
    width: '100%',
    marginTop: Spacing.xl,
    backgroundColor: Colors.ui.card,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    ...Shadows.small,
  },
  statRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
  },
  statIcon: {
    fontSize: 18,
    marginRight: Spacing.md,
  },
  statText: {
    ...Typography.body,
    color: Colors.text.secondary,
    flex: 1,
  },
  statValue: {
    ...Typography.body,
    fontWeight: '700',
    color: Colors.text.primary,
  },
  buttonContainer: {
    width: '100%',
    marginTop: Spacing.xl,
    gap: Spacing.md,
  },
  badgeOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 100,
  },
});

export default ResultScreen;

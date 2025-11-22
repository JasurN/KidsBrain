import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { Header, SimpleProgressBar } from '../../components/common';
import { Colors, Spacing, BorderRadius, Shadows, Typography } from '../../constants';
import { Modules } from '../../constants/modules';
import { useUserStore, useProgressStore, useBadgeStore } from '../../store';
import { ModuleId } from '../../types';

const ParentDashboardScreen: React.FC = () => {
  const navigation = useNavigation();
  const { user } = useUserStore();
  const { progress, totalScore, dailyStreak } = useProgressStore();
  const { earnedBadges } = useBadgeStore();

  const handleBack = () => {
    navigation.goBack();
  };

  // Calculate statistics
  const totalQuestions = Object.values(progress).reduce(
    (sum, p) => sum + p.completedQuestions,
    0
  );

  const totalLevelsCompleted = Object.values(progress).reduce(
    (sum, p) => sum + (p.currentLevel - 1),
    0
  );

  const overallProgress = (totalLevelsCompleted / (Modules.length * 10)) * 100;

  // Find best and worst modules
  const moduleStats = Modules.map((module) => {
    const p = progress[module.id as ModuleId];
    return {
      ...module,
      score: p?.totalScore || 0,
      level: p?.currentLevel || 1,
      questions: p?.completedQuestions || 0,
    };
  }).sort((a, b) => b.score - a.score);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Header
        title="Ota-ona paneli"
        showBack
        onBackPress={handleBack}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Child Info */}
        <Animated.View
          entering={FadeInDown.duration(400)}
          style={styles.childCard}
        >
          <View style={styles.childAvatar}>
            <Text style={styles.childAvatarText}>
              {user?.name?.charAt(0).toUpperCase() || 'U'}
            </Text>
          </View>
          <View style={styles.childInfo}>
            <Text style={styles.childName}>{user?.name || 'Foydalanuvchi'}</Text>
            <Text style={styles.childAge}>{user?.age || 7} yosh</Text>
          </View>
        </Animated.View>

        {/* Overall Stats */}
        <Animated.View
          entering={FadeInDown.delay(100)}
          style={styles.statsCard}
        >
          <Text style={styles.cardTitle}>Umumiy statistika</Text>

          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{totalScore}</Text>
              <Text style={styles.statLabel}>Jami ball</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{dailyStreak}</Text>
              <Text style={styles.statLabel}>Kun streak</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{totalQuestions}</Text>
              <Text style={styles.statLabel}>Savol yechildi</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{earnedBadges.length}</Text>
              <Text style={styles.statLabel}>Badge olingan</Text>
            </View>
          </View>

          <View style={styles.progressSection}>
            <View style={styles.progressHeader}>
              <Text style={styles.progressLabel}>Umumiy progress</Text>
              <Text style={styles.progressPercent}>
                {Math.round(overallProgress)}%
              </Text>
            </View>
            <SimpleProgressBar
              progress={overallProgress}
              color={Colors.modules.matematika.primary}
              height={8}
            />
          </View>
        </Animated.View>

        {/* Module Performance */}
        <Animated.View
          entering={FadeInDown.delay(200)}
          style={styles.performanceCard}
        >
          <Text style={styles.cardTitle}>Modul natijalari</Text>

          {moduleStats.map((module, index) => (
            <View key={module.id} style={styles.moduleRow}>
              <View style={styles.moduleRank}>
                <Text style={styles.rankNumber}>{index + 1}</Text>
              </View>
              <Text style={styles.moduleIcon}>{module.icon}</Text>
              <View style={styles.moduleDetails}>
                <Text style={styles.moduleName}>{module.name}</Text>
                <Text style={styles.moduleStats}>
                  Level {module.level}/10 • {module.score} ball
                </Text>
              </View>
              <View
                style={[
                  styles.scoreIndicator,
                  { backgroundColor: module.primaryColor },
                ]}
              >
                <Text style={styles.scoreText}>{module.score}</Text>
              </View>
            </View>
          ))}
        </Animated.View>

        {/* Recommendations */}
        <Animated.View
          entering={FadeInDown.delay(300)}
          style={styles.recommendCard}
        >
          <Text style={styles.cardTitle}>Tavsiyalar</Text>

          <View style={styles.recommendItem}>
            <Text style={styles.recommendIcon}>📈</Text>
            <View style={styles.recommendText}>
              <Text style={styles.recommendTitle}>
                {moduleStats[moduleStats.length - 1]?.name} ga e'tibor bering
              </Text>
              <Text style={styles.recommendDesc}>
                Bu modul eng kam ball to'plangan
              </Text>
            </View>
          </View>

          <View style={styles.recommendItem}>
            <Text style={styles.recommendIcon}>🎯</Text>
            <View style={styles.recommendText}>
              <Text style={styles.recommendTitle}>
                Kundalik mini-testni o'ynang
              </Text>
              <Text style={styles.recommendDesc}>
                Har kunlik mashq uchun 5 daqiqa ajrating
              </Text>
            </View>
          </View>

          {dailyStreak < 3 && (
            <View style={styles.recommendItem}>
              <Text style={styles.recommendIcon}>🔥</Text>
              <View style={styles.recommendText}>
                <Text style={styles.recommendTitle}>
                  Streak ni davom ettiring
                </Text>
                <Text style={styles.recommendDesc}>
                  Har kuni o'ynash odat bo'lishiga yordam beradi
                </Text>
              </View>
            </View>
          )}
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.ui.background,
  },
  scrollContent: {
    paddingBottom: Spacing.xxl,
  },
  childCard: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: Spacing.lg,
    padding: Spacing.lg,
    backgroundColor: Colors.ui.card,
    borderRadius: BorderRadius.lg,
    ...Shadows.small,
  },
  childAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: Colors.ui.header,
    alignItems: 'center',
    justifyContent: 'center',
  },
  childAvatarText: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.text.white,
  },
  childInfo: {
    marginLeft: Spacing.md,
  },
  childName: {
    ...Typography.body,
    fontWeight: '700',
    color: Colors.text.primary,
  },
  childAge: {
    ...Typography.caption,
    color: Colors.text.secondary,
  },
  statsCard: {
    margin: Spacing.lg,
    marginTop: 0,
    padding: Spacing.lg,
    backgroundColor: Colors.ui.card,
    borderRadius: BorderRadius.lg,
    ...Shadows.small,
  },
  cardTitle: {
    ...Typography.body,
    fontWeight: '700',
    color: Colors.text.primary,
    marginBottom: Spacing.md,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  statItem: {
    width: '48%',
    backgroundColor: Colors.ui.backgroundSecondary,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
  },
  statValue: {
    ...Typography.title,
    color: Colors.ui.header,
  },
  statLabel: {
    ...Typography.caption,
    color: Colors.text.secondary,
    marginTop: Spacing.xs,
  },
  progressSection: {
    marginTop: Spacing.lg,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  },
  progressLabel: {
    ...Typography.body,
    color: Colors.text.secondary,
  },
  progressPercent: {
    ...Typography.body,
    fontWeight: '700',
    color: Colors.text.primary,
  },
  performanceCard: {
    margin: Spacing.lg,
    marginTop: 0,
    padding: Spacing.lg,
    backgroundColor: Colors.ui.card,
    borderRadius: BorderRadius.lg,
    ...Shadows.small,
  },
  moduleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.ui.backgroundSecondary,
  },
  moduleRank: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.ui.backgroundSecondary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.sm,
  },
  rankNumber: {
    ...Typography.caption,
    fontWeight: '700',
    color: Colors.text.secondary,
  },
  moduleIcon: {
    fontSize: 20,
    marginRight: Spacing.sm,
  },
  moduleDetails: {
    flex: 1,
  },
  moduleName: {
    ...Typography.body,
    color: Colors.text.primary,
  },
  moduleStats: {
    ...Typography.caption,
    color: Colors.text.secondary,
  },
  scoreIndicator: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.sm,
  },
  scoreText: {
    ...Typography.caption,
    fontWeight: '700',
    color: Colors.text.white,
  },
  recommendCard: {
    margin: Spacing.lg,
    marginTop: 0,
    padding: Spacing.lg,
    backgroundColor: Colors.ui.card,
    borderRadius: BorderRadius.lg,
    ...Shadows.small,
  },
  recommendItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: Spacing.sm,
  },
  recommendIcon: {
    fontSize: 24,
    marginRight: Spacing.md,
  },
  recommendText: {
    flex: 1,
  },
  recommendTitle: {
    ...Typography.body,
    color: Colors.text.primary,
  },
  recommendDesc: {
    ...Typography.caption,
    color: Colors.text.secondary,
    marginTop: Spacing.xs,
  },
});

export default ParentDashboardScreen;

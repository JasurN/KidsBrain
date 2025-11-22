import React from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Text,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { HomeHeader, ModuleCard, ProgressBar, Button } from '../../components/common';
import { Colors, Spacing, BorderRadius, Shadows, Typography } from '../../constants';
import { Modules } from '../../constants/modules';
import { useUserStore, useProgressStore } from '../../store';
import { RootStackParamList, ModuleId } from '../../types';

type NavigationProp = StackNavigationProp<RootStackParamList>;

const HomeScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { user } = useUserStore();
  const { progress, totalScore, dailyStreak } = useProgressStore();

  // Calculate overall progress
  const calculateOverallProgress = () => {
    const totalLevels = Modules.length * 10;
    const completedLevels = Object.values(progress).reduce(
      (sum, p) => sum + (p.currentLevel - 1),
      0
    );
    return (completedLevels / totalLevels) * 100;
  };

  const handleModulePress = (moduleId: ModuleId) => {
    navigation.navigate('ModuleLevels', { moduleId });
  };

  const handleProfilePress = () => {
    navigation.navigate('Profile');
  };

  const handleDailyChallengePress = () => {
    navigation.navigate('DailyChallenge');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.ui.background} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <HomeHeader
          userName={user?.name || 'Bolam'}
          onProfilePress={handleProfilePress}
        />

        {/* Stats Row */}
        <Animated.View
          entering={FadeInDown.delay(100).duration(400)}
          style={styles.statsContainer}
        >
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{totalScore}</Text>
            <Text style={styles.statLabel}>Ball</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{dailyStreak}</Text>
            <Text style={styles.statLabel}>Kun streak</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>
              {Math.round(calculateOverallProgress())}%
            </Text>
            <Text style={styles.statLabel}>Progress</Text>
          </View>
        </Animated.View>

        {/* Daily Challenge Button */}
        <Animated.View
          entering={FadeInDown.delay(200).duration(400)}
          style={styles.dailyChallengeContainer}
        >
          <TouchableOpacity
            style={styles.dailyChallengeButton}
            onPress={handleDailyChallengePress}
            activeOpacity={0.8}
          >
            <View style={styles.dailyChallengeContent}>
              <Text style={styles.dailyChallengeIcon}>🎯</Text>
              <View style={styles.dailyChallengeText}>
                <Text style={styles.dailyChallengeTitle}>
                  Bugungi Mini-Test
                </Text>
                <Text style={styles.dailyChallengeSubtitle}>
                  5 ta savol, 6 ta moduldan
                </Text>
              </View>
            </View>
            <Text style={styles.dailyChallengeArrow}>→</Text>
          </TouchableOpacity>
        </Animated.View>

        {/* Overall Progress */}
        <Animated.View
          entering={FadeInDown.delay(300).duration(400)}
          style={styles.progressSection}
        >
          <Text style={styles.sectionTitle}>Bugungi mashq</Text>
          <ProgressBar
            progress={calculateOverallProgress()}
            color={Colors.modules.matematika.primary}
          />
        </Animated.View>

        {/* Module Grid */}
        <View style={styles.moduleSection}>
          <Text style={styles.sectionTitle}>Modullar</Text>
          <View style={styles.moduleGrid}>
            {Modules.map((module, index) => {
              const moduleProgress = progress[module.id as ModuleId];
              const progressPercent = moduleProgress
                ? ((moduleProgress.currentLevel - 1) / 10) * 100
                : 0;

              return (
                <Animated.View
                  key={module.id}
                  entering={FadeInDown.delay(400 + index * 100).duration(400)}
                >
                  <ModuleCard
                    module={module}
                    progress={progressPercent}
                    onPress={() => handleModulePress(module.id as ModuleId)}
                  />
                </Animated.View>
              );
            })}
          </View>
        </View>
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
  statsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    marginHorizontal: Spacing.lg,
    padding: Spacing.lg,
    backgroundColor: Colors.ui.card,
    borderRadius: BorderRadius.xl,
    ...Shadows.medium,
  },
  statItem: {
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
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: Colors.progress.track,
  },
  dailyChallengeContainer: {
    marginHorizontal: Spacing.lg,
    marginTop: Spacing.lg,
  },
  dailyChallengeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.button.primary,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    ...Shadows.medium,
  },
  dailyChallengeContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dailyChallengeIcon: {
    fontSize: 32,
    marginRight: Spacing.md,
  },
  dailyChallengeText: {
    flex: 1,
  },
  dailyChallengeTitle: {
    ...Typography.body,
    fontWeight: '700',
    color: Colors.text.white,
  },
  dailyChallengeSubtitle: {
    ...Typography.caption,
    color: Colors.text.white,
    opacity: 0.8,
  },
  dailyChallengeArrow: {
    fontSize: 24,
    color: Colors.text.white,
  },
  progressSection: {
    marginHorizontal: Spacing.lg,
    marginTop: Spacing.xl,
  },
  sectionTitle: {
    ...Typography.body,
    fontWeight: '700',
    color: Colors.text.primary,
    marginBottom: Spacing.md,
  },
  moduleSection: {
    marginHorizontal: Spacing.lg,
    marginTop: Spacing.xl,
  },
  moduleGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: Spacing.md,
  },
});

export default HomeScreen;

import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { Header, BadgeDisplay, SimpleProgressBar } from '../../components/common';
import { Colors, Spacing, BorderRadius, Shadows, Typography } from '../../constants';
import { Modules } from '../../constants/modules';
import { useUserStore, useProgressStore, useBadgeStore, AllBadges } from '../../store';
import { RootStackParamList, ModuleId } from '../../types';

type NavigationProp = StackNavigationProp<RootStackParamList>;

const ProfileScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { user } = useUserStore();
  const { progress, totalScore, dailyStreak } = useProgressStore();
  const { earnedBadges } = useBadgeStore();

  const handleBack = () => {
    navigation.goBack();
  };

  const handleSettings = () => {
    navigation.navigate('Settings');
  };

  const handleParentDashboard = () => {
    navigation.navigate('ParentDashboard');
  };

  // Calculate total completed levels
  const totalCompletedLevels = Object.values(progress).reduce(
    (sum, p) => sum + (p.currentLevel - 1),
    0
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Header
        title="Profil"
        showBack
        onBackPress={handleBack}
        rightAction={
          <TouchableOpacity onPress={handleSettings}>
            <Text style={styles.settingsIcon}>⚙️</Text>
          </TouchableOpacity>
        }
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Profile Card */}
        <Animated.View
          entering={FadeInDown.duration(400)}
          style={styles.profileCard}
        >
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {user?.name?.charAt(0).toUpperCase() || 'U'}
            </Text>
          </View>
          <Text style={styles.userName}>{user?.name || 'Foydalanuvchi'}</Text>
          <Text style={styles.userAge}>{user?.age || 7} yosh</Text>

          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>{totalScore}</Text>
              <Text style={styles.statLabel}>Ball</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>{dailyStreak}</Text>
              <Text style={styles.statLabel}>Streak</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>{totalCompletedLevels}</Text>
              <Text style={styles.statLabel}>Level</Text>
            </View>
          </View>
        </Animated.View>

        {/* Module Progress */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Modul progressi</Text>
          {Modules.map((module, index) => {
            const moduleProgress = progress[module.id as ModuleId];
            const progressPercent = moduleProgress
              ? ((moduleProgress.currentLevel - 1) / 10) * 100
              : 0;

            return (
              <Animated.View
                key={module.id}
                entering={FadeInDown.delay(100 + index * 50)}
                style={styles.moduleProgressItem}
              >
                <View style={styles.moduleProgressHeader}>
                  <View style={styles.moduleInfo}>
                    <Text style={styles.moduleIcon}>{module.icon}</Text>
                    <Text style={styles.moduleName}>{module.name}</Text>
                  </View>
                  <Text style={styles.moduleLevel}>
                    Level {moduleProgress?.currentLevel || 1}/10
                  </Text>
                </View>
                <SimpleProgressBar
                  progress={progressPercent}
                  color={module.primaryColor}
                  height={6}
                />
              </Animated.View>
            );
          })}
        </View>

        {/* Badges */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Badgelar</Text>
          <View style={styles.badgesGrid}>
            {AllBadges.slice(0, 6).map((badge, index) => (
              <Animated.View
                key={badge.id}
                entering={FadeInDown.delay(400 + index * 50)}
              >
                <BadgeDisplay
                  badge={badge}
                  earned={earnedBadges.includes(badge.id)}
                  size="small"
                />
              </Animated.View>
            ))}
          </View>
        </View>

        {/* Parent Dashboard Button */}
        <Animated.View
          entering={FadeInDown.delay(700)}
          style={styles.parentButtonContainer}
        >
          <TouchableOpacity
            style={styles.parentButton}
            onPress={handleParentDashboard}
          >
            <Text style={styles.parentButtonIcon}>👨‍👩‍👧</Text>
            <View style={styles.parentButtonText}>
              <Text style={styles.parentButtonTitle}>Ota-ona paneli</Text>
              <Text style={styles.parentButtonSubtitle}>
                Progress va statistikani ko'ring
              </Text>
            </View>
            <Text style={styles.parentButtonArrow}>→</Text>
          </TouchableOpacity>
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
  settingsIcon: {
    fontSize: 24,
  },
  profileCard: {
    margin: Spacing.lg,
    padding: Spacing.xl,
    backgroundColor: Colors.ui.card,
    borderRadius: BorderRadius.xl,
    alignItems: 'center',
    ...Shadows.medium,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.ui.header,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
  },
  avatarText: {
    fontSize: 32,
    fontWeight: '700',
    color: Colors.text.white,
  },
  userName: {
    ...Typography.title,
    color: Colors.text.primary,
  },
  userAge: {
    ...Typography.body,
    color: Colors.text.secondary,
    marginTop: Spacing.xs,
  },
  statsRow: {
    flexDirection: 'row',
    marginTop: Spacing.lg,
    gap: Spacing.lg,
  },
  statBox: {
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
  },
  statNumber: {
    ...Typography.title,
    color: Colors.ui.header,
  },
  statLabel: {
    ...Typography.caption,
    color: Colors.text.secondary,
  },
  section: {
    paddingHorizontal: Spacing.lg,
    marginTop: Spacing.xl,
  },
  sectionTitle: {
    ...Typography.body,
    fontWeight: '700',
    color: Colors.text.primary,
    marginBottom: Spacing.md,
  },
  moduleProgressItem: {
    marginBottom: Spacing.md,
  },
  moduleProgressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  moduleInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  moduleIcon: {
    fontSize: 16,
    marginRight: Spacing.sm,
  },
  moduleName: {
    ...Typography.body,
    color: Colors.text.primary,
  },
  moduleLevel: {
    ...Typography.caption,
    color: Colors.text.secondary,
  },
  badgesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  parentButtonContainer: {
    paddingHorizontal: Spacing.lg,
    marginTop: Spacing.xl,
  },
  parentButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.ui.backgroundSecondary,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
  },
  parentButtonIcon: {
    fontSize: 28,
    marginRight: Spacing.md,
  },
  parentButtonText: {
    flex: 1,
  },
  parentButtonTitle: {
    ...Typography.body,
    fontWeight: '700',
    color: Colors.text.primary,
  },
  parentButtonSubtitle: {
    ...Typography.caption,
    color: Colors.text.secondary,
  },
  parentButtonArrow: {
    fontSize: 20,
    color: Colors.text.secondary,
  },
});

export default ProfileScreen;

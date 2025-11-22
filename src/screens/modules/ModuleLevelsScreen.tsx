import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { Header, SimpleProgressBar } from '../../components/common';
import { Colors, Spacing, BorderRadius, Shadows, Typography } from '../../constants';
import { Modules } from '../../constants/modules';
import { useProgressStore } from '../../store';
import { RootStackParamList, ModuleId } from '../../types';

type NavigationProp = StackNavigationProp<RootStackParamList>;
type RouteType = RouteProp<RootStackParamList, 'ModuleLevels'>;

const ModuleLevelsScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteType>();
  const { moduleId } = route.params;

  const { progress } = useProgressStore();
  const moduleProgress = progress[moduleId];

  const module = Modules.find((m) => m.id === moduleId);

  if (!module) {
    navigation.goBack();
    return null;
  }

  const handleLevelPress = (level: number) => {
    if (level <= moduleProgress.currentLevel) {
      navigation.navigate('Quiz', { moduleId, level });
    }
  };

  const handleBack = () => {
    navigation.goBack();
  };

  const getLevelStatus = (level: number) => {
    if (level < moduleProgress.currentLevel) return 'completed';
    if (level === moduleProgress.currentLevel) return 'current';
    return 'locked';
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Header
        title={module.name}
        showBack
        onBackPress={handleBack}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Module Info Card */}
        <Animated.View
          entering={FadeInDown.duration(400)}
          style={[styles.infoCard, { backgroundColor: module.primaryColor }]}
        >
          <Text style={styles.moduleIcon}>{module.icon}</Text>
          <Text style={styles.moduleName}>{module.name}</Text>
          <Text style={styles.moduleDescription}>{module.description}</Text>

          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>{moduleProgress.currentLevel - 1}</Text>
              <Text style={styles.statText}>Tugatilgan</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>{moduleProgress.totalScore}</Text>
              <Text style={styles.statText}>Ball</Text>
            </View>
          </View>

          <View style={styles.progressContainer}>
            <SimpleProgressBar
              progress={((moduleProgress.currentLevel - 1) / 10) * 100}
              color={module.secondaryColor}
              trackColor="rgba(255, 255, 255, 0.3)"
              height={8}
            />
          </View>
        </Animated.View>

        {/* Levels Grid */}
        <View style={styles.levelsSection}>
          <Text style={styles.sectionTitle}>Levellar</Text>
          <View style={styles.levelsGrid}>
            {Array.from({ length: 10 }, (_, i) => i + 1).map((level, index) => {
              const status = getLevelStatus(level);
              const isLocked = status === 'locked';

              return (
                <Animated.View
                  key={level}
                  entering={FadeInDown.delay(100 + index * 50).duration(300)}
                >
                  <TouchableOpacity
                    style={[
                      styles.levelCard,
                      status === 'completed' && {
                        backgroundColor: module.primaryColor,
                      },
                      status === 'current' && {
                        backgroundColor: Colors.ui.card,
                        borderColor: module.primaryColor,
                        borderWidth: 3,
                      },
                      status === 'locked' && styles.levelLocked,
                    ]}
                    onPress={() => handleLevelPress(level)}
                    disabled={isLocked}
                    activeOpacity={isLocked ? 1 : 0.7}
                  >
                    {status === 'completed' && (
                      <Text style={styles.checkmark}>✓</Text>
                    )}
                    {status === 'locked' && (
                      <Text style={styles.lockIcon}>🔒</Text>
                    )}
                    <Text
                      style={[
                        styles.levelNumber,
                        status === 'completed' && styles.levelNumberCompleted,
                        status === 'locked' && styles.levelNumberLocked,
                      ]}
                    >
                      {level}
                    </Text>
                    <Text
                      style={[
                        styles.levelLabel,
                        status === 'completed' && styles.levelLabelCompleted,
                        status === 'locked' && styles.levelLabelLocked,
                      ]}
                    >
                      Level
                    </Text>
                  </TouchableOpacity>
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
  infoCard: {
    margin: Spacing.lg,
    padding: Spacing.xl,
    borderRadius: BorderRadius.xl,
    alignItems: 'center',
    ...Shadows.large,
  },
  moduleIcon: {
    fontSize: 50,
    marginBottom: Spacing.md,
  },
  moduleName: {
    ...Typography.title,
    color: Colors.text.primary,
  },
  moduleDescription: {
    ...Typography.body,
    color: Colors.text.secondary,
    marginTop: Spacing.xs,
    textAlign: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    marginTop: Spacing.lg,
    gap: Spacing.xl,
  },
  statBox: {
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    borderRadius: BorderRadius.md,
  },
  statNumber: {
    ...Typography.title,
    color: Colors.text.primary,
  },
  statText: {
    ...Typography.caption,
    color: Colors.text.secondary,
  },
  progressContainer: {
    width: '100%',
    marginTop: Spacing.lg,
  },
  levelsSection: {
    paddingHorizontal: Spacing.lg,
  },
  sectionTitle: {
    ...Typography.body,
    fontWeight: '700',
    color: Colors.text.primary,
    marginBottom: Spacing.md,
  },
  levelsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  levelCard: {
    width: 70,
    height: 80,
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.ui.card,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.small,
  },
  levelLocked: {
    backgroundColor: Colors.ui.backgroundSecondary,
  },
  checkmark: {
    position: 'absolute',
    top: 4,
    right: 4,
    fontSize: 12,
    color: Colors.text.white,
  },
  lockIcon: {
    position: 'absolute',
    top: 4,
    right: 4,
    fontSize: 10,
  },
  levelNumber: {
    ...Typography.title,
    color: Colors.text.primary,
  },
  levelNumberCompleted: {
    color: Colors.text.white,
  },
  levelNumberLocked: {
    color: Colors.text.light,
  },
  levelLabel: {
    ...Typography.label,
    color: Colors.text.secondary,
  },
  levelLabelCompleted: {
    color: Colors.text.white,
    opacity: 0.8,
  },
  levelLabelLocked: {
    color: Colors.text.light,
  },
});

export default ModuleLevelsScreen;

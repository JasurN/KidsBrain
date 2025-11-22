import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

import { Header } from '../../components/common';
import { Colors, Spacing, BorderRadius, Shadows, Typography } from '../../constants';
import { useSettingsStore, useUserStore } from '../../store';
import { authService } from '../../services';

const SettingsScreen: React.FC = () => {
  const navigation = useNavigation();
  const { clearUser } = useUserStore();
  const {
    soundEnabled,
    musicEnabled,
    notificationsEnabled,
    language,
    toggleSound,
    toggleMusic,
    toggleNotifications,
    setLanguage,
  } = useSettingsStore();

  const handleBack = () => {
    navigation.goBack();
  };

  const handleLogout = async () => {
    try {
      await authService.signOut();
      clearUser();
      // Navigate to login screen or home
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const languages = [
    { code: 'uz', name: "O'zbek" },
    { code: 'ru', name: 'Русский' },
    { code: 'en', name: 'English' },
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Header
        title="Sozlamalar"
        showBack
        onBackPress={handleBack}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Sound Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ovoz</Text>

          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingIcon}>🔊</Text>
              <Text style={styles.settingLabel}>Tovushlar</Text>
            </View>
            <Switch
              value={soundEnabled}
              onValueChange={toggleSound}
              trackColor={{
                false: Colors.progress.track,
                true: Colors.modules.matematika.primary,
              }}
              thumbColor={Colors.text.white}
            />
          </View>

          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingIcon}>🎵</Text>
              <Text style={styles.settingLabel}>Musiqa</Text>
            </View>
            <Switch
              value={musicEnabled}
              onValueChange={toggleMusic}
              trackColor={{
                false: Colors.progress.track,
                true: Colors.modules.matematika.primary,
              }}
              thumbColor={Colors.text.white}
            />
          </View>
        </View>

        {/* Notifications */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Bildirishnomalar</Text>

          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingIcon}>🔔</Text>
              <View>
                <Text style={styles.settingLabel}>Push bildirishnomalar</Text>
                <Text style={styles.settingDesc}>
                  Kundalik mini-test eslatmalari
                </Text>
              </View>
            </View>
            <Switch
              value={notificationsEnabled}
              onValueChange={toggleNotifications}
              trackColor={{
                false: Colors.progress.track,
                true: Colors.modules.matematika.primary,
              }}
              thumbColor={Colors.text.white}
            />
          </View>
        </View>

        {/* Language */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Til</Text>

          {languages.map((lang) => (
            <TouchableOpacity
              key={lang.code}
              style={styles.languageRow}
              onPress={() => setLanguage(lang.code as 'uz' | 'ru' | 'en')}
            >
              <Text style={styles.languageName}>{lang.name}</Text>
              {language === lang.code && (
                <Text style={styles.checkmark}>✓</Text>
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* About */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Haqida</Text>

          <TouchableOpacity style={styles.aboutRow}>
            <Text style={styles.settingIcon}>📄</Text>
            <Text style={styles.settingLabel}>Foydalanish shartlari</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.aboutRow}>
            <Text style={styles.settingIcon}>🔒</Text>
            <Text style={styles.settingLabel}>Maxfiylik siyosati</Text>
          </TouchableOpacity>

          <View style={styles.aboutRow}>
            <Text style={styles.settingIcon}>ℹ️</Text>
            <View>
              <Text style={styles.settingLabel}>Versiya</Text>
              <Text style={styles.settingDesc}>1.0.0</Text>
            </View>
          </View>
        </View>

        {/* Logout */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Chiqish</Text>
        </TouchableOpacity>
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
  section: {
    marginTop: Spacing.lg,
    marginHorizontal: Spacing.lg,
    backgroundColor: Colors.ui.card,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    ...Shadows.small,
  },
  sectionTitle: {
    ...Typography.caption,
    fontWeight: '700',
    color: Colors.text.secondary,
    textTransform: 'uppercase',
    marginBottom: Spacing.sm,
    paddingHorizontal: Spacing.sm,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.ui.backgroundSecondary,
  },
  settingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    fontSize: 20,
    marginRight: Spacing.md,
  },
  settingLabel: {
    ...Typography.body,
    color: Colors.text.primary,
  },
  settingDesc: {
    ...Typography.caption,
    color: Colors.text.secondary,
    marginTop: 2,
  },
  languageRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.ui.backgroundSecondary,
  },
  languageName: {
    ...Typography.body,
    color: Colors.text.primary,
  },
  checkmark: {
    fontSize: 18,
    color: Colors.modules.matematika.primary,
    fontWeight: '700',
  },
  aboutRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.ui.backgroundSecondary,
  },
  logoutButton: {
    margin: Spacing.lg,
    padding: Spacing.lg,
    backgroundColor: Colors.feedback.wrong,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
  },
  logoutText: {
    ...Typography.button,
    color: Colors.text.white,
  },
});

export default SettingsScreen;

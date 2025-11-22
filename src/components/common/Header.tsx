import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors, Spacing, Typography } from '../../constants';

interface HeaderProps {
  title?: string;
  greeting?: string;
  userName?: string;
  showBack?: boolean;
  onBackPress?: () => void;
  rightAction?: React.ReactNode;
}

export const Header: React.FC<HeaderProps> = ({
  title,
  greeting,
  userName,
  showBack,
  onBackPress,
  rightAction,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.leftContainer}>
        {showBack && (
          <TouchableOpacity onPress={onBackPress} style={styles.backButton}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
        )}

        {greeting && userName ? (
          <View>
            <Text style={styles.greeting}>{greeting}</Text>
            <Text style={styles.userName}>{userName}!</Text>
          </View>
        ) : (
          <Text style={styles.title}>{title}</Text>
        )}
      </View>

      {rightAction && (
        <View style={styles.rightContainer}>
          {rightAction}
        </View>
      )}
    </View>
  );
};

// Home screen specific header
export const HomeHeader: React.FC<{
  userName: string;
  onProfilePress: () => void;
}> = ({ userName, onProfilePress }) => {
  return (
    <View style={styles.homeHeader}>
      <View>
        <Text style={styles.greeting}>Salom,</Text>
        <Text style={styles.userName}>{userName}!</Text>
        <Text style={styles.subtitle}>Bugun nima o'rganamiz?</Text>
      </View>

      <TouchableOpacity onPress={onProfilePress} style={styles.avatar}>
        <Text style={styles.avatarText}>
          {userName.charAt(0).toUpperCase()}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.ui.background,
  },
  leftContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rightContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    marginRight: Spacing.md,
    padding: Spacing.sm,
  },
  backIcon: {
    fontSize: 24,
    color: Colors.text.primary,
  },
  title: {
    ...Typography.header,
    color: Colors.text.primary,
  },
  greeting: {
    ...Typography.body,
    color: Colors.text.secondary,
  },
  userName: {
    ...Typography.title,
    color: Colors.ui.header,
  },
  subtitle: {
    ...Typography.body,
    color: Colors.text.secondary,
    marginTop: Spacing.xs,
  },
  homeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.lg,
    backgroundColor: Colors.ui.background,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: Colors.ui.header,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.text.white,
  },
});

export default Header;

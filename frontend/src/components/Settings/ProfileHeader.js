import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, typography, spacing, borderRadius } from '../../constants/theme';

const ProfileHeader = ({ user }) => {
  if (!user) {
    return (
      <LinearGradient colors={colors.gradientPrimary} style={styles.container}>
        <View style={styles.content}>
          <View style={styles.avatarContainer}>
            <Ionicons name="person-outline" size={32} color={colors.textSecondary} />
          </View>
          <Text style={styles.loadingText}>Loading...</Text>
        </View>
      </LinearGradient>
    );
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long' 
    });
  };

  return (
    <LinearGradient colors={colors.gradientPrimary} style={styles.container}>
      <View style={styles.content}>
        <View style={styles.avatarContainer}>
          <Ionicons name="person" size={32} color={colors.textPrimary} />
        </View>
        <View style={styles.userInfo}>
          <Text style={styles.username}>{user.username}</Text>
          <Text style={styles.email}>{user.email}</Text>
          <Text style={styles.memberSince}>
            Member since {formatDate(user.createdAt)}
          </Text>
        </View>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.lg,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.lg,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.surfaceSecondary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.lg,
  },
  userInfo: {
    flex: 1,
  },
  username: {
    ...typography.h3,
    color: colors.textPrimary,
    marginBottom: spacing.xs / 2,
  },
  email: {
    ...typography.body,
    color: colors.textPrimary,
    opacity: 0.9,
    marginBottom: spacing.xs / 2,
  },
  memberSince: {
    ...typography.caption,
    color: colors.textPrimary,
    opacity: 0.7,
  },
  loadingText: {
    ...typography.body,
    color: colors.textSecondary,
    marginLeft: spacing.md,
  },
});

export default ProfileHeader;
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, typography, spacing, borderRadius } from '../../constants/theme';
import CustomModal from './CustomModal';

export default function UserChip({ user, size = 'medium', style, interactive = true }) {
  const [showUserModal, setShowUserModal] = useState(false);
  const isSmall = size === 'small';
  const isLarge = size === 'large';

  const getInitials = (username) => {
    if (!username) return '?';
    return username.substring(0, 2).toUpperCase();
  };

  const getBuildBadge = (buildCount) => {
    if (buildCount < 5) return { text: 'New Builder', color: colors.primary };
    if (buildCount <= 15) return { text: 'Keeb Enthusiast', color: colors.success };
    return { text: 'Keeb Expert', color: colors.warning };
  };

  const getJoinBadge = (joinTier) => {
    const tierMap = {
      'recently': { text: 'Joined Recently', color: colors.primaryLight },
      '3+': { text: '3+ Days', color: colors.surfaceTertiary },
      '10+': { text: '10+ Days', color: colors.surfaceTertiary },
      '50+': { text: '50+ Days', color: colors.surfaceTertiary },
      '100+': { text: '100+ Days', color: colors.surfaceTertiary },
      '200+': { text: '200+ Days', color: colors.surfaceTertiary },
      '500+': { text: '500+ Days', color: colors.surfaceTertiary },
      '1000+': { text: '1000+ Days', color: colors.warning },
    };
    return tierMap[joinTier] || null;
  };

  const handleLongPress = () => {
    if (interactive) {
      setShowUserModal(true);
    }
  };

  const chipStyles = [
    styles.chip,
    isSmall && styles.chipSmall,
    isLarge && styles.chipLarge,
    style
  ];

  return (
    <>
      <TouchableOpacity 
        style={chipStyles} 
        onLongPress={interactive ? handleLongPress : undefined}
        activeOpacity={0.8}
        delayLongPress={500}
        disabled={!interactive}
      >
        <LinearGradient
          colors={[colors.surface, colors.surfaceSecondary]}
          style={[styles.chipGradient, isSmall && styles.chipGradientSmall, isLarge && styles.chipGradientLarge]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={[styles.avatarKeycap, isSmall && styles.avatarKeycapSmall, isLarge && styles.avatarKeycapLarge]}>
            {user?.profilePicture ? (
              <Image 
                source={{ uri: user.profilePicture }} 
                style={[styles.avatar, isSmall && styles.avatarSmall, isLarge && styles.avatarLarge]}
              />
            ) : (
              <Text style={[styles.avatarText, isSmall && styles.avatarTextSmall, isLarge && styles.avatarTextLarge]}>
                {getInitials(user?.username)}
              </Text>
            )}
          </View>
          
          <View style={styles.userInfo}>
            <Text style={[styles.username, isSmall && styles.usernameSmall, isLarge && styles.usernameLarge]} numberOfLines={1}>
              {user?.username || 'Unknown User'}
            </Text>
            
            {!isSmall && (
              <View style={styles.badgesContainer}>
                {user?.buildCount !== undefined && (
                  <View style={styles.keycapBadge}>
                    <Text style={styles.keycapBadgeText}>
                      {getBuildBadge(user.buildCount).text.toUpperCase()}
                    </Text>
                  </View>
                )}
                {user?.joinTier && getJoinBadge(user.joinTier) && (
                  <View style={styles.keycapBadge}>
                    <Text style={styles.keycapBadgeText}>
                      {getJoinBadge(user.joinTier).text.toUpperCase()}
                    </Text>
                  </View>
                )}
                {user?.support && (
                  <View style={styles.keycapBadge}>
                    <Text style={styles.keycapBadgeText}>
                      SUPPORTER
                    </Text>
                  </View>
                )}
              </View>
            )}
          </View>
        </LinearGradient>
      </TouchableOpacity>

      {interactive && (
        <CustomModal
          visible={showUserModal}
          title=""
          message={
            <View style={styles.modalContent}>
              {/* 1. Username Section */}
              <View style={styles.modalUsernameSection}>
                <Text style={styles.modalUsernameText} numberOfLines={1}>{user?.username || 'User'}</Text>
              </View>
              
              {/* 2. Badges Section */}
              <View style={styles.modalBadgeRow}>
                {user?.buildCount >= 10 && (
                  <View style={styles.modalUserBadge}>
                    <Text style={styles.modalUserBadgeText}>KEEB ENTHUSIAST</Text>
                  </View>
                )}
                {user?.support && (
                  <View style={styles.modalUserBadge}>
                    <Text style={styles.modalUserBadgeText}>FIRST USER</Text>
                  </View>
                )}
              </View>
              
              {/* 3. Separator */}
              <View style={styles.modalSeparator} />
              
              {/* 4. Stats Keycaps */}
              <View style={styles.modalStatsRow}>
                <View style={[styles.modalActionKeycap, styles.modalActionKeycapLeft]}>
                  <Text style={styles.modalActionLabel}>Builds</Text>
                  <Text style={styles.modalActionValue}>{user?.buildCount || 0}</Text>
                </View>
                
                <View style={[styles.modalActionKeycap, styles.modalActionKeycapRight]}>
                  <Text style={styles.modalActionLabel}>Member</Text>
                  <Text style={styles.modalActionValue}>
                    {user?.joinTier ? getJoinBadge(user.joinTier)?.text.replace(' Days', 'D').replace('Joined ', '') || 'Active' : 'Active'}
                  </Text>
                </View>
              </View>
            </View>
          }
          confirmText="ESC"
          onlyConfirm
          onConfirm={() => setShowUserModal(false)}
          onCancel={() => setShowUserModal(false)}
        />
      )}
    </>
  );
}

const styles = StyleSheet.create({
  chip: {
    borderRadius: 24,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  chipSmall: {
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  chipLarge: {
    borderRadius: 28,
    borderColor: colors.primary,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
  chipGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  chipGradientSmall: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  chipGradientLarge: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  avatarKeycap: {
    width: 32,
    height: 32,
    backgroundColor: colors.surfaceTertiary,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: colors.border,
    borderBottomWidth: 3,
    borderBottomColor: colors.primary,
    borderRightWidth: 2,
    borderRightColor: colors.border + '80',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.sm,
    shadowColor: '#000',
    shadowOffset: { width: 1, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 1,
    elevation: 3,
  },
  avatarKeycapSmall: {
    width: 24,
    height: 24,
    borderRadius: 4,
    borderBottomWidth: 2,
    borderRightWidth: 1,
    marginRight: spacing.xs,
  },
  avatarKeycapLarge: {
    width: 40,
    height: 40,
    borderRadius: 8,
    borderBottomWidth: 4,
    borderRightWidth: 3,
    marginRight: spacing.md,
  },
  avatar: {
    width: 28,
    height: 28,
    borderRadius: 4,
  },
  avatarSmall: {
    width: 20,
    height: 20,
    borderRadius: 3,
  },
  avatarLarge: {
    width: 36,
    height: 36,
    borderRadius: 6,
  },
  avatarText: {
    ...typography.caption,
    color: colors.textPrimary,
    fontWeight: '700',
    fontSize: 12,
    fontFamily: 'monospace',
  },
  avatarTextSmall: {
    fontSize: 10,
  },
  avatarTextLarge: {
    fontSize: 14,
  },
  userInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  username: {
    ...typography.body,
    color: colors.textPrimary,
    fontWeight: '600',
    marginBottom: 2,
  },
  usernameSmall: {
    ...typography.bodySmall,
    marginBottom: 0,
  },
  usernameLarge: {
    ...typography.h4,
  },
  badgesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  keycapBadge: {
    backgroundColor: colors.surfaceTertiary,
    paddingHorizontal: spacing.xs,
    paddingVertical: 2,
    borderRadius: borderRadius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    borderBottomWidth: 2,
    borderBottomColor: colors.primary,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1,
    elevation: 2,
  },
  keycapBadgeText: {
    ...typography.caption,
    color: colors.textSecondary,
    fontFamily: 'monospace',
    fontWeight: '600',
    fontSize: 9,
    textAlign: 'center',
  },
  modalContent: {
    width: '100%',
  },
  modalUsernameSection: {
    marginBottom: spacing.sm,
    width: '100%',
    alignItems: 'center',
  },
  modalUsernameText: {
    ...typography.h2,
    color: colors.textPrimary,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  modalBadgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.md,
    justifyContent: 'flex-start',
  },
  modalUserBadge: {
    backgroundColor: colors.surfaceTertiary,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  modalUserBadgeText: {
    ...typography.caption,
    color: colors.textSecondary,
    fontFamily: 'monospace',
    fontWeight: '600',
    textAlign: 'center',
  },
  modalSeparator: {
    height: 1,
    backgroundColor: colors.border,
    marginBottom: 0,
    opacity: 0.9,
  },
  modalStatsRow: {
    flexDirection: 'row',
  },
  modalActionKeycap: {
    flex: 1,
    backgroundColor: colors.surfaceTertiary,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1,
    elevation: 2,
  },
  modalActionKeycapLeft: {
    borderRightWidth: 0.5,
    borderRightColor: colors.border,
  },
  modalActionKeycapRight: {
    borderLeftWidth: 0.5,
    borderLeftColor: colors.border,
  },
  modalActionLabel: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    fontWeight: '600',
    fontFamily: 'monospace',
    fontSize: 11,
  },
  modalActionValue: {
    ...typography.body,
    color: colors.textPrimary,
    fontWeight: '700',
    fontFamily: 'monospace',
    fontSize: 16,
  },
});
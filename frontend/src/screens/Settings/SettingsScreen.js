import React, { useState, useEffect } from 'react';
import { 
  View, 
  ScrollView, 
  StyleSheet, 
  Alert, 
  TouchableOpacity, 
  Text,
  Switch 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { useBuildLogs } from '../../context/BuildLogContext';
import { updateMarketingPreference } from '../../api/user';
import { 
  ProfileHeader, 
  SettingsSection, 
  SettingsItem, 
  ChangeUsernameModal,
  ChangePasswordModal
} from '../../components/Settings';
import { colors, typography, spacing, borderRadius } from '../../constants/theme';

const SettingsScreen = () => {
  const { user, logout, refreshProfile } = useAuth();
  const { showToast } = useToast();
  const { buildLogs } = useBuildLogs();
  const [showChangeUsernameModal, setShowChangeUsernameModal] = useState(false);
  const [showChangePasswordModal, setShowChangePasswordModal] = useState(false);
  const [promotionalEmails, setPromotionalEmails] = useState(user?.marketing || false);

  useEffect(() => {
    setPromotionalEmails(user?.marketing || false);
  }, [user?.marketing]);

  const isKeebEnthusiast = buildLogs?.length >= 10;
  const isFirstUser = user?.createdAt && new Date(user.createdAt) < new Date('2025-09-30');

  const renderBadges = () => {
    const badges = [];
    
    if (isKeebEnthusiast) {
      badges.push(
        <View key="enthusiast" style={styles.userBadge}>
          <Text style={styles.userBadgeText}>KEEB ENTHUSIAST</Text>
        </View>
      );
    }
    
    if (isFirstUser) {
      badges.push(
        <View key="first-user" style={styles.userBadge}>
          <Text style={styles.userBadgeText}>FIRST USER</Text>
        </View>
      );
    }
    
    return badges;
  };

  const handleLogout = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Sign Out', 
          style: 'destructive',
          onPress: logout 
        },
      ]
    );
  };

  const handleMarketingToggle = async (value) => {
    try {
      setPromotionalEmails(value);
      await updateMarketingPreference(value);
      await refreshProfile();
      showToast(value ? 'Marketing emails enabled' : 'Marketing emails disabled', 'success');
    } catch (error) {
      setPromotionalEmails(!value);
      showToast('Failed to update marketing preference', 'error');
    }
  };


  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={['top']}>
      <StatusBar style="light" />
      <LinearGradient
        colors={[colors.background, colors.backgroundSecondary]}
        style={styles.container}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      >
        <View style={styles.headerBar}>
          <View style={styles.keycapRow}>
            <View style={styles.keycap}>
              <Text style={styles.keycapText}>K</Text>
            </View>
            <View style={styles.keycap}>
              <Text style={styles.keycapText}>E</Text>
            </View>
            <View style={styles.keycap}>
              <Text style={styles.keycapText}>E</Text>
            </View>
            <View style={styles.keycap}>
              <Text style={styles.keycapText}>B</Text>
            </View>
            <View style={styles.keycap}>
              <Text style={styles.keycapText}>U</Text>
            </View>
            <View style={styles.keycap}>
              <Text style={styles.keycapText}>I</Text>
            </View>
            <View style={styles.keycap}>
              <Text style={styles.keycapText}>L</Text>
            </View>
            <View style={styles.keycap}>
              <Text style={styles.keycapText}>D</Text>
            </View>
            <View style={styles.keycap}>
              <Text style={styles.keycapText}>E</Text>
            </View>
            <View style={styles.keycap}>
              <Text style={styles.keycapText}>R</Text>
            </View>
          </View>
        </View>
        <ScrollView 
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* User Profile Chip */}
          <View style={styles.userChip}>
            <LinearGradient
              colors={[colors.surface, colors.surfaceSecondary]}
              style={styles.userChipGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <View style={styles.usernameSection}>
                <Text style={styles.emailText}>{user?.email}</Text>
                <Text style={styles.usernameText}>{user?.username || 'User'}</Text>
              </View>
              
              <View style={styles.badgeRow}>
                {renderBadges()}
              </View>
              
              <View style={styles.separator} />
              
              <View style={styles.userActions}>
                <TouchableOpacity 
                  style={[styles.actionKeycap, styles.actionKeycapLeft]}
                  onPress={() => setShowChangeUsernameModal(true)}
                  activeOpacity={0.8}
                >
                  <Ionicons name="person-outline" size={16} color={colors.textPrimary} />
                  <Text style={styles.actionText}>Username</Text>
                </TouchableOpacity>
                
                <TouchableOpacity 
                  style={[styles.actionKeycap, styles.actionKeycapRight]}
                  onPress={() => setShowChangePasswordModal(true)}
                  activeOpacity={0.8}
                >
                  <Ionicons name="lock-closed-outline" size={16} color={colors.textPrimary} />
                  <Text style={styles.actionText}>Password</Text>
                </TouchableOpacity>
              </View>
            </LinearGradient>
          </View>

          {/* Sign Out Button */}
          <TouchableOpacity style={styles.signOutButton} onPress={handleLogout} activeOpacity={0.8}>
            <LinearGradient
              colors={[colors.error + '15', colors.error + '25']}
              style={styles.signOutGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Ionicons name="log-out-outline" size={24} color={colors.error} />
              <Text style={styles.signOutText}>Sign Out</Text>
            </LinearGradient>
          </TouchableOpacity>

          {/* Promotional Emails Toggle */}
          <View style={styles.emailToggleChip}>
            <LinearGradient
              colors={[colors.surface, colors.surfaceSecondary]}
              style={styles.emailToggleGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <View style={styles.toggleHeader}>
                <View style={styles.toggleKeycap}>
                  <Ionicons name="mail-outline" size={20} color={colors.primary} />
                </View>
                <View style={styles.toggleInfo}>
                  <Text style={styles.toggleTitle}>Keeb Updates</Text>
                  <Text style={styles.toggleSubtitle}>Latest gear & community news</Text>
                </View>
                <Switch
                  testID="marketing-toggle"
                  value={promotionalEmails}
                  onValueChange={handleMarketingToggle}
                  trackColor={{ false: colors.surfaceTertiary, true: colors.primary + '40' }}
                  thumbColor={promotionalEmails ? colors.primary : colors.textSecondary}
                  ios_backgroundColor={colors.surfaceTertiary}
                />
              </View>
            </LinearGradient>
          </View>
        </ScrollView>

        {/* Modals */}
        <ChangeUsernameModal
          visible={showChangeUsernameModal}
          onClose={() => setShowChangeUsernameModal(false)}
        />
        
        <ChangePasswordModal
          visible={showChangePasswordModal}
          onClose={() => setShowChangePasswordModal(false)}
        />
      </LinearGradient>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  headerBar: {
    height: 40,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
    elevation: 1,
  },
  keycapRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  keycap: {
    width: 24,
    height: 24,
    backgroundColor: colors.surfaceTertiary,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: colors.border,
    borderBottomWidth: 2,
    borderBottomColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1,
    elevation: 2,
  },
  keycapText: {
    fontSize: 10,
    textAlign: 'center',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xl + 20,
  },
  userChip: {
    marginBottom: spacing.lg,
    borderRadius: 24,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: colors.primary,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
  userChipGradient: {
    paddingTop: spacing.xs,
    paddingBottom: spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  usernameSection: {
    marginBottom: spacing.sm,
    width: '100%',
    alignItems: 'center',
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.md,
    justifyContent: 'flex-start',
  },
  separator: {
    height: 1,
    backgroundColor: colors.border,
    marginBottom: 0,
    opacity: 0.9,
  },
  usernameText: {
    ...typography.h2,
    color: colors.textPrimary,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  emailText: {
    ...typography.caption,
    color: colors.textTertiary,
    fontSize: 11,
    opacity: 1,
    textAlign: 'right',
    alignSelf: 'flex-end',
  },
  userBadge: {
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
  userBadgeText: {
    ...typography.caption,
    color: colors.textSecondary,
    fontFamily: 'monospace',
    fontWeight: '600',
    textAlign: 'center',
  },
  userActions: {
    flexDirection: 'row',
    marginHorizontal: -spacing.lg,
    marginBottom: -spacing.lg,
  },
  actionKeycap: {
    flex: 1,
    backgroundColor: colors.surfaceTertiary,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1,
    elevation: 2,
  },
  actionKeycapLeft: {
    borderRightWidth: 0.5,
    borderRightColor: colors.border,
  },
  actionKeycapRight: {
    borderLeftWidth: 0.5,
    borderLeftColor: colors.border,
  },
  actionText: {
    ...typography.bodySmall,
    color: colors.textPrimary,
    fontWeight: '600',
    fontFamily: 'monospace',
  },
  emailToggleChip: {
    marginBottom: spacing.lg,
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
  emailToggleGradient: {
    padding: spacing.md,
  },
  toggleHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  toggleKeycap: {
    width: 40,
    height: 40,
    backgroundColor: colors.surfaceTertiary,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: colors.border,
    borderBottomWidth: 4,
    borderBottomColor: colors.primary,
    borderRightWidth: 2,
    borderRightColor: colors.border + '80',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 1, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 2,
    elevation: 4,
  },
  toggleInfo: {
    flex: 1,
  },
  toggleTitle: {
    ...typography.body,
    color: colors.textPrimary,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  toggleSubtitle: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    lineHeight: 16,
  },
  signOutButton: {
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: colors.error + '40',
    shadowColor: colors.error,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
    marginBottom: spacing.lg,
  },
  signOutGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
  },
  signOutText: {
    ...typography.h4,
    color: colors.error,
    fontWeight: '700',
  },
});

export default SettingsScreen;

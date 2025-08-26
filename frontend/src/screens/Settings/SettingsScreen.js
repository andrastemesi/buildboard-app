import React, { useState, useEffect } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Alert,
  TouchableOpacity,
  Text,
  Switch,
  Linking,
  TextInput
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { useBuildLogs } from '../../context/BuildLogContext';
import { updateMarketingPreference, deleteAccount } from '../../api/user';
import {
  ProfileHeader,
  SettingsSection,
  SettingsItem,
  ChangeUsernameModal,
  ChangePasswordModal
} from '../../components/Settings';
import { colors, typography, spacing, borderRadius } from '../../constants/theme';
import { getUserBadges } from '../../utils/userBadges';

const SettingsScreen = () => {
  const { user, logout, refreshProfile } = useAuth();
  const { showToast } = useToast();
  const { buildLogs } = useBuildLogs();
  const [showChangeUsernameModal, setShowChangeUsernameModal] = useState(false);
  const [showChangePasswordModal, setShowChangePasswordModal] = useState(false);
  const [showDeleteAccountModal, setShowDeleteAccountModal] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState('');
  const [promotionalEmails, setPromotionalEmails] = useState(user?.marketing || false);

  useEffect(() => {
    setPromotionalEmails(user?.marketing || false);
  }, [user?.marketing]);

  const renderBadges = () => {
    const badges = getUserBadges(user, buildLogs?.length);

    return badges.map((badge) => (
      <View
        key={badge.key}
        style={styles.userBadge}
      >
        <Text style={styles.userBadgeText}>
          {badge.text}
        </Text>
      </View>
    ));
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

  const handleInstagramPress = () => {
    Linking.openURL('https://www.instagram.com/keebuilder?igsh=MXh0emg1c2pzMnJseA==');
  };

  const handleTwitterPress = () => {
    Linking.openURL('https://x.com/keebuilder37857');
  };

  const handleFacebookPress = () => {
    Linking.openURL('https://www.facebook.com/share/1A49tPnZtA/');
  };

  const handleWebsitePress = () => {
    Linking.openURL('https://www.keebuilder.com');
  };

  const handleEmailPress = () => {
    Linking.openURL('mailto:support@keebuilder.com');
  };

  const openTermsOfService = () => {
    Linking.openURL('https://keebuilder.notion.site/ebd/257397c1cfd980638fa4e0d2e0ad1342');
  };

  const openPrivacyPolicy = () => {
    Linking.openURL('https://keebuilder.notion.site/ebd/257397c1cfd980d1926acad436c4db75');
  };

  const handleDeleteAccount = () => {
    setDeleteConfirmText('');
    setShowDeleteAccountModal(true);
  };

  const confirmDeleteAccount = async () => {
    if (deleteConfirmText.toLowerCase().trim() !== 'understand') {
      showToast('Please type "understand" to confirm', 'error');
      return;
    }

    try {
      await deleteAccount();
      showToast('Account deleted successfully', 'success');
      logout();
    } catch (error) {
      showToast('Failed to delete account', 'error');
    } finally {
      setShowDeleteAccountModal(false);
      setDeleteConfirmText('');
    }
  };

  const isDeleteEnabled = deleteConfirmText.toLowerCase().trim() === 'understand';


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
                <View style={styles.emailRow}>
                  <Text style={styles.emailText}>{user?.email}</Text>
                  <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={handleDeleteAccount}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.deleteButtonText}>Delete</Text>
                  </TouchableOpacity>
                </View>
                <Text style={styles.usernameText}>{user?.username || 'User'}</Text>
              </View>
              <View style={styles.usernameSeparator} />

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
                  <Ionicons name="newspaper-outline" size={22} color={colors.primary} />
                </View>
                <View style={styles.toggleInfo}>
                  <Text style={styles.toggleTitle}>Keeb Updates</Text>
                  <Text style={styles.toggleSubtitle}>Weekly gear & community news</Text>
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

          {/* Social Links Section */}
          <View style={styles.socialLinksChip}>
            <LinearGradient
              colors={[colors.surface, colors.surfaceSecondary]}
              style={styles.socialLinksGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Text style={styles.socialLinksTitle}>Follow Keebuilder</Text>

              <View style={styles.socialLinksGrid}>
                <TouchableOpacity
                  style={styles.socialKeycap}
                  activeOpacity={0.8}
                  onPress={handleInstagramPress}
                  testID="instagram-button"
                >
                  <Ionicons name="logo-instagram" size={22} color={colors.primary} />
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.socialKeycap}
                  activeOpacity={0.8}
                  onPress={handleTwitterPress}
                  testID="twitter-button"
                >
                  <Ionicons name="logo-twitter" size={22} color={colors.primary} />
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.socialKeycap}
                  activeOpacity={0.8}
                  onPress={handleFacebookPress}
                  testID="facebook-button"
                >
                  <Ionicons name="logo-facebook" size={22} color={colors.primary} />
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.socialKeycap}
                  activeOpacity={0.8}
                  onPress={handleWebsitePress}
                  testID="website-button"
                >
                  <Ionicons name="globe-outline" size={22} color={colors.primary} />
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.socialKeycap}
                  activeOpacity={0.8}
                  onPress={handleEmailPress}
                  testID="email-button"
                >
                  <Ionicons name="mail" size={22} color={colors.primary} />
                </TouchableOpacity>
              </View>
            </LinearGradient>
          </View>

          {/* Legal Links */}
          <View style={styles.legalLinksContainer}>
            <Text style={styles.legalText}>
              By using this app, you agree to our{' '}
              <Text style={styles.legalLinkText} onPress={openTermsOfService}>Terms of Service</Text> and{' '}
              <Text style={styles.legalLinkText} onPress={openPrivacyPolicy}>Privacy Policy</Text>.
            </Text>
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

        {/* Delete Account Confirmation Modal */}
        {showDeleteAccountModal && (
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <LinearGradient
                colors={[colors.surface, colors.surfaceSecondary]}
                style={styles.modalGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <View style={styles.modalHeader}>
                  <Ionicons name="warning" size={32} color={colors.error} />
                  <Text style={styles.modalTitle}>Delete Account</Text>
                </View>
                <Text style={styles.modalMessage}>
                  This action cannot be undone. All your builds, votes, and account data will be permanently deleted.
                </Text>
                <Text style={styles.confirmInstructionText}>
                  Type "understand" to confirm:
                </Text>
                <TextInput
                  style={styles.confirmInput}
                  value={deleteConfirmText}
                  onChangeText={setDeleteConfirmText}
                  placeholder="understand"
                  placeholderTextColor={colors.textTertiary}
                  autoCapitalize="none"
                  autoCorrect={false}
                />
                <View style={styles.modalButtons}>
                  <TouchableOpacity
                    style={[styles.modalButton, styles.cancelButton]}
                    onPress={() => setShowDeleteAccountModal(false)}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.cancelButtonText}>Cancel</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[
                      styles.modalButton, 
                      styles.deleteConfirmButton,
                      !isDeleteEnabled && styles.deleteConfirmButtonDisabled
                    ]}
                    onPress={confirmDeleteAccount}
                    activeOpacity={isDeleteEnabled ? 0.8 : 1}
                    disabled={!isDeleteEnabled}
                  >
                    <Text style={[
                      styles.deleteConfirmButtonText,
                      !isDeleteEnabled && styles.deleteConfirmButtonTextDisabled
                    ]}>Delete Account</Text>
                  </TouchableOpacity>
                </View>
              </LinearGradient>
            </View>
          </View>
        )}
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
    paddingBottom: spacing.xl,
    paddingTop: spacing.md,
  },
  userChip: {
    marginBottom: spacing.md,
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
  usernameSeparator: {
    height: 2,
    backgroundColor: colors.surfaceTertiary,
    marginBottom: spacing.md,
    opacity: 0.9,
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.md,
    justifyContent: 'center',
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
  emailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },
  emailText: {
    ...typography.caption,
    color: colors.textTertiary,
    fontSize: 11,
    opacity: 1,
  },
  deleteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.error + '15',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
    gap: spacing.xs / 2,
    borderWidth: 1,
    borderColor: colors.error + '30',
  },
  deleteButtonText: {
    ...typography.caption,
    color: colors.error,
    fontSize: 10,
    fontWeight: '600',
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
    marginBottom: spacing.md,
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
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  toggleHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  toggleKeycap: {
    width: 50,
    height: 50,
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
    ...typography.bodySmall,
    color: colors.textPrimary,
    fontWeight: 'bold',
    marginBottom: 0,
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
    marginBottom: spacing.md,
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
  socialLinksChip: {
    marginBottom: spacing.xs,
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
  socialLinksGradient: {
    padding: spacing.md,
    paddingTop: spacing.sm,
  },
  socialLinksTitle: {
    ...typography.body,
    color: colors.textPrimary,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  socialLinksSubtitle: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  socialLinksGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  socialKeycap: {
    width: 50,
    height: 50,
    backgroundColor: colors.surfaceTertiary,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    borderBottomWidth: 4,
    borderBottomColor: colors.primary,
    borderRightWidth: 2,
    borderRightColor: colors.border + '80',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 1, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 2,
    elevation: 4,
  },
  socialLabel: {
    ...typography.bodySmall,
    color: colors.textPrimary,
    fontWeight: '600',
    fontFamily: 'monospace',
    textAlign: 'center',
  },
  legalLinksContainer: {
    marginTop: 0,
    paddingHorizontal: spacing.md,
  },
  legalText: {
    ...typography.caption,
    color: colors.textTertiary,
    textAlign: 'center',
    opacity: 0.8,
  },
  legalLinkText: {
    color: colors.primary,
    textDecorationLine: 'underline',
  },
  modalOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  modalContent: {
    marginHorizontal: spacing.lg,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  modalGradient: {
    padding: spacing.lg,
  },
  modalHeader: {
    alignItems: 'center',
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  modalTitle: {
    ...typography.h3,
    color: colors.textPrimary,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  modalMessage: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: spacing.lg,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  modalButton: {
    flex: 1,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: colors.surfaceTertiary,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cancelButtonText: {
    ...typography.bodySmall,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  deleteConfirmButton: {
    backgroundColor: colors.error,
    borderWidth: 1,
    borderColor: colors.error,
  },
  deleteConfirmButtonText: {
    ...typography.bodySmall,
    color: '#ffffff',
    fontWeight: '600',
  },
  deleteConfirmButtonDisabled: {
    backgroundColor: colors.surfaceTertiary,
    borderColor: colors.border,
  },
  deleteConfirmButtonTextDisabled: {
    color: colors.textTertiary,
  },
  confirmInstructionText: {
    ...typography.bodySmall,
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: spacing.sm,
    fontWeight: '600',
  },
  confirmInput: {
    ...typography.body,
    backgroundColor: colors.surfaceTertiary,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
});

export default SettingsScreen;

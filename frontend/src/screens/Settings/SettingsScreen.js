import React, { useState } from 'react';
import { 
  View, 
  ScrollView, 
  StyleSheet, 
  Alert, 
  TouchableOpacity, 
  Text 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { 
  ProfileHeader, 
  SettingsSection, 
  SettingsItem, 
  ChangeUsernameModal,
  ChangePasswordModal
} from '../../components/Settings';
import { colors, typography, spacing, borderRadius } from '../../constants/theme';

const SettingsScreen = () => {
  const { user, logout } = useAuth();
  const { showToast } = useToast();
  const [showChangeUsernameModal, setShowChangeUsernameModal] = useState(false);
  const [showChangePasswordModal, setShowChangePasswordModal] = useState(false);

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


  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={['top']}>
      <StatusBar style="light" />
      <LinearGradient
        colors={[colors.background, colors.backgroundSecondary]}
        style={styles.container}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      >
        <ScrollView 
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <ProfileHeader user={user} />

          {/* Sign Out Button */}
          <TouchableOpacity style={styles.signOutButton} onPress={handleLogout} activeOpacity={0.8}>
            <LinearGradient
              colors={[colors.error + '20', colors.error + '30']}
              style={styles.signOutGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Ionicons name="log-out-outline" size={20} color={colors.error} />
              <Text style={styles.signOutText}>Sign Out</Text>
            </LinearGradient>
          </TouchableOpacity>

          {/* Account Section */}
          <SettingsSection title="⚙️ Account">
            <SettingsItem
              icon="person-outline"
              title="Change Username"
              description="Update your display name"
              onPress={() => setShowChangeUsernameModal(true)}
            />
            <SettingsItem
              icon="lock-closed-outline"
              title="Change Password"
              description="Update your password"
              onPress={() => setShowChangePasswordModal(true)}
              isLast
            />
          </SettingsSection>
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xl + 20,
  },
  signOutButton: {
    borderRadius: borderRadius.lg,
    marginBottom: spacing.lg,
    overflow: 'hidden',
  },
  signOutGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
  },
  signOutText: {
    ...typography.body,
    color: colors.error,
    fontWeight: '600',
  },
});

export default SettingsScreen;

import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { colors, typography, spacing, borderRadius } from '../../constants/theme';

const ChangePasswordModal = ({ visible, onClose }) => {
  const { updatePassword } = useAuth();
  const { showToast } = useToast();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const validateCurrentPassword = (value) => {
    if (!value.trim()) {
      return 'Current password is required';
    }
    return '';
  };

  const validateNewPassword = (value) => {
    if (!value.trim()) {
      return 'New password is required';
    }
    if (value.length < 8) {
      return 'Password must be at least 8 characters';
    }
    if (currentPassword && value === currentPassword) {
      return 'New password must be different from current password';
    }
    return '';
  };

  const validateConfirmPassword = (value) => {
    if (!value.trim()) {
      return 'Please confirm your new password';
    }
    if (newPassword && value !== newPassword) {
      return 'Passwords do not match';
    }
    return '';
  };

  const validateAllFields = () => {
    const currentError = validateCurrentPassword(currentPassword);
    const newError = validateNewPassword(newPassword);
    const confirmError = validateConfirmPassword(confirmPassword);
    
    return currentError || newError || confirmError;
  };

  const handleCurrentPasswordBlur = () => {
    const error = validateCurrentPassword(currentPassword);
    setFieldErrors(prev => ({ ...prev, currentPassword: error }));
  };

  const handleNewPasswordChange = (value) => {
    setNewPassword(value);
    const error = validateNewPassword(value);
    setFieldErrors(prev => ({ ...prev, newPassword: error }));
    
    if (confirmPassword.length > 0) {
      const confirmError = validateConfirmPassword(confirmPassword);
      setFieldErrors(prev => ({ ...prev, confirmPassword: confirmError }));
    }
  };

  const handleConfirmPasswordChange = (value) => {
    setConfirmPassword(value);
    const error = validateConfirmPassword(value);
    setFieldErrors(prev => ({ ...prev, confirmPassword: error }));
  };

  const handleSave = async () => {
    const validationError = validateAllFields();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    setError('');

    try {
      await updatePassword(currentPassword, newPassword);
      showToast('Password changed successfully!', 'success');
      handleClose();
    } catch (err) {
      setError(err.message || 'Failed to change password');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setShowCurrentPassword(false);
    setShowNewPassword(false);
    setShowConfirmPassword(false);
    setError('');
    setFieldErrors({
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    });
    onClose();
  };

  const isValid = currentPassword.trim() && newPassword.trim() && confirmPassword.trim();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={handleClose}
      testID="change-password-modal"
    >
      <View style={styles.overlay}>
        <LinearGradient
          colors={[colors.surface, colors.surfaceSecondary]}
          style={styles.modalContainer}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Text style={styles.title}>Change Password</Text>
          
          <View style={styles.formContainer}>
            {/* Current Password */}
            <Text style={styles.label}>Current Password</Text>
            <View style={styles.passwordContainer}>
              <TextInput
                style={[styles.passwordInput, fieldErrors.currentPassword && styles.inputError]}
                value={currentPassword}
                onChangeText={(text) => {
                  setCurrentPassword(text);
                  setError('');
                  setFieldErrors(prev => ({ ...prev, currentPassword: '' }));
                }}
                onBlur={handleCurrentPasswordBlur}
                placeholder="Enter current password"
                placeholderTextColor={colors.textTertiary}
                secureTextEntry={!showCurrentPassword}
                autoCapitalize="none"
                autoCorrect={false}
                editable={!loading}
              />
              <TouchableOpacity
                style={styles.eyeButton}
                onPress={() => setShowCurrentPassword(!showCurrentPassword)}
              >
                <Ionicons
                  name={showCurrentPassword ? 'eye-off-outline' : 'eye-outline'}
                  size={20}
                  color={colors.textSecondary}
                  testID="current-password-eye"
                />
              </TouchableOpacity>
            </View>
            {fieldErrors.currentPassword && (
              <Text style={styles.fieldErrorText}>{fieldErrors.currentPassword}</Text>
            )}

            {/* New Password */}
            <Text style={[styles.label, styles.labelSpacing]}>New Password</Text>
            <View style={styles.passwordContainer}>
              <TextInput
                style={[styles.passwordInput, fieldErrors.newPassword && styles.inputError]}
                value={newPassword}
                onChangeText={handleNewPasswordChange}
                placeholder="Enter new password"
                placeholderTextColor={colors.textTertiary}
                secureTextEntry={!showNewPassword}
                autoCapitalize="none"
                autoCorrect={false}
                editable={!loading}
              />
              <TouchableOpacity
                style={styles.eyeButton}
                onPress={() => setShowNewPassword(!showNewPassword)}
              >
                <Ionicons
                  name={showNewPassword ? 'eye-off-outline' : 'eye-outline'}
                  size={20}
                  color={colors.textSecondary}
                  testID="new-password-eye"
                />
              </TouchableOpacity>
            </View>
            {fieldErrors.newPassword && (
              <Text style={styles.fieldErrorText}>{fieldErrors.newPassword}</Text>
            )}

            {/* Confirm Password */}
            <Text style={[styles.label, styles.labelSpacing]}>Confirm New Password</Text>
            <View style={styles.passwordContainer}>
              <TextInput
                style={[styles.passwordInput, fieldErrors.confirmPassword && styles.inputError]}
                value={confirmPassword}
                onChangeText={handleConfirmPasswordChange}
                placeholder="Confirm new password"
                placeholderTextColor={colors.textTertiary}
                secureTextEntry={!showConfirmPassword}
                autoCapitalize="none"
                autoCorrect={false}
                editable={!loading}
              />
              <TouchableOpacity
                style={styles.eyeButton}
                onPress={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                <Ionicons
                  name={showConfirmPassword ? 'eye-off-outline' : 'eye-outline'}
                  size={20}
                  color={colors.textSecondary}
                  testID="confirm-password-eye"
                />
              </TouchableOpacity>
            </View>
            {fieldErrors.confirmPassword && (
              <Text style={styles.fieldErrorText}>{fieldErrors.confirmPassword}</Text>
            )}
            
            {error && (
              <Text style={styles.errorText}>{error}</Text>
            )}

            {loading && (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="small" color={colors.primary} />
                <Text style={styles.loadingText}>Changing password...</Text>
              </View>
            )}
          </View>

          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.cancelButton} onPress={handleClose} activeOpacity={0.8}>
              <LinearGradient
                colors={[colors.surfaceTertiary, colors.surfaceSecondary]}
                style={styles.cancelButtonGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </LinearGradient>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.confirmButton, (!isValid || loading) && styles.disabledButton]} 
              onPress={handleSave} 
              activeOpacity={isValid && !loading ? 0.8 : 1}
              disabled={!isValid || loading}
              testID="save-button"
            >
              <LinearGradient
                colors={(!isValid || loading) ? [colors.surfaceTertiary, colors.surfaceSecondary] : colors.gradientPrimary}
                style={styles.confirmButtonGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <Text style={[styles.confirmButtonText, (!isValid || loading) && styles.disabledButtonText]}>
                  Save
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 15, 35, 0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.lg,
  },
  modalContainer: {
    width: '100%',
    maxWidth: 380,
    borderRadius: borderRadius.xl,
    padding: spacing.xl,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.primaryLight,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.28,
    shadowRadius: 32,
    elevation: 18,
  },
  title: {
    ...typography.h3,
    color: colors.textPrimary,
    marginBottom: spacing.lg,
    textAlign: 'center',
  },
  formContainer: {
    width: '100%',
    marginBottom: spacing.xl,
  },
  label: {
    ...typography.body,
    color: colors.textPrimary,
    fontWeight: '600',
    marginBottom: spacing.sm,
  },
  labelSpacing: {
    marginTop: spacing.lg,
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceTertiary,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.surfaceSecondary,
  },
  passwordInput: {
    flex: 1,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    ...typography.body,
    color: colors.textPrimary,
  },
  eyeButton: {
    padding: spacing.md,
  },
  inputError: {
    borderColor: colors.error,
  },
  errorText: {
    ...typography.caption,
    color: colors.error,
    marginTop: spacing.sm,
  },
  fieldErrorText: {
    ...typography.caption,
    color: colors.error,
    marginTop: spacing.xs,
    marginLeft: spacing.sm,
  },
  helperText: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: spacing.sm,
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.md,
    justifyContent: 'center',
  },
  loadingText: {
    ...typography.body,
    color: colors.textSecondary,
    marginLeft: spacing.sm,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: spacing.md,
    width: '100%',
    justifyContent: 'center',
  },
  cancelButton: {
    flex: 1,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  cancelButtonGradient: {
    paddingVertical: spacing.lg,
    alignItems: 'center',
  },
  cancelButtonText: {
    ...typography.body,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  confirmButton: {
    flex: 1,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  confirmButtonGradient: {
    paddingVertical: spacing.lg,
    alignItems: 'center',
  },
  confirmButtonText: {
    ...typography.body,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  disabledButton: {
    opacity: 0.6,
  },
  disabledButtonText: {
    color: colors.textSecondary,
  },
});

export default ChangePasswordModal;
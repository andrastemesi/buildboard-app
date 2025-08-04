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
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { colors, typography, spacing, borderRadius } from '../../constants/theme';

const ChangeUsernameModal = ({ visible, onClose }) => {
  const { user, updateProfile } = useAuth();
  const { showToast } = useToast();
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Update username when modal opens or user changes
  React.useEffect(() => {
    if (visible && user?.username) {
      setUsername(user.username);
    }
  }, [visible, user?.username]);

  const validateUsername = (text) => {
    const usernameRegex = /^[a-zA-Z](?:[a-zA-Z0-9_-]{1,13}[a-zA-Z0-9])$/;
    
    if (!text.trim()) {
      return 'Username is required';
    }
    if (text.length < 3) {
      return 'Username must be at least 3 characters';
    }
    if (text.length > 15) {
      return 'Username must be less than 15 characters';
    }
    if (!usernameRegex.test(text)) {
      return 'Username must start with a letter and contain only letters, numbers, underscores, and hyphens';
    }
    return '';
  };

  const handleSave = async () => {
    const validationError = validateUsername(username);
    if (validationError) {
      setError(validationError);
      return;
    }

    if (username === user?.username) {
      setError('New username must be different from current username');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await updateProfile({ username });
      showToast('Username updated successfully!', 'success');
      handleClose();
    } catch (err) {
      setError(err.message || 'Failed to update username');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setError('');
    onClose();
  };

  const isValid = username.trim() && !validateUsername(username) && username !== user?.username;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={handleClose}
      testID="change-username-modal"
    >
      <View style={styles.overlay}>
        <LinearGradient
          colors={[colors.surface, colors.surfaceSecondary]}
          style={styles.modalContainer}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Text style={styles.title}>Change Username</Text>
          
          <View style={styles.formContainer}>
            <Text style={styles.label}>New Username</Text>
            <TextInput
              style={[styles.input, error && styles.inputError]}
              value={username}
              onChangeText={(text) => {
                setUsername(text);
                setError('');
              }}
              placeholder="Enter new username"
              placeholderTextColor={colors.textTertiary}
              autoCapitalize="none"
              autoCorrect={false}
              maxLength={15}
              editable={!loading}
            />
            
            {error ? (
              <Text style={styles.errorText}>{error}</Text>
            ) : (
              <View style={styles.requirementsContainer}>
                <Text style={styles.requirementsTitle}>Username requirements:</Text>
                <Text style={styles.requirementItem}>• 3-15 characters long</Text>
                <Text style={styles.requirementItem}>• Start with a letter</Text>
                <Text style={styles.requirementItem}>• End with an alphanumeric character</Text>
                <Text style={styles.requirementItem}>• Letters, numbers, underscores, and hyphens only</Text>
              </View>
            )}

            {loading && (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="small" color={colors.primary} />
                <Text style={styles.loadingText}>Updating username...</Text>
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
  input: {
    backgroundColor: colors.surfaceTertiary,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    ...typography.body,
    color: colors.textPrimary,
    borderWidth: 1,
    borderColor: colors.surfaceSecondary,
  },
  inputError: {
    borderColor: colors.error,
  },
  errorText: {
    ...typography.caption,
    color: colors.error,
    marginTop: spacing.sm,
  },
  helperText: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: spacing.sm,
  },
  requirementsContainer: {
    marginTop: spacing.sm,
  },
  requirementsTitle: {
    ...typography.caption,
    color: colors.textSecondary,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  requirementItem: {
    ...typography.caption,
    color: colors.textSecondary,
    marginBottom: spacing.xs / 2,
    paddingLeft: spacing.xs,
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

export default ChangeUsernameModal;
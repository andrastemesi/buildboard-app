import React from 'react';
import { Modal, View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, typography, spacing, borderRadius } from '../../constants/theme';

export default function CustomModal({ visible, title, message, confirmText, cancelText, onConfirm, onCancel, destructive, onlyConfirm, animationType = "fade", loading = false }) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType={animationType}
      onRequestClose={onCancel}
    >
      <View style={styles.overlay}>
        <LinearGradient
          colors={[colors.surface, colors.surfaceSecondary]}
          style={styles.modalContainer}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          {title && <Text style={styles.title}>{title}</Text>}
          <Text style={styles.message}>{message}</Text>
          <View style={styles.buttonRow}>
            {!onlyConfirm && (
              <TouchableOpacity style={styles.cancelButton} onPress={onCancel} activeOpacity={0.8} testID="modal-cancel-button">
                <LinearGradient
                  colors={[colors.surfaceTertiary, colors.surfaceSecondary]}
                  style={styles.cancelButtonGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <Text style={styles.cancelButtonText}>{cancelText || 'Cancel'}</Text>
                </LinearGradient>
              </TouchableOpacity>
            )}
            <TouchableOpacity 
              style={[styles.confirmButton, loading && styles.disabledContainer]} 
              onPress={loading ? null : onConfirm} 
              activeOpacity={0.8} 
              disabled={loading}
              testID="modal-confirm-button"
            >
              <LinearGradient
                colors={loading ? colors.gradientDisabled : (destructive ? [colors.error, colors.error + '80'] : colors.gradientPrimary)}
                style={styles.confirmButtonGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                {loading ? (
                  <ActivityIndicator size="small" color={colors.textPrimary} />
                ) : (
                  <Text style={styles.confirmButtonText}>{confirmText || 'OK'}</Text>
                )}
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </View>
    </Modal>
  );
}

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
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  message: {
    ...typography.body,
    color: colors.textSecondary,
    marginBottom: spacing.xl,
    textAlign: 'center',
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
  disabledContainer: {
    opacity: 0.7,
  },
}); 
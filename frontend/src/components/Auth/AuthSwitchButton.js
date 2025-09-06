import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors, typography, spacing } from '../../constants/theme';

const AuthSwitchButton = ({ title, onPress, disabled = false }) => {
  const parts = title.split(/(Register|Login)/);
  
  return (
    <TouchableOpacity 
      testID="auth-switch-button"
      onPress={disabled ? null : onPress} 
      style={[styles.button, disabled && styles.disabled]} 
      disabled={disabled}
    >
      <Text style={[styles.text, disabled && styles.disabledText]}>
        {parts.map((part, index) => (
          part === 'Register' || part === 'Login' ? (
            <Text key={index} style={[styles.actionText, disabled && styles.disabledActionText]}>{part}</Text>
          ) : (
            <Text key={index}>{part}</Text>
          )
        ))}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    marginTop: spacing.lg,
    alignItems: 'center',
  },
  text: {
    ...typography.body,
    color: colors.textSecondary,
  },
  actionText: {
    ...typography.body,
    color: colors.primary,
    fontWeight: 'bold',
  },
  disabled: {
    opacity: 0.5,
  },
  disabledText: {
    color: colors.textTertiary,
  },
  disabledActionText: {
    color: colors.textTertiary,
  },
});

export default AuthSwitchButton;

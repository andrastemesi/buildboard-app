import React from 'react';
import { TextInput, StyleSheet, View, Text } from 'react-native';
import { colors, typography, spacing, borderRadius } from '../../constants/theme';

const AuthTextInput = ({ label, disabled = false, style, secureTextEntry, ...props }) => {
  return (
    <View style={[styles.container, style]}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[
          styles.input, 
          secureTextEntry && styles.secureInput,
          disabled && styles.disabledInput
        ]}
        placeholderTextColor={colors.textTertiary}
        editable={!disabled}
        secureTextEntry={secureTextEntry}
        {...props}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.md,
  },
  label: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  input: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    ...typography.body,
    color: colors.textPrimary,
    borderWidth: 1,
    borderColor: colors.border,
  },
  secureInput: {
    fontFamily: 'System',
  },
  disabledInput: {
    opacity: 0.6,
    backgroundColor: colors.backgroundSecondary,
  },
});

export default AuthTextInput;

import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, typography, spacing, borderRadius } from '../../constants/theme';

const AuthButton = ({ title, onPress, loading = false, disabled = false }) => {
  const isDisabled = loading || disabled;
  
  return (
    <TouchableOpacity 
      onPress={isDisabled ? null : onPress}
      disabled={isDisabled}
      style={isDisabled ? styles.disabledContainer : null}
    >
      <LinearGradient
        colors={isDisabled ? colors.gradientDisabled : colors.gradientPrimary}
        style={styles.button}
      >
        {loading ? (
          <ActivityIndicator size="small" color={colors.textPrimary} />
        ) : (
          <Text style={styles.text}>{title}</Text>
        )}
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: borderRadius.md,
    padding: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.md,
  },
  text: {
    ...typography.h4,
    color: colors.textPrimary,
  },
  disabledContainer: {
    opacity: 0.7,
  },
});

export default AuthButton;

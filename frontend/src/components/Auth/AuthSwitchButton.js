import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors, typography, spacing } from '../../constants/theme';

const AuthSwitchButton = ({ title, onPress }) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.button}>
      <Text style={styles.text}>{title}</Text>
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
});

export default AuthSwitchButton;

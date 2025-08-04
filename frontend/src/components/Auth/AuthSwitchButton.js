import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors, typography, spacing } from '../../constants/theme';

const AuthSwitchButton = ({ title, onPress }) => {
  const parts = title.split(/(Register|Login)/);
  
  return (
    <TouchableOpacity onPress={onPress} style={styles.button}>
      <Text style={styles.text}>
        {parts.map((part, index) => (
          part === 'Register' || part === 'Login' ? (
            <Text key={index} style={styles.actionText}>{part}</Text>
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
});

export default AuthSwitchButton;

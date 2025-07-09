import React, { useEffect, useRef } from 'react';
import { Text, Animated, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, typography, spacing, borderRadius } from '../../constants/theme';

const Toast = ({ message, type, onHide }) => {
  const toastAnim = useRef(new Animated.Value(60)).current;
  const toastOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(toastAnim, {
        toValue: 0,
        duration: 350,
        useNativeDriver: true,
      }),
      Animated.timing(toastOpacity, {
        toValue: 1,
        duration: 350,
        useNativeDriver: true,
      }),
    ]).start();

    const timer = setTimeout(() => {
      Animated.parallel([
        Animated.timing(toastAnim, {
          toValue: 60,
          duration: 350,
          useNativeDriver: true,
        }),
        Animated.timing(toastOpacity, {
          toValue: 0,
          duration: 350,
          useNativeDriver: true,
        }),
      ]).start(() => onHide());
    }, 2800);

    return () => clearTimeout(timer);
  }, [onHide]);

  const toastStyles = [
    styles.toastContainer,
    {
      transform: [{ translateY: toastAnim }],
      opacity: toastOpacity,
    },
  ];

  const gradientColors = type === 'error' ? [colors.error, colors.error + 'CC'] : [colors.success, colors.success + 'CC'];
  const iconName = type === 'error' ? 'close-circle' : 'checkmark-circle';

  return (
    <Animated.View style={toastStyles} pointerEvents="none">
      <LinearGradient
        colors={gradientColors}
        style={styles.toast}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Ionicons name={iconName} size={20} color={colors.textPrimary} style={styles.toastIcon} />
        <Text style={styles.toastText}>{message}</Text>
      </LinearGradient>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  toastContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 32,
    alignItems: 'center',
    zIndex: 100,
  },
  toast: {
    width: '90%',
    maxWidth: 400,
    borderRadius: borderRadius.xl,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.18,
    shadowRadius: 16,
    elevation: 10,
    backgroundColor: 'transparent',
  },
  toastIcon: {
    marginRight: spacing.md,
  },
  toastText: {
    ...typography.body,
    color: colors.textPrimary,
    fontWeight: '600',
    textAlign: 'center',
    flex: 1,
  },
});

export default Toast;

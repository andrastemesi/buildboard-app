import React, { useState, useRef } from 'react';
import { TouchableOpacity, Text, View, StyleSheet, Animated } from 'react-native';
import { colors, typography, spacing, borderRadius } from '../../constants/theme';

export default function VoteButton({ 
  voteCount = 0, 
  isVoted = false, 
  onVote, 
  disabled = false,
  size = 'medium' 
}) {
  const [isAnimating, setIsAnimating] = useState(false);
  const scaleValue = useRef(new Animated.Value(1)).current;

  const handlePress = async () => {
    if (disabled || isAnimating) return;

    setIsAnimating(true);

    // Animate the heart
    Animated.sequence([
      Animated.timing(scaleValue, {
        toValue: 1.3,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleValue, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setIsAnimating(false);
    });

    if (onVote) {
      onVote();
    }
  };

  const sizeStyles = {
    small: {
      container: styles.containerSmall,
      icon: styles.iconSmall,
      count: styles.countSmall,
    },
    medium: {
      container: styles.containerMedium,
      icon: styles.iconMedium,
      count: styles.countMedium,
    },
    large: {
      container: styles.containerLarge,
      icon: styles.iconLarge,
      count: styles.countLarge,
    },
  };

  const currentStyles = sizeStyles[size];

  return (
    <TouchableOpacity
      style={[
        styles.container,
        currentStyles.container,
        disabled && styles.containerDisabled,
      ]}
      onPress={handlePress}
      activeOpacity={0.7}
      disabled={disabled}
      testID="vote-button"
    >
      <Animated.View style={{ transform: [{ scale: scaleValue }] }}>
        <Text style={[
          styles.icon,
          currentStyles.icon,
          isVoted && styles.iconVoted,
          disabled && styles.iconDisabled,
        ]}>
          {isVoted ? '⌨️' : '⌨'}
        </Text>
      </Animated.View>
      
      <Text style={[
        styles.count,
        currentStyles.count,
        disabled && styles.countDisabled,
      ]}>
        {voteCount}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceTertiary,
    borderRadius: borderRadius.full,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  containerSmall: {
    paddingHorizontal: spacing.xs,
    paddingVertical: 2,
  },
  containerMedium: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  containerLarge: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  containerDisabled: {
    opacity: 0.5,
    backgroundColor: colors.surface,
  },
  icon: {
    marginRight: spacing.xs,
  },
  iconSmall: {
    fontSize: 12,
  },
  iconMedium: {
    fontSize: 16,
  },
  iconLarge: {
    fontSize: 20,
  },
  iconVoted: {
    // The red heart emoji already provides the visual feedback
  },
  iconDisabled: {
    opacity: 0.5,
  },
  count: {
    ...typography.caption,
    color: colors.textSecondary,
    fontWeight: '600',
    minWidth: 16,
    textAlign: 'center',
  },
  countSmall: {
    ...typography.caption,
    fontSize: 10,
  },
  countMedium: {
    ...typography.caption,
  },
  countLarge: {
    ...typography.bodySmall,
    fontWeight: '600',
  },
  countDisabled: {
    color: colors.textTertiary,
  },
});
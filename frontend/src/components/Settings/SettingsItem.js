import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, typography, spacing, borderRadius } from '../../constants/theme';

const SettingsItem = ({ 
  icon, 
  title, 
  description, 
  onPress, 
  showArrow = true, 
  isLast = false,
  rightContent 
}) => {
  const Component = onPress ? TouchableOpacity : View;
  
  return (
    <Component style={[styles.container, !isLast && styles.borderBottom]} onPress={onPress}>
      <View style={styles.leftContent}>
        {icon && (
          <View style={styles.iconContainer}>
            <Ionicons name={icon} size={20} color={colors.primary} />
          </View>
        )}
        <View style={styles.textContent}>
          <Text style={styles.title}>{title}</Text>
          {description && <Text style={styles.description}>{description}</Text>}
        </View>
      </View>
      <View style={styles.rightContent}>
        {rightContent}
        {showArrow && onPress && (
          <Ionicons 
            name="chevron-forward" 
            size={16} 
            color={colors.textTertiary} 
            style={rightContent ? styles.arrowWithContent : undefined}
          />
        )}
      </View>
    </Component>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    minHeight: 56,
  },
  borderBottom: {
    borderBottomWidth: 1,
    borderBottomColor: colors.surface,
  },
  leftContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  textContent: {
    flex: 1,
  },
  title: {
    ...typography.body,
    color: colors.textPrimary,
    fontWeight: '500',
  },
  description: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: spacing.xs / 2,
  },
  rightContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  arrowWithContent: {
    marginLeft: spacing.sm,
  },
});

export default SettingsItem;
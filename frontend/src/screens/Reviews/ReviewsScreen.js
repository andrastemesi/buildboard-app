import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, typography, spacing, borderRadius } from '../../constants/theme';
import VendorReviews from './VendorReviews';
import ProductReviews from './ProductReviews';

const ReviewsScreen = () => {
  const [activeTab, setActiveTab] = useState('vendors');

  const ToggleButton = ({ title, icon, isActive, onPress, disabled }) => (
    <TouchableOpacity
      style={[styles.toggleButton, disabled && styles.toggleButtonDisabled]}
      onPress={onPress}
      activeOpacity={disabled ? 1 : 0.8}
      disabled={disabled}
    >
      <LinearGradient
        colors={[colors.surface, colors.surfaceSecondary]}
        style={styles.toggleButtonGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.toggleButtonContent}>
          <Ionicons 
            name={icon} 
            size={20} 
            color={
              isActive 
                ? colors.primary 
                : disabled 
                ? colors.textTertiary 
                : colors.textSecondary
            } 
          />
          <Text
            style={[
              styles.toggleButtonText,
              disabled && styles.toggleButtonDisabledText,
            ]}
          >
            {title}
          </Text>
        </View>
        {disabled && (
          <Text style={styles.comingSoonText}>Coming Soon</Text>
        )}
      </LinearGradient>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={['top']}>
      <StatusBar style="light" />
      <LinearGradient
        colors={colors.gradientBackground}
        style={styles.container}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      >
        <View style={styles.switchContactHeader}>
          <View style={styles.contactLine}>
            <View style={styles.switchContact} />
            <View style={styles.switchContact} />
            <View style={styles.switchContact} />
            <View style={styles.switchContact} />
            <View style={styles.switchContact} />
          </View>
        </View>

        <View style={styles.header}>
          <Text style={styles.headerTitle}>Reviews</Text>
          <View style={styles.toggleContainer}>
            <ToggleButton
              title="Vendors"
              icon="storefront-outline"
              isActive={activeTab === 'vendors'}
              onPress={() => setActiveTab('vendors')}
            />
            <ToggleButton
              title="-"
              icon="cube-outline"
              isActive={activeTab === 'products'}
              onPress={() => setActiveTab('products')}
              disabled={true}
            />
          </View>
        </View>

        <View style={styles.content}>
          {activeTab === 'vendors' ? <VendorReviews /> : <ProductReviews />}
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  switchContactHeader: {
    height: 24,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 1,
    elevation: 1,
  },
  contactLine: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.lg,
    position: 'relative',
  },
  switchContact: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primary,
    opacity: 0.7,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 2,
    elevation: 2,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
  },
  headerTitle: {
    ...typography.h1,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  toggleContainer: {
    flexDirection: 'row',
    gap: spacing.sm,
    width: '100%',
  },
  toggleButton: {
    flex: 1,
    borderRadius: borderRadius.md,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  toggleButtonDisabled: {
    opacity: 0.6,
    borderColor: colors.border + '60',
    shadowOpacity: 0.05,
  },
  toggleButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    gap: spacing.xs,
  },
  toggleButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  toggleButtonActive: {
    // Remove active styling to match sort chip
  },
  toggleButtonDisabledGradient: {
    // Remove to match sort chip
  },
  toggleButtonText: {
    ...typography.bodySmall,
    color: colors.textPrimary,
    fontWeight: '600',
    fontSize: 14,
  },
  toggleButtonActiveText: {
    color: colors.textPrimary,
    fontWeight: '600',
  },
  toggleButtonDisabledText: {
    color: colors.textSecondary,
    opacity: 0.7,
  },
  comingSoonText: {
    ...typography.caption,
    color: colors.textTertiary,
    fontSize: 10,
    marginTop: 2,
    fontStyle: 'italic',
  },
  content: {
    flex: 1,
  },
});

export default ReviewsScreen;
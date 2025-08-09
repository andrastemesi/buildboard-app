import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, typography, spacing, borderRadius } from '../../constants/theme';

const ProductReviews = () => {
  return (
    <View style={styles.container}>
      <View style={styles.comingSoonCard}>
        <LinearGradient
          colors={[colors.surface, colors.surfaceSecondary]}
          style={styles.comingSoonGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.iconContainer}>
            <View style={styles.iconKeycap}>
              <Ionicons name="construct-outline" size={32} color={colors.primary} />
            </View>
          </View>
          
          <Text style={styles.comingSoonTitle}>Product Reviews</Text>
          <Text style={styles.comingSoonSubtitle}>Soon</Text>
          
          <View style={styles.separator} />
          
          <Text style={styles.description}>
            Soon you'll be able to review and rate mechanical keyboard products including:
          </Text>
          
          <View style={styles.featureList}>
            <View style={styles.featureItem}>
              <View style={styles.featureBullet}>
                <Text style={styles.featureBulletText}>⌨️</Text>
              </View>
              <Text style={styles.featureText}>Keyboards & PCBs</Text>
            </View>
            
            <View style={styles.featureItem}>
              <View style={styles.featureBullet}>
                <Text style={styles.featureBulletText}>🔘</Text>
              </View>
              <Text style={styles.featureText}>Switches</Text>
            </View>
            
            <View style={styles.featureItem}>
              <View style={styles.featureBullet}>
                <Text style={styles.featureBulletText}>🎯</Text>
              </View>
              <Text style={styles.featureText}>Keycaps</Text>
            </View>
            
            <View style={styles.featureItem}>
              <View style={styles.featureBullet}>
                <Text style={styles.featureBulletText}>🔧</Text>
              </View>
              <Text style={styles.featureText}>Tools & Accessories</Text>
            </View>
          </View>
          
          <View style={styles.separator} />
          
          <Text style={styles.footerText}>
            Help the community make informed decisions by sharing your experience with keyboard products!
          </Text>
        </LinearGradient>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    justifyContent: 'center',
  },
  comingSoonCard: {
    borderRadius: 24,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 8,
  },
  comingSoonGradient: {
    padding: spacing.xl,
    alignItems: 'center',
  },
  iconContainer: {
    marginBottom: spacing.lg,
  },
  iconKeycap: {
    width: 80,
    height: 80,
    backgroundColor: colors.surfaceTertiary,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.border,
    borderBottomWidth: 6,
    borderBottomColor: colors.primary,
    borderRightWidth: 3,
    borderRightColor: colors.border + '80',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 6,
  },
  comingSoonTitle: {
    ...typography.h1,
    color: colors.textPrimary,
    fontWeight: '700',
    marginBottom: spacing.xs,
    textAlign: 'center',
  },
  comingSoonSubtitle: {
    ...typography.h3,
    color: colors.primary,
    fontWeight: '600',
    marginBottom: spacing.lg,
    textAlign: 'center',
  },
  separator: {
    height: 1,
    backgroundColor: colors.border,
    width: '100%',
    marginVertical: spacing.lg,
    opacity: 0.5,
  },
  description: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.lg,
    lineHeight: 22,
  },
  featureList: {
    width: '100%',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  featureBullet: {
    width: 36,
    height: 36,
    backgroundColor: colors.surfaceTertiary,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: colors.border,
    borderBottomWidth: 3,
    borderBottomColor: colors.primary + '60',
    borderRightWidth: 2,
    borderRightColor: colors.border + '60',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 1, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 3,
  },
  featureBulletText: {
    fontSize: 18,
  },
  featureText: {
    ...typography.body,
    color: colors.textPrimary,
    fontWeight: '600',
    flex: 1,
  },
  footerText: {
    ...typography.bodySmall,
    color: colors.textTertiary,
    textAlign: 'center',
    lineHeight: 18,
    fontStyle: 'italic',
  },
});

export default ProductReviews;
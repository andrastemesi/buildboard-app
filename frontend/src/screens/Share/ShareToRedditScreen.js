import React, { useContext } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Clipboard from 'expo-clipboard';
import { BuildLogContext } from '../../context/BuildLogContext';
import { useToast } from '../../context/ToastContext';
import { formatBuildForReddit } from '../../utils/redditFormatter';
import { colors, typography, spacing, borderRadius, shadows } from '../../constants/theme';

export default function ShareToRedditScreen({ route, navigation }) {
  const { buildLogs } = useContext(BuildLogContext);
  const { showToast } = useToast();
  const { buildId } = route.params;
  const build = buildLogs.find(b => b.id === buildId);

  if (!build) {
    return (
      <LinearGradient
        colors={colors.gradientBackground}
        style={styles.center}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      >
        <Text style={styles.errorText}>Build not found.</Text>
      </LinearGradient>
    );
  }

  const { title, markdown } = formatBuildForReddit(build);

  const handleCopyTitle = async () => {
    await Clipboard.setStringAsync(title);
    showToast('Title copied!', 'success');
  };

  const handleCopyMarkdown = async () => {
    await Clipboard.setStringAsync(markdown);
    showToast('Content copied!', 'success');
  };

  const handleCopyAll = async () => {
    const fullPost = `${title}\n\n${markdown}`;
    await Clipboard.setStringAsync(fullPost);
    showToast('Full post copied!', 'success');
  };

  return (
    <LinearGradient
      colors={colors.gradientBackground}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
    >
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <LinearGradient
          colors={[colors.surface, colors.surfaceSecondary]}
          style={styles.contentContainer}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Text style={styles.title}>Share to Reddit</Text>
          <Text style={styles.subtitle}>
            Copy and paste to
            <Text
              style={styles.link}
              onPress={() => Linking.openURL('https://www.reddit.com/r/mechanicalkeyboards/')}
              accessibilityRole="link"
            >
              {' '}r/MechanicalKeyboards
            </Text>
          </Text>
          
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Post Title</Text>
              <TouchableOpacity 
                style={styles.compactCopyButton}
                onPress={handleCopyTitle}
                activeOpacity={0.8}
                testID="copy-title-button"
              >
                <Text style={styles.compactCopyButtonText}>Copy</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.markdownBox}>
              <Text selectable style={styles.markdown}>{title}</Text>
            </View>
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Post Content</Text>
              <TouchableOpacity 
                style={styles.compactCopyButton}
                onPress={handleCopyMarkdown}
                activeOpacity={0.8}
                testID="copy-content-button"
              >
                <Text style={styles.compactCopyButtonText}>Copy</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.markdownBox}>
              <Text selectable style={styles.markdown}>{markdown}</Text>
            </View>
          </View>

          <TouchableOpacity 
            style={styles.copyAllButton}
            onPress={handleCopyAll}
            activeOpacity={0.8}
            testID="copy-full-post-button"
          >
            <LinearGradient
              colors={colors.gradientPrimary}
              style={styles.copyAllButtonGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Text style={styles.copyAllButtonText}>Copy Full Post</Text>
            </LinearGradient>
          </TouchableOpacity>

          <LinearGradient
            colors={[colors.info + '20', colors.secondary + '20']}
            style={styles.tips}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Text style={styles.tipsTitle}>💡 Tips:</Text>
            <Text style={styles.tipText}>• Add photos • Include sound tests</Text>
          </LinearGradient>
        </LinearGradient>
    </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.sm,
  },
  contentContainer: {
    padding: spacing.md,
    borderRadius: borderRadius.lg,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorText: {
    ...typography.body,
    color: colors.textSecondary,
  },
  title: {
    ...typography.h2,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
    textAlign: 'center',
  },
  subtitle: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  link: {
    color: colors.primary,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
  section: {
    marginBottom: spacing.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  sectionTitle: {
    ...typography.h4,
    color: colors.textPrimary,
  },
  compactCopyButton: {
    backgroundColor: colors.surfaceTertiary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  compactCopyButtonText: {
    ...typography.bodySmall,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  markdownBox: {
    backgroundColor: colors.surfaceTertiary,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  markdown: {
    fontFamily: 'monospace',
    ...typography.bodySmall,
    color: colors.textPrimary,
    lineHeight: 18,
  },
  copyAllButton: {
    borderRadius: borderRadius.md,
    overflow: 'hidden',
    marginBottom: spacing.md,
  },
  copyAllButtonGradient: {
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  copyAllButtonText: {
    ...typography.body,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  tips: {
    borderRadius: borderRadius.md,
    padding: spacing.md,
  },
  tipsTitle: {
    ...typography.h4,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  tipText: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
}); 
import React, { useContext } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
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
    showToast('Title copied to clipboard!', 'success');
  };

  const handleCopyMarkdown = async () => {
    await Clipboard.setStringAsync(markdown);
    showToast('Content copied to clipboard!', 'success');
  };

  const handleCopyAll = async () => {
    const fullPost = `${title}\n\n${markdown}`;
    await Clipboard.setStringAsync(fullPost);
    showToast('Full post copied to clipboard!', 'success');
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
          <Text style={styles.subtitle}>Copy the content below and paste it to r/MechanicalKeyboards</Text>
          
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Post Title</Text>
            <View style={styles.markdownBox}>
              <Text selectable style={styles.markdown}>{title}</Text>
            </View>
            <TouchableOpacity 
              style={styles.copyButton}
              onPress={handleCopyTitle}
              activeOpacity={0.8}
              testID="copy-title-button"
            >
              <LinearGradient
                colors={[colors.surfaceTertiary, colors.surfaceSecondary]}
                style={styles.copyButtonGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <Text style={styles.copyButtonText}>Copy Title</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Post Content</Text>
      <View style={styles.markdownBox}>
        <Text selectable style={styles.markdown}>{markdown}</Text>
      </View>
            <TouchableOpacity 
              style={styles.copyButton}
              onPress={handleCopyMarkdown}
              activeOpacity={0.8}
              testID="copy-content-button"
            >
              <LinearGradient
                colors={[colors.surfaceTertiary, colors.surfaceSecondary]}
                style={styles.copyButtonGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <Text style={styles.copyButtonText}>Copy Content</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>

          <View style={styles.section}>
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
                <Text style={styles.copyAllButtonText}>Copy Full Post (Title + Content)</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>

          <LinearGradient
            colors={[colors.info + '20', colors.secondary + '20']}
            style={styles.tips}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Text style={styles.tipsTitle}>💡 Tips for Reddit:</Text>
            <Text style={styles.tipText}>• Add your photos to the post</Text>
            <Text style={styles.tipText}>• Include sound tests if you have them</Text>
            <Text style={styles.tipText}>• Engage with comments to build community</Text>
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
    padding: spacing.md,
  },
  contentContainer: {
    padding: spacing.lg,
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
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    marginBottom: spacing.lg,
    textAlign: 'center',
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    ...typography.h4,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  markdownBox: {
    backgroundColor: colors.surfaceTertiary,
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  markdown: {
    fontFamily: 'monospace',
    ...typography.bodySmall,
    color: colors.textPrimary,
    lineHeight: 20,
  },
  copyButton: {
    borderRadius: borderRadius.md,
    overflow: 'hidden',
  },
  copyButtonGradient: {
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  copyButtonText: {
    ...typography.body,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  copyAllButton: {
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  copyAllButtonGradient: {
    paddingVertical: spacing.lg,
    alignItems: 'center',
  },
  copyAllButtonText: {
    ...typography.body,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  tips: {
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginTop: spacing.md,
  },
  tipsTitle: {
    ...typography.h4,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  tipText: {
    ...typography.bodySmall,
    marginBottom: spacing.xs,
    color: colors.textSecondary,
  },
}); 
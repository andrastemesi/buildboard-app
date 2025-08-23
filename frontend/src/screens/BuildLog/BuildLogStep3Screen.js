import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useBuildLogs } from '../../context/BuildLogContext';
import { colors, typography, spacing, borderRadius } from '../../constants/theme';
import { ORGANIZED_TAGS } from '../../constants/buildTags';
import ProgressBar from '../../components/ProgressBar';
import catalogApi from '../../api/catalog';
import CustomModal from '../../components/Shared/CustomModal';

const TagChip = React.memo(({ tag, isSelected, onPress, testID }) => {
  return (
    <TouchableOpacity
      style={[styles.tagChip, isSelected && styles.tagChipSelected]}
      onPress={onPress}
      activeOpacity={0.7}
      testID={testID}
    >
      <LinearGradient
        colors={isSelected ? colors.gradientPrimary : [colors.surfaceTertiary, colors.surfaceSecondary]}
        style={styles.tagChipGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Text style={[styles.tagChipText, isSelected && styles.tagChipTextSelected]}>
          {isSelected ? '' : '+ '}{tag}{isSelected ? ' ×' : ''}
        </Text>
      </LinearGradient>
    </TouchableOpacity>
  );
});

export default function BuildLogStep3Screen({ navigation, route }) {
  const { addBuildLog, editBuildLog, loading } = useBuildLogs();
  const buildData = route?.params?.buildData || {};
  const editMode = route?.params?.editMode || false;

  const [suggestedTags, setSuggestedTags] = useState([]);
  const [selectedTags, setSelectedTags] = useState(buildData.tags || []);

  // Memoized computed values for display
  const unselectedSuggestedTags = useMemo(() =>
    suggestedTags.filter(tag => !selectedTags.includes(tag)),
    [suggestedTags, selectedTags]
  );
  const selectedSuggestedTags = useMemo(() =>
    suggestedTags.filter(tag => selectedTags.includes(tag)),
    [suggestedTags, selectedTags]
  );
  const selectedNonSuggestedTags = useMemo(() =>
    selectedTags.filter(tag => !suggestedTags.includes(tag)),
    [selectedTags, suggestedTags]
  );
  const [loadingSuggestions, setLoadingSuggestions] = useState(true);
  const [showTagLimitModal, setShowTagLimitModal] = useState(false);
  const [submittingBuild, setSubmittingBuild] = useState(false);

  // Initialize all categories as collapsed except the first one
  const [collapsedCategories, setCollapsedCategories] = useState(() => {
    const categories = Object.keys(ORGANIZED_TAGS);
    const initialState = {};
    categories.forEach((category, index) => {
      initialState[category] = index !== 0; // First category (index 0) is expanded
    });
    return initialState;
  });

  // Set header title based on edit mode
  useEffect(() => {
    navigation.setOptions({
      title: editMode ? 'Edit Build - Tags' : 'New Build - Tags'
    });
  }, [navigation, editMode]);

  useEffect(() => {
    const fetchSuggestedTags = async () => {
      setLoadingSuggestions(true);

      try {
        // Prepare component data for the backend
        // Prioritize sending IDs when available, send names only for custom entries
        const components = {
          case: buildData.caseId ? null : (buildData.customCase || null),
          caseId: buildData.caseId || null,
          casePartOfKit: buildData.casePartOfKit || false,
          pcb: buildData.pcbId ? null : (buildData.customPcb || null),
          pcbId: buildData.pcbId || null,
          pcbPartOfKit: buildData.pcbPartOfKit || false,
          plate: buildData.plateId ? null : (buildData.customPlate || null),
          plateId: buildData.plateId || null,
          platePartOfKit: buildData.platePartOfKit || false,
          switches: buildData.switchesId ? null : (buildData.customSwitches || null),
          switchesId: buildData.switchesId || null,
          switchesPartOfKit: buildData.switchesPartOfKit || false,
          keycaps: buildData.keycapsId ? null : (buildData.customKeycaps || null),
          keycapsId: buildData.keycapsId || null,
          keycapsPartOfKit: buildData.keycapsPartOfKit || false,
          stabilizers: buildData.stabilizersId ? null : (buildData.customStabilizers || null),
          stabilizersId: buildData.stabilizersId || null,
          stabilizersPartOfKit: buildData.stabilizersPartOfKit || false,
        };

        const response = await catalogApi.getSuggestedTags(components);

        if (response && response.status >= 200 && response.status < 300) {
          // Keep all suggested tags, don't filter out selected ones
          setSuggestedTags(response.data);
        } else {
          setSuggestedTags([]);
        }
      } catch (error) {
        // Fallback to local suggestion logic if API fails

        const suggestions = [];

        // Add size-based suggestions
        if (buildData.customCase) {
          const caseNameLower = buildData.customCase.toLowerCase();
          if (caseNameLower.includes('60')) suggestions.push('60%');
          if (caseNameLower.includes('65')) suggestions.push('65%');
          if (caseNameLower.includes('75')) suggestions.push('75%');
          if (caseNameLower.includes('tkl') || caseNameLower.includes('tenkeyless')) suggestions.push('TKL / Tenkeyless / 80%');
          if (caseNameLower.includes('alice')) suggestions.push('Alice / Arisu');
        }

        // Add mounting suggestions
        if (buildData.customCase) {
          const caseNameLower = buildData.customCase.toLowerCase();
          if (caseNameLower.includes('gasket')) suggestions.push('Gasket Mount');
          if (caseNameLower.includes('top mount')) suggestions.push('Top Mount');
        }

        // Add material suggestions
        if (!buildData.casePartOfKit && buildData.customCase) {
          suggestions.push('Aluminum'); // Most common case material
        }

        // Add PCB feature suggestions
        if (buildData.customPcb) {
          const pcbNameLower = buildData.customPcb.toLowerCase();
          if (pcbNameLower.includes('hotswap') || pcbNameLower.includes('hot-swap')) {
            suggestions.push('Hotswap');
          }
          if (pcbNameLower.includes('rgb')) suggestions.push('Per-Key RGB');
          if (pcbNameLower.includes('wireless') || pcbNameLower.includes('bluetooth')) {
            suggestions.push('Bluetooth / Wireless');
          }
        }

        // Add switch type suggestions
        if (buildData.customSwitches) {
          const switchesLower = buildData.customSwitches.toLowerCase();
          if (switchesLower.includes('linear')) suggestions.push('Linear');
          if (switchesLower.includes('tactile')) suggestions.push('Tactile');
          if (switchesLower.includes('clicky')) suggestions.push('Clicky');
          if (switchesLower.includes('silent')) suggestions.push('Silent');
        }

        // Remove duplicates and filter out already selected tags
        const uniqueSuggestions = [...new Set(suggestions)].filter(tag => !selectedTags.includes(tag));
        setSuggestedTags(uniqueSuggestions);
      } finally {
        setLoadingSuggestions(false);
      }
    };

    fetchSuggestedTags();
  }, [buildData]); // Removed selectedTags from dependencies to prevent refresh when tags change

  const toggleTag = useCallback((tag) => {
    setSelectedTags(prev => {
      if (prev.includes(tag)) {
        return prev.filter(t => t !== tag);
      } else if (prev.length < 20) {
        return [...prev, tag];
      } else {
        // Show custom modal when trying to add more than 20 tags
        setShowTagLimitModal(true);
        return prev;
      }
    });
  }, []);

  const addAllSuggestions = () => {
    // Ensure both arrays are properly spread and create a proper array
    const currentSelected = Array.isArray(selectedTags) ? selectedTags : [];
    const currentSuggested = Array.isArray(suggestedTags) ? suggestedTags : [];
    const combined = [...currentSelected, ...currentSuggested];
    const newTags = [...new Set(combined)];
    setSelectedTags(newTags);
  };

  const handleBack = () => {
    const currentData = {
      ...buildData,
      tags: selectedTags,
    };
    navigation.navigate('BuildLogStep2', { buildData: currentData, editMode });
  };

  const handleSubmit = async () => {
    // Strong, rewarding haptic feedback for final build creation
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    setSubmittingBuild(true);
    try {
      // Photos are now uploaded to cloud storage and contain valid URLs
      const processedPhotos = (buildData.photos || []);

      // Filter out local file URIs and convert to strings
      const validPhotos = processedPhotos
        .map(photo => typeof photo === 'string' ? photo : photo.uri)
        .filter(uri => uri && !uri.startsWith('file://'));

      const finalBuildData = {
        ...buildData,
        tags: selectedTags,
        photos: validPhotos,
      };

      if (editMode && buildData.id) {
        await editBuildLog(buildData.id, finalBuildData);
        // For edit mode, navigate back to detail and pop the editing steps from stack
        navigation.navigate('BuildLogDetail', {
          buildId: buildData.id,
          success: 'updated',
          fromEdit: true
        });
      } else {
        await addBuildLog(finalBuildData);
        // Success haptic feedback - like the satisfying bottom-out of a good switch
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        navigation.navigate('BuildLogList');
      }
    } finally {
      setSubmittingBuild(false);
    }
  };


  return (
    <View style={styles.container}>
      <ProgressBar
        currentStep={3}
        totalSteps={4}
      />
      <LinearGradient
        colors={colors.gradientBackground}
        style={styles.gradientContainer}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <LinearGradient
            colors={[colors.surface, colors.surfaceSecondary]}
            style={styles.formContainer}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >

            {/* Suggested Tags Section */}
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>🧠 Suggested For You</Text>
                {!loadingSuggestions && unselectedSuggestedTags.length > 0 && (
                  <TouchableOpacity
                    style={styles.addAllButtonSmall}
                    onPress={addAllSuggestions}
                    activeOpacity={0.7}
                    testID="add-all-suggestions"
                  >
                    <Text style={styles.addAllButtonSmallText}>Add all</Text>
                  </TouchableOpacity>
                )}
              </View>
              {loadingSuggestions ? (
                <View style={styles.loadingContainer}>
                  <ActivityIndicator size="small" color={colors.primary} />
                  <Text style={styles.loadingText}>Finding relevant tags...</Text>
                </View>
              ) : (
                <>
                  {unselectedSuggestedTags.length > 0 ? (
                    <View style={styles.tagsContainer}>
                      {unselectedSuggestedTags.map((tag) => (
                        <TagChip
                          key={tag}
                          tag={tag}
                          isSelected={false}
                          onPress={() => toggleTag(tag)}
                          testID={`suggested-tag-${tag}`}
                        />
                      ))}
                    </View>
                  ) : (
                    <Text style={styles.noSuggestionsText}>No suggestions available</Text>
                  )}
                </>
              )}
            </View>

            {/* Selected Tags Section */}
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>✅ Selected Tags</Text>
              </View>
              {selectedTags.length > 0 ? (
                <View style={styles.tagsContainer}>
                  {/* Show selected suggested tags first */}
                  {selectedSuggestedTags.map((tag) => (
                    <TagChip
                      key={tag}
                      tag={tag}
                      isSelected={true}
                      onPress={() => toggleTag(tag)}
                      testID={`selected-suggested-tag-${tag}`}
                    />
                  ))}
                  {/* Then show other selected tags */}
                  {selectedNonSuggestedTags.map((tag) => (
                    <TagChip
                      key={tag}
                      tag={tag}
                      isSelected={true}
                      onPress={() => toggleTag(tag)}
                      testID={`selected-tag-${tag}`}
                    />
                  ))}
                </View>
              ) : (
                <Text style={styles.noTagsText}>No tags selected yet. Choose from suggestions or browse all tags below.</Text>
              )}
            </View>

            {/* All Tags Organized */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>👀 Browse Catalog</Text>
              {Object.entries(ORGANIZED_TAGS).map(([category, tags]) => {
                const isCollapsed = collapsedCategories[category];
                return (
                  <View key={category} style={styles.categoryContainer}>
                    <TouchableOpacity
                      style={styles.categoryHeader}
                      onPress={() => setCollapsedCategories(prev => ({
                        ...prev,
                        [category]: !prev[category]
                      }))}
                      activeOpacity={0.7}
                    >
                      <Text style={styles.categoryToggle}>{isCollapsed ? '►' : '▼'}</Text>
                      <Text style={styles.categoryTitle}>{category}</Text>
                    </TouchableOpacity>
                    {!isCollapsed && (
                      <View style={styles.tagsContainer}>
                        {tags.filter(tag => !suggestedTags.includes(tag)).map((tag) => (
                          <TagChip
                            key={tag}
                            tag={tag}
                            isSelected={selectedTags.includes(tag)}
                            onPress={() => toggleTag(tag)}
                            testID={`all-tag-${tag}`}
                          />
                        ))}
                      </View>
                    )}
                  </View>
                );
              })}
            </View>

            <View style={styles.buttonContainer}>
              <TouchableOpacity
                style={styles.backButton}
                onPress={handleBack}
                activeOpacity={0.8}
                testID="back-step-button"
              >
                <Text style={styles.backButtonText}>Back</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.submitButton, submittingBuild && styles.disabledContainer]}
                onPress={handleSubmit}
                activeOpacity={0.8}
                disabled={submittingBuild}
                testID="submit-build-button"
              >
                <LinearGradient
                  colors={submittingBuild ? colors.gradientDisabled : colors.gradientPrimary}
                  style={styles.submitButtonGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  {submittingBuild ? (
                    <ActivityIndicator size="small" color={colors.textPrimary} />
                  ) : (
                    <View style={styles.submitButtonContent}>
                      <Text style={styles.submitButtonText}>
                        {editMode ? 'Update Build' : 'Create Build'}
                      </Text>
                      <Ionicons name="checkbox-outline" size={24} color={colors.textPrimary} style={styles.submitButtonIcon} />
                    </View>
                  )}
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </LinearGradient>
        </ScrollView>

        <CustomModal
          visible={showTagLimitModal}
          title="Tag Limit Reached"
          message="You can select maximum 20 tags for your build. Remove some tags to add new ones."
          confirmText="OK"
          onlyConfirm
          onConfirm={() => setShowTagLimitModal(false)}
        />
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  gradientContainer: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.sm,
  },
  formContainer: {
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    borderWidth: 2,
    borderColor: colors.border,
  },
  title: {
    ...typography.h2,
    color: colors.textPrimary,
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  section: {
    marginBottom: spacing.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sectionTitle: {
    ...typography.h4,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
  },
  loadingText: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginLeft: spacing.sm,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  tagChip: {
    borderRadius: borderRadius.full,
    overflow: 'hidden',
  },
  tagChipSelected: {
    // Selected style handled by gradient colors
  },
  tagChipGradient: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  tagChipText: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  tagChipTextSelected: {
    color: colors.textPrimary,
    fontWeight: '600',
  },
  addAllButton: {
    backgroundColor: colors.surfaceTertiary,
    borderRadius: borderRadius.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: colors.border,
  },
  addAllButtonText: {
    ...typography.bodySmall,
    color: colors.primary,
    fontWeight: '600',
  },
  addAllButtonSmall: {
    backgroundColor: colors.surfaceTertiary,
    borderRadius: borderRadius.sm,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  addAllButtonSmallText: {
    ...typography.caption,
    color: colors.primary,
    fontWeight: '600',
  },
  noSuggestionsText: {
    ...typography.bodySmall,
    color: colors.textTertiary,
    fontStyle: 'italic',
    padding: spacing.md,
    backgroundColor: colors.surfaceTertiary,
    borderRadius: borderRadius.md,
  },
  noTagsText: {
    ...typography.bodySmall,
    color: colors.textTertiary,
    fontStyle: 'italic',
    padding: spacing.md,
    backgroundColor: colors.surfaceTertiary,
    borderRadius: borderRadius.md,
  },
  categoryContainer: {
    marginBottom: spacing.sm,
  },
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  categoryToggle: {
    ...typography.body,
    color: colors.primary,
    marginRight: spacing.sm,
    fontWeight: '600',
    width: 16,
    textAlign: 'center',
  },
  categoryTitle: {
    ...typography.body,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  buttonContainer: {
    marginTop: spacing.xs,
    flexDirection: 'row',
    gap: spacing.md,
  },
  backButton: {
    flex: 1,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceTertiary,
    paddingVertical: spacing.lg,
    alignItems: 'center',
  },
  backButtonText: {
    ...typography.body,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  submitButton: {
    flex: 2,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  submitButtonGradient: {
    paddingVertical: spacing.lg + 2,
    alignItems: 'center',
  },
  submitButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  submitButtonText: {
    ...typography.body,
    color: colors.textPrimary,
    fontWeight: '600',
    fontSize: 18,
  },
  submitButtonIcon: {
    marginLeft: spacing.xs,
  },
  disabledContainer: {
    opacity: 0.7,
  },
});
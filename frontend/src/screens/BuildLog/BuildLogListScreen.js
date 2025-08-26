import React, { useEffect, useRef, useState, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator, Image, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useFocusEffect } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useBuildLogs } from '../../context/BuildLogContext';
import { useAuth } from '../../context/AuthContext';
import { colors, typography, spacing, borderRadius, shadows } from '../../constants/theme';

export default function BuildLogListScreen({ navigation }) {
  const { buildLogs, loading, fetchBuildLogs } = useBuildLogs();
  const { user } = useAuth();
  const flatListRef = useRef(null);
  const [lastFetchTime, setLastFetchTime] = useState(Date.now());
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchBuildLogs();
    setLastFetchTime(Date.now());
  }, []);

  // Smart focus-based refresh: only refresh if data is stale (15+ minutes old)
  useFocusEffect(
    useCallback(() => {
      const timeSinceLastFetch = Date.now() - lastFetchTime;
      const STALE_TIME = 15 * 60 * 1000; // 15 minutes
      
      if (timeSinceLastFetch > STALE_TIME) {
        fetchBuildLogs();
        setLastFetchTime(Date.now());
      }
    }, [lastFetchTime, fetchBuildLogs])
  );

  // Handle pull-to-refresh
  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      await fetchBuildLogs();
      setLastFetchTime(Date.now());
    } finally {
      setRefreshing(false);
    }
  }, [fetchBuildLogs]);

  // Sort builds by most recently created first
  const sortedBuildLogs = buildLogs.sort((a, b) => {
    const dateA = new Date(a.createdAt || 0);
    const dateB = new Date(b.createdAt || 0);
    return dateB - dateA; // Newest first
  });

  // Check if user has reached the build limit
  const hasReachedBuildLimit = sortedBuildLogs.length >= 30;

  const formatComponentValue = (customValue, catalogItem, partOfKit) => {
    // Scenario A: Part of kit
    if (partOfKit) {
      return 'Part of the kit';
    }
    
    // Scenario B: Catalog item (show just name)
    if (catalogItem?.name) {
      return catalogItem.name;
    }
    
    // Scenario C: Custom string or N/A
    if (customValue && customValue.trim()) {
      return customValue;
    }
    
    return 'N/A';
  };

  const renderBuildItem = ({ item }) => (
    <View
      style={styles.item}
      testID={`build-item-${item.id}`}
    >
      <LinearGradient
        colors={[colors.surface, colors.surfaceSecondary]}
        style={styles.itemGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.itemHeader}>
          <View style={styles.buildNameButton}>
            <Text style={styles.itemTitle} numberOfLines={2} ellipsizeMode="tail">{item.name}</Text>
          </View>
          <View style={styles.dateKeycap}>
            <Text style={styles.itemDate}>
              {item.createdAt ? (
                <>
                  {new Date(item.createdAt).toLocaleDateString('en-US', { month: 'short' })}
                  {"\n"}
                  '{new Date(item.createdAt).getFullYear().toString().slice(-2)}
                </>
              ) : (
                'Recent'
              )}
            </Text>
          </View>
        </View>
        
        <View style={styles.itemSpecs}>
          <View style={styles.specRow}>
            <Text style={styles.specLabel}>Case</Text>
            <Text style={styles.specValue} numberOfLines={2} ellipsizeMode="tail">
              {formatComponentValue(item.customCase, item.case, false)}
            </Text>
          </View>
          <View style={styles.specRow}>
            <Text style={styles.specLabel}>Switches</Text>
            <Text style={styles.specValue} numberOfLines={2} ellipsizeMode="tail">
              {formatComponentValue(item.customSwitches, item.switches, item.switchesPartOfKit)}
            </Text>
          </View>
          <View style={[styles.specRow, styles.lastSpecRow]}>
            <Text style={styles.specLabel}>Keycaps</Text>
            <Text style={styles.specValue} numberOfLines={2} ellipsizeMode="tail">
              {formatComponentValue(item.customKeycaps, item.keycaps, item.keycapsPartOfKit)}
            </Text>
          </View>
        </View>
        
        <View style={styles.itemFooter}>
          <View style={styles.photoPreviewKeycap}>
            <View style={styles.photoPreviewContainer}>
              {item.photos && item.photos.length > 0 ? (
                <Image 
                  source={{ uri: item.photos[0] }}
                  style={styles.photoPreview}
                  resizeMode="cover"
                />
              ) : (
                <View style={styles.noPhotoContainer}>
                  <Text style={styles.noPhotoText}>📷</Text>
                </View>
              )}
            </View>
          </View>
          <View style={styles.voteKeycap}>
            <Text style={styles.voteKeycapText}>
              ↑{item.voteCount || 0}
            </Text>
          </View>
          <TouchableOpacity 
            style={styles.viewButtonKeycap}
            onPress={() => navigation.navigate('BuildLogDetail', { buildId: item.id })}
            activeOpacity={0.8}
            testID={`view-details-${item.id}`}
          >
            <Text style={styles.viewButtonText}>View Details</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </View>
  );

  const EmptyState = () => (
    <View style={styles.emptyState}>
      <View style={styles.emptyIconContainer}>
        <Image 
          source={require('../../../assets/keyboard_icon.png')}
          style={styles.emptyIcon}
          resizeMode="contain"
        />
      </View>
      
      <View style={styles.communityChip}>
        <View style={styles.chipContent}>
          <Text style={styles.communityChipText}>Ready to flex your KEEB?</Text>
          <Text style={styles.emptySubtitle}>
            Document your switches, showcase your endgame
          </Text>
        </View>
        <TouchableOpacity 
          style={styles.addFirstBuildButton}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            navigation.navigate('BuildLogStep1');
          }}
          activeOpacity={0.8}
          testID="add-first-build-button"
        >
          <LinearGradient
            colors={colors.gradientPrimary}
            style={styles.addButtonGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Text style={styles.addFirstBuildText}>Add First Build</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );

  const LoadingScreen = () => (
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
          <View style={styles.headerContent}>
            <View style={styles.headerTextContainer}>
              <Text style={styles.headerTitle}>My Keebs</Text>
              <Text style={styles.headerSubtitle}>Loading your builds...</Text>
            </View>
            <View style={[styles.profileButton, { opacity: 0.5 }]}>
              <View style={styles.profileButtonContent}>
                <Ionicons name="person-circle-outline" size={24} color={colors.primary} />
                <Text style={styles.profileButtonText}>Profile</Text>
              </View>
            </View>
          </View>
        </View>
        
        <View style={styles.loadingContainer}>
          <LinearGradient
            colors={[colors.surface, colors.surfaceSecondary]}
            style={styles.loadingGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <ActivityIndicator size="large" color={colors.primary} />
            <Text style={styles.loadingText}>Loading your builds...</Text>
          </LinearGradient>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );

  if (loading) {
    return <LoadingScreen />;
  }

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
          <View style={styles.headerContent}>
            <View style={styles.headerTextContainer}>
              <Text style={styles.headerTitle}>My Keebs</Text>
              <Text style={styles.headerSubtitle}>
                {sortedBuildLogs.length} build{sortedBuildLogs.length !== 1 ? 's' : ''} in your collection
              </Text>
            </View>
            <TouchableOpacity 
              style={styles.profileButton}
              onPress={() => {
                if (user?.id) {
                  navigation.navigate('UserProfile', { userId: user.id });
                }
              }}
              activeOpacity={0.8}
              testID="profile-button"
            >
              <View style={styles.profileButtonContent}>
                <Ionicons name="person-circle-outline" size={24} color={colors.primary} />
                <Text style={styles.profileButtonText}>Profile</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {sortedBuildLogs.length === 0 ? (
          <EmptyState />
        ) : (
          <>
            <View style={styles.addButtonContainer}>
              <TouchableOpacity 
                style={[styles.addButton, hasReachedBuildLimit && styles.addButtonDisabled]}
                onPress={hasReachedBuildLimit ? null : () => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  navigation.navigate('BuildLogStep1');
                }}
                activeOpacity={hasReachedBuildLimit ? 1 : 0.8}
                testID="add-new-build-button"
                disabled={hasReachedBuildLimit}
              >
                <LinearGradient
                  colors={hasReachedBuildLimit ? [colors.surfaceTertiary, colors.surfaceTertiary] : colors.gradientPrimary}
                  style={styles.addButtonGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <View style={styles.addButtonContent}>
                    {!hasReachedBuildLimit && <Ionicons name="add-circle-outline" size={24} color={colors.textPrimary} style={styles.addButtonIcon} />}
                    <Text style={[styles.addButtonText, hasReachedBuildLimit && styles.addButtonTextDisabled]}>
                      {hasReachedBuildLimit ? 'Max 30 Builds Reached' : 'Add New Build'}
                    </Text>
                  </View>
                </LinearGradient>
              </TouchableOpacity>
            </View>

            <FlatList
              ref={flatListRef}
              data={sortedBuildLogs}
              keyExtractor={item => item.id.toString()}
              renderItem={renderBuildItem}
              style={styles.list}
              contentContainerStyle={styles.listContent}
              showsVerticalScrollIndicator={false}
              refreshControl={
                <RefreshControl
                  refreshing={refreshing}
                  onRefresh={handleRefresh}
                  tintColor={colors.primary}
                  colors={[colors.primary]}
                />
              }
            />
          </>
        )}
      </LinearGradient>
    </SafeAreaView>
  );
}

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
    paddingBottom: spacing.md,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTextContainer: {
    flex: 1,
  },
  headerTitle: {
    ...typography.h1,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  headerSubtitle: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  profileButton: {
    backgroundColor: colors.surfaceTertiary,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  profileButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    gap: spacing.xs,
  },
  profileButtonText: {
    ...typography.bodySmall,
    color: colors.primary,
    fontWeight: '600',
  },
  addButtonContainer: {
    marginHorizontal: spacing.sm,
  },
  addButton: {
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  addButtonDisabled: {
    opacity: 0.6,
  },
  addButtonGradient: {
    paddingVertical: spacing.lg,
    alignItems: 'center',
  },
  addButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  addButtonIcon: {
    marginRight: spacing.xs,
  },
  addButtonText: {
    ...typography.body,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  addButtonTextDisabled: {
    color: colors.textSecondary,
  },
  list: {
    flex: 1,
  },
  listContent: {
    padding: spacing.md,
  },
  item: {
    marginBottom: spacing.md,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: colors.border,
  },
  itemGradient: {
    padding: spacing.md,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  buildNameButton: {
    flex: 1,
    backgroundColor: colors.success,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
    shadowColor: colors.success,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 6,
    marginRight: spacing.sm,
  },
  itemTitle: {
    ...typography.h4,
    color: colors.textPrimary,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  dateKeycap: {
    backgroundColor: colors.surfaceTertiary,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  itemDate: {
    ...typography.caption,
    color: colors.textSecondary,
    fontFamily: 'monospace',
    fontWeight: '600',
    textAlign: 'center',
    lineHeight: 12,
  },
  itemSpecs: {
    marginBottom: spacing.sm,
  },
  specRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  lastSpecRow: {
    marginBottom: 0,
  },
  specLabel: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  specValue: {
    ...typography.bodySmall,
    color: colors.textPrimary,
    flex: 1,
    textAlign: 'right',
    marginLeft: spacing.sm,
    backgroundColor: colors.surfaceTertiary,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
    fontFamily: 'monospace',
    fontWeight: '600',
  },
  notesContainer: {
    backgroundColor: colors.surfaceTertiary,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    marginBottom: spacing.md,
  },
  itemNotes: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    fontStyle: 'italic',
    lineHeight: 20,
  },
  itemFooter: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingTop: spacing.sm,
    borderTopWidth: 2,
    borderTopColor: colors.border,
  },
  photoPreviewKeycap: {
    backgroundColor: colors.surfaceTertiary,
    borderRadius: borderRadius.sm,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
    overflow: 'hidden',
  },
  photoPreviewContainer: {
    width: 48,
    height: 36,
  },
  photoPreview: {
    width: '100%',
    height: '100%',
    borderRadius: borderRadius.sm,
  },
  voteKeycap: {
    backgroundColor: colors.surfaceTertiary,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: colors.border,
    borderBottomWidth: 2,
    borderBottomColor: colors.success,
    borderRightWidth: 1,
    borderRightColor: colors.border + '80',
    paddingHorizontal: spacing.xs,
    paddingVertical: spacing.sm,
    minWidth: 38,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 4,
  },
  voteKeycapText: {
    ...typography.caption,
    color: colors.textPrimary,
    fontFamily: 'monospace',
    fontWeight: '700',
    fontSize: 10,
  },
  noPhotoContainer: {
    width: 48,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.sm,
  },
  noPhotoText: {
    fontSize: 16,
    opacity: 0.5,
  },
  viewButtonKeycap: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 4,
  },
  viewButtonText: {
    ...typography.bodySmall,
    color: colors.textPrimary,
    fontWeight: '700',
    fontFamily: 'monospace',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  emptyIconContainer: {
    marginBottom: spacing.xl,
    alignItems: 'center',
    width: '100%',
  },
  emptyIcon: {
    width: '100%',
    height: 180,
  },
  communityChip: {
    backgroundColor: colors.surface,
    borderRadius: 24,
    alignItems: 'center',
    width: '100%',
    borderWidth: 2,
    borderColor: colors.primary,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
    overflow: 'hidden',
  },
  chipContent: {
    paddingTop: spacing.xl,
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.md,
    alignItems: 'center',
  },
  communityChipText: {
    ...typography.h3,
    color: colors.primary,
    marginBottom: spacing.sm,
    textAlign: 'center',
    fontWeight: '700',
  },
  emptySubtitle: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  addFirstBuildButton: {
    width: '100%',
    marginTop: spacing.md,
  },
  addFirstBuildText: {
    ...typography.h4,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  loadingGradient: {
    padding: spacing.xl,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    width: '100%',
    maxWidth: 300,
  },
  loadingText: {
    ...typography.body,
    color: colors.textSecondary,
    marginTop: spacing.lg,
    textAlign: 'center',
  },
});

import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet, Dimensions, ActivityIndicator, RefreshControl, ScrollView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { useBuildLogs } from '../../context/BuildLogContext';
import { colors, typography, spacing, borderRadius, shadows } from '../../constants/theme';
import UserChip from '../../components/Shared/UserChip';

const numColumns = 2;
const screenWidth = Dimensions.get('window').width;
const imageWidth = (screenWidth - (spacing.sm * 2) - (spacing.xs * 4)) / numColumns;
const imageHeight = (imageWidth * 3) / 4; // 4:3 aspect ratio

export default function GalleryScreen({ navigation }) {
  const { 
    galleryBuilds, 
    loading, 
    refreshing, 
    loadingMore, 
    galleryPagination, 
    fetchGalleryBuilds
  } = useBuildLogs();
  const [sortDropdownVisible, setSortDropdownVisible] = useState(false);
  const [selectedSort, setSelectedSort] = useState('newest');
  const [onEndReachedCalledDuringMomentum, setOnEndReachedCalledDuringMomentum] = useState(true);

  // Helper function to format component values (same as other screens)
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

  const sortOptions = [
    { id: 'newest', label: 'Newest', icon: '🕐' },
    { id: 'top', label: 'Top', icon: '🔥' },
    { id: 'trending', label: 'Trending', icon: '📈' },
  ];

  // Fetch data on mount and when sort changes
  useEffect(() => {
    fetchGalleryBuilds(selectedSort, false, false);
  }, [selectedSort]);

  // Handle pull-to-refresh
  const handleRefresh = () => {
    fetchGalleryBuilds(selectedSort, true, false);
  };

  // Handle infinite scroll (load more)
  const handleLoadMore = () => {
    if (loadingMore || !galleryPagination.hasNextPage) return;
    if (onEndReachedCalledDuringMomentum) return;
    setOnEndReachedCalledDuringMomentum(true);
    fetchGalleryBuilds(selectedSort, false, true);
  };

  // Handle sort change
  const handleSortChange = (newSort) => {
    setSelectedSort(newSort);
    setSortDropdownVisible(false);
  };

  const renderBuildItem = ({ item }) => (
    <TouchableOpacity
      style={[styles.item, { maxWidth: imageWidth }]}
      onPress={() => navigation.navigate('BuildLogDetail', { buildId: item.id })}
      activeOpacity={0.8}
      testID={`gallery-build-item-${item.id}`}
    >
      <LinearGradient
        colors={[colors.surface, colors.surfaceSecondary]}
        style={styles.itemGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        {/* Image Section - Centered Focus */}
        <View style={styles.imageContainer}>
          {item.photos && item.photos.length > 0 ? (
            <Image 
              source={{ uri: item.photos[0] }}
              style={styles.image}
              resizeMode="cover"
            />
          ) : (
            <LinearGradient
              colors={[colors.background, colors.surfaceSecondary]}
              style={styles.noImageContainer}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Text style={styles.noImageText}>📷</Text>
              <Text style={styles.noImageSubtext}>No photos:(</Text>
            </LinearGradient>
          )}
          
          {/* Vote Count - Top Right */}
          <View style={styles.voteKeycap}>
            <Text style={styles.voteKeycapText}>
              ↑{item.voteCount || 0}
            </Text>
          </View>
          
          
          {/* Owner - Bottom Right */}
          {item.user && (
            <View style={styles.ownerOverlay}>
              <Text style={styles.ownerOverlayText} numberOfLines={1}>
                by {item.user.username}
              </Text>
            </View>
          )}
          
        </View>
        
        {/* Build Info Section - Organized */}
        <View style={styles.buildInfo}>
          <Text style={styles.buildTitle} numberOfLines={1}>
            {item.name}
          </Text>
          <Text style={styles.buildSubtitle} numberOfLines={1}>
            {formatComponentValue(item.customCase, item.case, false)}
          </Text>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );

  const SortChip = () => {
    const selectedOption = sortOptions.find(option => option.id === selectedSort);
    
    return (
      <View style={styles.sortChipContainer}>
        <TouchableOpacity
          style={styles.sortChip}
          onPress={() => setSortDropdownVisible(!sortDropdownVisible)}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={[colors.surface, colors.surfaceSecondary]}
            style={styles.sortChipGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Text style={styles.sortChipText}>
              {selectedOption?.icon} {selectedOption?.label}
            </Text>
            <Text style={[styles.sortChipArrow, { transform: [{ rotate: sortDropdownVisible ? '180deg' : '0deg' }] }]}>▼</Text>
          </LinearGradient>
        </TouchableOpacity>
        
        {sortDropdownVisible && (
        <View style={styles.dropdown} pointerEvents="box-none">
          <LinearGradient
            colors={[colors.surface, colors.surfaceSecondary]}
            style={styles.dropdownGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            {sortOptions.map((option) => (
              <TouchableOpacity
                key={option.id}
                style={styles.dropdownOption}
                onPress={() => {
                  handleSortChange(option.id);
                }}
                activeOpacity={0.7}
              >
                <View style={styles.radioButton}>
                  <View style={[
                    styles.radioButtonInner,
                    selectedSort === option.id && styles.radioButtonSelected
                  ]} />
                </View>
                <Text style={styles.dropdownOptionIcon}>{option.icon}</Text>
                <Text style={[
                  styles.dropdownOptionText,
                  selectedSort === option.id && styles.dropdownOptionTextSelected
                ]}>
                  {option.label}
                </Text>
              </TouchableOpacity>
            ))}
          </LinearGradient>
        </View>
        )}
      </View>
    );
  };

  const FilterChip = () => (
    <View style={styles.sortChipContainer}>
      <TouchableOpacity
        style={[styles.sortChip, styles.filterChipDisabled]}
        activeOpacity={1}
        disabled={true}
      >
        <LinearGradient
          colors={[colors.surfaceTertiary + '60', colors.surface + '60']}
          style={styles.sortChipGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Text style={[styles.sortChipText, styles.filterChipText]}>
            🔍 Filter
          </Text>
          <Text style={[styles.sortChipArrow, styles.filterChipText]}>Coming soon</Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );

  const EmptyState = () => (
    <View style={styles.emptyState}>
      <LinearGradient
        colors={[colors.surface, colors.surfaceSecondary]}
        style={styles.emptyGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Text style={styles.emptyTitle}>Where did all the keebs go?🤔</Text>
        <Text style={styles.emptySubtitle}>
          Pull down to refresh and discover some amazing builds!
        </Text>
      </LinearGradient>
    </View>
  );

  if (loading) {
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
            <Text style={styles.headerTitle}>Keebs Gallery</Text>
            <View style={styles.chipsContainer}>
              <View style={[styles.sortChipContainer, { opacity: 0.5 }]}>
                <View style={styles.sortChip}>
                  <LinearGradient
                    colors={[colors.surface, colors.surfaceSecondary]}
                    style={styles.sortChipGradient}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                  >
                    <Text style={styles.sortChipText}>
                      {sortOptions.find(option => option.id === selectedSort)?.icon} {sortOptions.find(option => option.id === selectedSort)?.label}
                    </Text>
                    <Text style={styles.sortChipArrow}>▼</Text>
                  </LinearGradient>
                </View>
              </View>
              <View style={styles.sortChipContainer}>
                <View style={[styles.sortChip, styles.filterChipDisabled]}>
                  <LinearGradient
                    colors={[colors.surfaceTertiary + '60', colors.surface + '60']}
                    style={styles.sortChipGradient}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                  >
                    <Text style={[styles.sortChipText, styles.filterChipText]}>🔍 Filter</Text>
                    <Text style={[styles.sortChipArrow, styles.filterChipText]}>Coming soon</Text>
                  </LinearGradient>
                </View>
              </View>
            </View>
          </View>
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <ActivityIndicator size="large" />
          </View>
        </LinearGradient>
      </SafeAreaView>
    );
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
          <Text style={styles.headerTitle}>Keebs Gallery</Text>
          <View style={styles.chipsContainer}>
            <SortChip />
            <FilterChip />
          </View>
        </View>

        {/* Dropdown overlay - closes dropdown when clicked outside */}
        {sortDropdownVisible && (
          <TouchableOpacity 
            style={styles.dropdownOverlay}
            activeOpacity={1}
            onPress={() => setSortDropdownVisible(false)}
          />
        )}

        <View style={styles.listWrapper}>
          {galleryBuilds.length === 0 ? (
            <ScrollView
              style={styles.emptyScrollView}
              contentContainerStyle={styles.emptyScrollContent}
              refreshControl={
                <RefreshControl
                  refreshing={refreshing}
                  onRefresh={handleRefresh}
                  tintColor={colors.primary}
                  colors={[colors.primary]}
                />
              }
              showsVerticalScrollIndicator={false}
            >
              <EmptyState />
            </ScrollView>
          ) : (
            <FlatList
              data={galleryBuilds}
              keyExtractor={item => item.id.toString()}
              numColumns={numColumns}
              renderItem={renderBuildItem}
              contentContainerStyle={styles.listContainer}
              showsVerticalScrollIndicator={false}
              refreshControl={
                <RefreshControl
                  refreshing={refreshing}
                  onRefresh={handleRefresh}
                  tintColor={colors.primary}
                  colors={[colors.primary]}
                />
              }
              onEndReached={handleLoadMore}
              onEndReachedThreshold={0.2}
              onScrollBeginDrag={() => setOnEndReachedCalledDuringMomentum(false)}
              onMomentumScrollBegin={() => setOnEndReachedCalledDuringMomentum(false)}
              maintainVisibleContentPosition={{
                minIndexForVisible: 0,
                autoscrollToTopThreshold: 1,
              }}
              ListFooterComponent={() => 
                loadingMore ? (
                  <View style={styles.loadingMore}>
                    <ActivityIndicator size="small" color={colors.primary} />
                    <Text style={styles.loadingMoreText}>Loading more...</Text>
                  </View>
                ) : null
              }
            />
          )}
        </View>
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
    position: 'relative',
    zIndex: 10,
    elevation: Platform.OS === 'android' ? 16 : 0,
    overflow: 'visible',
  },
  headerTitle: {
    ...typography.h1,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  headerSubtitle: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  chipsContainer: {
    flexDirection: 'row',
    gap: spacing.sm,
    width: '100%',
    overflow: 'visible',
  },
  listContainer: {
    padding: spacing.sm,
  },
  item: {
    flex: 1,
    margin: spacing.xs,
    borderRadius: 24,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  itemGradient: {
    borderRadius: 23,
    overflow: 'hidden',
  },
  imageContainer: {
    position: 'relative',
    width: '100%',
    height: imageHeight,
    borderTopLeftRadius: 23,
    borderTopRightRadius: 23,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  noImageContainer: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: spacing.lg,
  },
  noImageText: {
    fontSize: 40,
    opacity: 0.5,
  },
  noImageSubtext: {
    ...typography.caption,
    color: colors.textTertiary,
    marginTop: spacing.xs,
    fontSize: 12,
  },
  buildInfo: {
    padding: spacing.sm,
  },
  buildTitle: {
    ...typography.h4,
    color: colors.textPrimary,
    fontWeight: '700',
    fontSize: 14,
    lineHeight: 16,
    marginBottom: spacing.xs,
  },
  buildSubtitle: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  ownerOverlay: {
    position: 'absolute',
    bottom: spacing.sm,
    right: spacing.sm,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    paddingHorizontal: spacing.xs,
    paddingVertical: 2,
    borderRadius: borderRadius.sm,
    maxWidth: imageWidth - spacing.sm * 2 - spacing.xs * 2,
  },
  ownerOverlayText: {
    ...typography.caption,
    color: colors.textPrimary,
    fontSize: 10,
    fontWeight: '500',
    opacity: 0.9,
  },
  voteKeycap: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    backgroundColor: colors.surfaceTertiary,
    borderRadius: 3,
    borderWidth: 1,
    borderColor: colors.border,
    borderBottomWidth: 2,
    borderBottomColor: colors.success,
    borderRightWidth: 1,
    borderRightColor: colors.border + '80',
    paddingHorizontal: spacing.xs - 1,
    paddingVertical: 1,
    minWidth: 32,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1,
    elevation: 2,
  },
  voteKeycapText: {
    ...typography.caption,
    color: colors.textPrimary,
    fontFamily: 'monospace',
    fontWeight: '700',
    fontSize: 9,
  },
  emptyScrollView: {
    flex: 1,
  },
  emptyScrollContent: {
    flex: 1,
    justifyContent: 'center',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  emptyGradient: {
    padding: spacing.md,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    width: '100%',
    borderWidth: 2,
    borderColor: colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 8,
  },
  emptyTitle: {
    ...typography.h2,
    color: colors.textPrimary,
    marginBottom: spacing.md,
    textAlign: 'center',
    fontWeight: '700',
  },
  emptySubtitle: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.md,
    lineHeight: 24,
  },
  addFirstBuildButton: {
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  addButtonGradient: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  addFirstBuildText: {
    ...typography.body,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  // Sort chip styles
  sortChipContainer: {
    flex: 1,
    position: 'relative',
    zIndex: 1000,
    elevation: Platform.OS === 'android' ? 20 : 0,
  },
  sortChip: {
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
  sortChipGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    gap: spacing.xs,
  },
  sortChipText: {
    ...typography.bodySmall,
    color: colors.textPrimary,
    fontWeight: '600',
    fontSize: 14,
  },
  sortChipArrow: {
    ...typography.caption,
    color: colors.textSecondary,
    fontSize: 10,
  },
  // Dropdown styles
  dropdown: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    marginTop: spacing.xs,
    borderRadius: borderRadius.md,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: Platform.OS === 'android' ? 24 : 8,
    zIndex: 2000,
  },
  dropdownGradient: {
    padding: spacing.sm,
  },
  dropdownOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.sm,
    borderRadius: borderRadius.sm,
    marginBottom: spacing.xs,
    gap: spacing.sm,
  },
  radioButton: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioButtonInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'transparent',
  },
  radioButtonSelected: {
    backgroundColor: colors.primary,
  },
  dropdownOptionIcon: {
    fontSize: 14,
    width: 18,
    textAlign: 'center',
  },
  dropdownOptionText: {
    ...typography.body,
    color: colors.textPrimary,
    flex: 1,
    fontWeight: '500',
    fontSize: 13,
  },
  dropdownOptionTextSelected: {
    color: colors.primary,
    fontWeight: '600',
  },
  // Loading more styles
  loadingMore: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing.lg,
    gap: spacing.sm,
  },
  loadingMoreText: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  // Filter chip styles
  filterChipDisabled: {
    opacity: 0.6,
    borderColor: colors.border + '60',
    shadowOpacity: 0.05,
  },
  filterChipText: {
    color: colors.textSecondary,
    opacity: 0.7,
  },
  // Dropdown overlay styles
  dropdownOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 5, // Below header (10) and dropdown (2000), above grid (0)
    backgroundColor: 'transparent',
    elevation: Platform.OS === 'android' ? 2 : 0,
  },
  listWrapper: {
    flex: 1,
    position: 'relative',
    zIndex: 0,
  },
});

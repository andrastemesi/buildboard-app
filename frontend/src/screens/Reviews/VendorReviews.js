import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, TextInput, StyleSheet, Linking, ActivityIndicator, RefreshControl } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { colors, typography, spacing, borderRadius } from '../../constants/theme';
import RatingModal from './RatingModal';
import { fetchVendors, fetchVendorScores, submitVendorReview, deleteVendorReview } from '../../api/vendors';
import { useToast } from '../../context/ToastContext';


const VendorReviews = () => {
  const { showToast } = useToast();
  const [searchQuery, setSearchQuery] = useState('');
  const [vendors, setVendors] = useState([]);
  const [filteredVendors, setFilteredVendors] = useState([]);
  const [ratingModalVisible, setRatingModalVisible] = useState(false);
  const [selectedVendor, setSelectedVendor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [lastFullFetch, setLastFullFetch] = useState(0);
  const [lastScoreFetch, setLastScoreFetch] = useState(0);

  // Load vendors on mount
  useEffect(() => {
    loadVendors();
  }, []);

  // Smart refresh logic on focus
  useFocusEffect(
    useCallback(() => {
      const timeSinceLastScoreFetch = Date.now() - lastScoreFetch;
      const timeSinceLastFullFetch = Date.now() - lastFullFetch;
      const SCORE_STALE_TIME = 2 * 60 * 60 * 1000; // 2 hours
      const FULL_STALE_TIME = 3 * 24 * 60 * 60 * 1000; // 3 days
    
      if (timeSinceLastFullFetch > FULL_STALE_TIME) {
        // Full refetch if data is older than 3 days
        loadVendors();
      } else if (timeSinceLastScoreFetch > SCORE_STALE_TIME) {
        // Score refresh if scores are older than 2 hours
        refreshScores();
      }
    }, [lastScoreFetch, lastFullFetch])
  );

  const loadVendors = async () => {
    try {
      setLoading(true);
      const data = await fetchVendors();
      setVendors(data.vendors);
      setFilteredVendors(data.vendors);
      setLastFullFetch(Date.now());
      setLastScoreFetch(Date.now());
    } catch (error) {
      console.error('Error loading vendors:', error);
    } finally {
      setLoading(false);
    }
  };

  const refreshScores = async () => {
    try {
      const data = await fetchVendorScores();
      setVendors(prev => prev.map(vendor => ({
        ...vendor,
        averageRating: data.scores[vendor.id]?.averageRating ?? vendor.averageRating,
        reviewCount: data.scores[vendor.id]?.reviewCount ?? vendor.reviewCount,
        userRating: data.scores[vendor.id]?.userRating ?? vendor.userRating
      })));
      // Update filtered vendors as well
      setFilteredVendors(prev => prev.map(vendor => ({
        ...vendor,
        averageRating: data.scores[vendor.id]?.averageRating ?? vendor.averageRating,
        reviewCount: data.scores[vendor.id]?.reviewCount ?? vendor.reviewCount,
        userRating: data.scores[vendor.id]?.userRating ?? vendor.userRating
      })));
      setLastScoreFetch(Date.now());
    } catch (error) {
      console.error('Error refreshing scores:', error);
    }
  };

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      await refreshScores();
    } finally {
      setRefreshing(false);
    }
  }, []);

  const handleSearch = (query) => {
    setSearchQuery(query);
    if (query.trim().length < 2) {
      setFilteredVendors(vendors);
    } else {
      const filtered = vendors.filter(vendor =>
        vendor.name.toLowerCase().includes(query.toLowerCase()) ||
        vendor.description.toLowerCase().includes(query.toLowerCase()) ||
        vendor.location.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredVendors(filtered);
    }
  };

  const handleRateVendor = (vendor) => {
    setSelectedVendor(vendor);
    setRatingModalVisible(true);
  };

  const handleSubmitRating = async (rating) => {
    try {
      if (rating === 0) {
        // Delete review
        const response = await deleteVendorReview(selectedVendor.id);
        updateVendorInState(response.vendor);
        showToast('Review removed successfully', 'success');
      } else {
        // Submit review
        const response = await submitVendorReview(selectedVendor.id, rating);
        updateVendorInState(response.vendor);
        showToast('Review submitted successfully', 'success');
      }
    } catch (error) {
      console.error('Error submitting rating:', error);
      showToast('Failed to submit review. Please try again.', 'error');
      throw error; // Re-throw to let the modal handle loading state
    }
  };

  const updateVendorInState = (updatedVendor) => {
    const updateVendorArray = (vendorArray) =>
      vendorArray.map(vendor =>
        vendor.id === updatedVendor.id
          ? { ...vendor, ...updatedVendor }
          : vendor
      );

    setVendors(updateVendorArray);
    setFilteredVendors(updateVendorArray);
  };

  const handleLinkPress = (website) => {
    const url = website.startsWith('http') ? website : `https://${website}`;
    Linking.openURL(url).catch(err => console.error('Error opening URL:', err));
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(
          <Ionicons key={i} name="star" size={14} color={colors.warning} />
        );
      } else if (i === fullStars && hasHalfStar) {
        stars.push(
          <Ionicons key={i} name="star-half" size={14} color={colors.warning} />
        );
      } else {
        stars.push(
          <Ionicons key={i} name="star-outline" size={14} color={colors.textTertiary} />
        );
      }
    }
    return stars;
  };

  const renderVendorItem = ({ item }) => {
    const userRating = item.userRating;
    
    return (
      <View style={styles.vendorCard}>
        <LinearGradient
          colors={[colors.surface, colors.surfaceSecondary]}
          style={styles.vendorCardGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          {/* Header with name and link */}
          <View style={styles.vendorHeader}>
            <View style={styles.vendorNameRow}>
              <View style={styles.nameWithLink}>
                <View style={styles.nameAccent} />
                <Text style={styles.vendorName} numberOfLines={1}>
                  {item.name}
                </Text>
                <TouchableOpacity 
                  onPress={() => handleLinkPress(item.website)} 
                  activeOpacity={0.7}
                  style={styles.linkIcon}
                >
                  <Ionicons name="link-outline" size={18} color={colors.primary} />
                </TouchableOpacity>
              </View>
            </View>
            <View style={styles.ratingLocationRow}>
              <View style={styles.ratingContainer}>
                <View style={styles.starsContainer}>
                  {renderStars(item.averageRating)}
                </View>
                <Text style={styles.ratingText}>
                  {item.averageRating.toFixed(1)} ({item.reviewCount})
                </Text>
              </View>
              <View style={styles.locationContainer}>
                <Ionicons name="location-outline" size={14} color={colors.textTertiary} />
                <Text style={styles.locationText}>
                  {item.location}
                </Text>
              </View>
            </View>
          </View>
          
          {/* Description */}
          <Text style={styles.vendorDetails} numberOfLines={3}>
            {item.description}
          </Text>
          
          {/* Bottom Row - Rating Badge and Review Button */}
          <View style={styles.bottomRow}>
            {userRating ? (
              <View style={styles.userRatingBadge}>
                <Text style={styles.userRatingBadgeText}>Your rating: {userRating}/5</Text>
              </View>
            ) : (
              <View />
            )}
            
            <TouchableOpacity 
              style={[
                styles.reviewButton, 
                userRating && styles.reviewButtonRated
              ]} 
              activeOpacity={0.8}
              onPress={() => handleRateVendor(item)}
            >
                <Text 
                  style={[
                    styles.reviewButtonText, 
                    userRating && styles.reviewButtonTextRated
                  ]}
                >
                  Review
                </Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </View>
    );
  };

  if (loading) {
    return (
      <View style={[styles.container, styles.loadingContainer]}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.loadingText}>Loading vendors...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <LinearGradient
          colors={[colors.surface, colors.surfaceSecondary]}
          style={styles.searchGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Ionicons name="search" size={20} color={colors.textTertiary} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search vendors..."
            placeholderTextColor={colors.textTertiary}
            value={searchQuery}
            onChangeText={handleSearch}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity
              onPress={() => handleSearch('')}
              style={styles.clearButton}
            >
              <Ionicons name="close-circle" size={20} color={colors.textTertiary} />
            </TouchableOpacity>
          )}
        </LinearGradient>
      </View>

      {/* Vendor List */}
      <FlatList
        testID="vendor-list"
        data={filteredVendors}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderVendorItem}
        contentContainerStyle={styles.listContainer}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={colors.primary}
            colors={[colors.primary]}
          />
        }
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={{ height: spacing.xs }} />}
        ListEmptyComponent={() => (
          <View style={styles.emptyState}>
            <LinearGradient
              colors={[colors.surface, colors.surfaceSecondary]}
              style={styles.emptyGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Ionicons name="search" size={48} color={colors.textTertiary} />
              <Text style={styles.emptyTitle}>No vendors found</Text>
              <Text style={styles.emptySubtitle}>
                Try adjusting your search terms
              </Text>
            </LinearGradient>
          </View>
        )}
      />
      
      <RatingModal
        visible={ratingModalVisible}
        onClose={() => setRatingModalVisible(false)}
        vendor={selectedVendor}
        onSubmitRating={handleSubmitRating}
        existingRating={selectedVendor ? selectedVendor.userRating || 0 : 0}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: spacing.lg,
  },
  loadingContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing.xl,
  },
  loadingText: {
    ...typography.body,
    color: colors.textSecondary,
    marginTop: spacing.md,
    textAlign: 'center',
  },
  searchContainer: {
    marginBottom: spacing.md,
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
  searchGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
    gap: spacing.sm,
  },
  searchInput: {
    flex: 1,
    ...typography.body,
    color: colors.textPrimary,
    fontSize: 16,
  },
  clearButton: {
    padding: spacing.xs,
  },
  listContainer: {
    paddingBottom: spacing.xl,
  },
  vendorCard: {
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  vendorCardGradient: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  vendorHeader: {
    marginBottom: spacing.xs / 2,
  },
  vendorNameRow: {
    marginBottom: spacing.xs / 2,
  },
  nameWithLink: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  nameAccent: {
    width: 3,
    minHeight: 20,
    backgroundColor: colors.primary,
    borderRadius: 2,
    marginRight: spacing.sm,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 2,
    elevation: 2,
  },
  vendorName: {
    ...typography.h3,
    color: colors.textPrimary,
    fontWeight: '700',
    fontSize: 19,
  },
  linkIcon: {
    marginLeft: 2,
    padding: 2,
  },
  ratingLocationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  starsContainer: {
    flexDirection: 'row',
    gap: 2,
  },
  ratingText: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    fontWeight: '500',
    marginLeft: spacing.xs,
    fontSize: 13,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  locationText: {
    ...typography.caption,
    color: colors.textTertiary,
    fontSize: 13,
    fontWeight: '500',
  },
  vendorDetails: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    lineHeight: 19,
    marginBottom: spacing.sm,
    fontSize: 14,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.xs,
  },
  reviewButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md - 1,
    paddingVertical: spacing.sm - 1,
    borderRadius: borderRadius.md,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 4,
    minHeight: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  reviewButtonRated: {
    backgroundColor: colors.success,
    shadowColor: colors.success,
  },
  reviewButtonText: {
    ...typography.bodySmall,
    color: colors.textPrimary,
    fontWeight: '700',
    fontFamily: 'monospace',
    lineHeight: 16,
    textAlign: 'center',
  },
  reviewButtonTextRated: {
    color: colors.textPrimary,
  },
  userRatingBadge: {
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
  userRatingBadgeText: {
    ...typography.caption,
    color: colors.textSecondary,
    fontFamily: 'monospace',
    fontWeight: '600',
    textAlign: 'center',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing.xl * 2,
  },
  emptyGradient: {
    padding: spacing.xl,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    width: '100%',
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  emptyTitle: {
    ...typography.h3,
    color: colors.textPrimary,
    marginTop: spacing.md,
    marginBottom: spacing.xs,
    textAlign: 'center',
  },
  emptySubtitle: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});

export default VendorReviews;
import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet, Dimensions, ActivityIndicator, RefreshControl, TouchableWithoutFeedback, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, typography, spacing, borderRadius } from '../../constants/theme';
import { getUserBadges } from '../../utils/userBadges';
import { getUserBuilds } from '../../api/users';
import { useBuildLogs } from '../../context/BuildLogContext';
import CustomModal from '../../components/Shared/CustomModal';

const numColumns = 2;
const screenWidth = Dimensions.get('window').width;
const imageWidth = (screenWidth - (spacing.sm * 2) - (spacing.xs * 4)) / numColumns;
const imageHeight = (imageWidth * 3) / 4;

export default function UserProfileScreen({ route, navigation }) {
  const { userId } = route.params;
  const { reportUser, addUserBuild, removeUserBuilds, galleryBuilds } = useBuildLogs();
  
  const [userProfile, setUserProfile] = useState(null);
  const [builds, setBuilds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [showReportConfirm, setShowReportConfirm] = useState(false);
  const [reportingUser, setReportingUser] = useState(false);

  const formatComponentValue = (customValue, catalogItem, partOfKit) => {
    if (partOfKit) return 'Part of the kit';
    if (catalogItem?.name) return catalogItem.name;
    if (customValue && customValue.trim()) return customValue;
    return 'N/A';
  };

  const fetchUserProfile = async (isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    
    try {
      const response = await getUserBuilds(userId);
      const { user, builds } = response.data;
      
      setUserProfile(user);
      setBuilds(builds);
      setError(null);
    } catch (error) {
      if (error.response?.status === 404) {
        setError('User not found or is no longer available.');
      } else if (error.response?.status === 403) {
        setError('You cannot view this user\'s profile.');
      } else {
        setError('Failed to load user profile. Please try again.');
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchUserProfile();
    
    // Cleanup when component unmounts (memory management)
    return () => {
      setUserProfile(null);
      setBuilds([]);
      // Remove this user's builds from context to prevent memory leaks
      removeUserBuilds(userId);
    };
  }, [userId]);

  // Set header right button for report
  useEffect(() => {
    if (userProfile) {
      navigation.setOptions({
        headerRight: () => (
          <TouchableOpacity
            style={styles.headerButton}
            onPress={() => setShowReportConfirm(true)}
            activeOpacity={0.7}
            testID="report-user-button"
          >
            <Text style={styles.reportButtonText}>Report</Text>
          </TouchableOpacity>
        ),
      });
    } else {
      navigation.setOptions({
        headerRight: undefined,
      });
    }
  }, [navigation, userProfile]);

  const handleRefresh = () => {
    fetchUserProfile(true);
  };

  const handleBuildPress = (buildId) => {
    const { routes, index: currentIndex } = navigation.getState();
    
    // Check if we came from BuildLogListScreen (this is the user's own profile)
    const buildLogListRoute = routes.find(route => route.name === 'BuildLogList');
    const isOwnProfile = !!buildLogListRoute;
    
    // Check navigation stack for this specific build
    const buildLogRoutes = routes.filter(route => 
      route.name === 'BuildLogDetail' && 
      String(route.params?.buildId) === String(buildId)
    );
    
    // If this exact build already exists in the stack, navigate back to it instead of creating a new one
    if (buildLogRoutes.length > 0) {
      const existingRouteIndex = routes.findIndex(route => 
        route.name === 'BuildLogDetail' && 
        String(route.params?.buildId) === String(buildId)
      );
      
      // Pop back to the existing BuildLogDetail screen
      const popCount = currentIndex - existingRouteIndex;
      
      if (popCount > 0) {
        // Use a loop to pop multiple screens back to the existing build
        let remainingPops = popCount;
        const popNext = () => {
          if (remainingPops > 0 && navigation.canGoBack()) {
            remainingPops--;
            navigation.goBack();
            if (remainingPops > 0) {
              setTimeout(popNext, 10); // Small delay to ensure navigation completes
            }
          }
        };
        popNext();
      }
      return;
    }
    
    // Find the build data we already have
    const buildData = builds.find(b => b.id === buildId);
    
    // Check if build already exists in gallery with user info
    const existingGalleryBuild = galleryBuilds.find(b => b.id === buildId);
    let buildDataWithUser;
    
    if (existingGalleryBuild && existingGalleryBuild.user) {
      // Use gallery build with existing user info, but update with latest vote/comment data
      buildDataWithUser = {
        ...existingGalleryBuild,
        // Update with any newer vote/comment data from buildData
        voteCount: buildData.voteCount,
        isVotedByUser: buildData.isVotedByUser,
        commentCount: buildData.commentCount,
      };
    } else {
      // Manually inject user data from profile
      buildDataWithUser = {
        ...buildData,
        user: userProfile
      };
    }
    
    // Add to context for vote and comment updates with error recovery
    try {
      addUserBuild(buildDataWithUser);
    } catch (error) {
      console.warn('Failed to add user build to context:', error);
      // Continue with navigation even if context update fails
    }
    
    if (isOwnProfile) {
      navigation.replace('BuildLogDetail', { 
        buildId,
        fromUserProfile: true,
        sourceUserId: userId,
        buildData: buildDataWithUser
      });
    } else {
      navigation.push('BuildLogDetail', { 
        buildId,
        fromUserProfile: true,
        sourceUserId: userId,
        buildData: buildDataWithUser
      });
    }
  };

  const handleReportUser = async () => {
    setReportingUser(true);
    try {
      const success = await reportUser(userId);
      setShowReportConfirm(false);
      if (success) {
        // Navigate back since the user is now hidden
        if (navigation.canGoBack()) {
          navigation.goBack();
        }
      }
    } catch (error) {
      // Error handling is already done in the context
    } finally {
      setReportingUser(false);
    }
  };

  const renderUserSection = () => {
    if (!userProfile) {
      return <View testID="user-profile-loading" />;
    }

    const badges = getUserBadges(userProfile, userProfile.buildCount);

    return (
      <LinearGradient
        colors={[colors.surface, colors.surfaceSecondary]}
        style={styles.userSection}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.userHeader}>
          <View style={styles.usernameSection}>
            <Text style={styles.usernameText}>{userProfile.username}</Text>
          </View>
        </View>
        
        <View style={styles.usernameSeparator} />
        
        <View style={styles.badgeRow}>
          {badges.map((badge) => (
            <View key={badge.key} style={styles.badge}>
              <Text style={styles.badgeText}>{badge.text}</Text>
            </View>
          ))}
        </View>
        
        <View style={styles.buildsCountSection}>
          <Text style={styles.buildsCountText}>
            {userProfile.totalUpvotes || 0} total upvotes
          </Text>
        </View>
      </LinearGradient>
    );
  };

  const renderBuildItem = ({ item }) => (
    <TouchableOpacity
      style={[styles.item, { maxWidth: imageWidth }]}
      onPress={() => handleBuildPress(item.id)}
      activeOpacity={0.8}
      testID={`user-build-item-${item.id}`}
    >
      <LinearGradient
        colors={[colors.surface, colors.surfaceSecondary]}
        style={styles.itemGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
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
              <Text style={styles.noImageSubtext}>No photos</Text>
            </LinearGradient>
          )}
          
          <View style={styles.voteKeycap}>
            <Text style={styles.voteKeycapText}>
              ↑{item.voteCount || 0}
            </Text>
          </View>
        </View>
        
        <View style={styles.buildInfo}>
          <Text style={styles.buildTitle} numberOfLines={1}>
            {item.name}
          </Text>
          <Text style={styles.buildSubtitle} numberOfLines={1}>
            {formatComponentValue(item.customCase, item.case, item.partOfKit)}
          </Text>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );

  const EmptyState = () => (
    <View style={styles.emptyState}>
      <LinearGradient
        colors={[colors.surface, colors.surfaceSecondary]}
        style={styles.emptyGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Text style={styles.emptyTitle}>No builds to show</Text>
        <Text style={styles.emptySubtitle}>
          This user hasn't shared any builds yet.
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
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <ActivityIndicator size="large" />
            <Text style={styles.loadingText}>Loading profile...</Text>
          </View>
        </LinearGradient>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={['top']}>
        <StatusBar style="light" />
        <LinearGradient
          colors={colors.gradientBackground}
          style={styles.container}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
        >
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: spacing.lg }}>
            <Text style={styles.errorTitle}>Unable to load profile</Text>
            <Text style={styles.errorText}>{error}</Text>
            <TouchableOpacity
              style={styles.retryButton}
              onPress={() => fetchUserProfile()}
              activeOpacity={0.8}
            >
              <Text style={styles.retryButtonText}>Try Again</Text>
            </TouchableOpacity>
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
        {renderUserSection()}
        <FlatList
          data={builds}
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
          ListEmptyComponent={EmptyState}
          testID="user-profile-flatlist"
        />

        <CustomModal
          visible={showReportConfirm}
          title="Report User"
          message={`Are you sure you want to report ${userProfile?.username}? You will not see any builds from this user again.`}
          confirmText={reportingUser ? "Reporting..." : "Report"}
          cancelText="Cancel"
          destructive={true}
          loading={reportingUser}
          animationType="fade"
          onConfirm={handleReportUser}
          onCancel={() => setShowReportConfirm(false)}
        />
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContainer: {
    padding: spacing.sm,
  },
  userSection: {
    marginHorizontal: spacing.sm,
    marginBottom: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.sm,
    borderRadius: borderRadius.xl,
    borderWidth: 2,
    borderColor: colors.primaryLight,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.28,
    shadowRadius: 32,
    elevation: 18,
  },
  userHeader: {
    alignItems: 'center',
    marginBottom: spacing.xs,
    width: '100%',
  },
  usernameSection: {
    width: '100%',
    alignItems: 'center',
  },
  usernameSeparator: {
    height: 2,
    backgroundColor: colors.surfaceTertiary,
    marginBottom: spacing.md,
    opacity: 0.9,
  },
  usernameText: {
    ...typography.h2,
    color: colors.textPrimary,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  headerButton: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.sm,
    marginRight: spacing.xs,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.error + '20',
    borderRadius: borderRadius.sm,
  },
  reportButtonText: {
    ...typography.body,
    color: colors.error,
    fontWeight: '600',
    marginTop: 2,
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
    marginBottom: spacing.md,
    justifyContent: 'center',
  },
  badge: {
    backgroundColor: colors.surfaceTertiary,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  badgeText: {
    ...typography.caption,
    color: colors.textSecondary,
    fontFamily: 'monospace',
    fontWeight: '600',
  },
  buildsCountSection: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.xs,
  },
  buildsCountText: {
    ...typography.body,
    color: colors.textSecondary,
    fontWeight: '600',
    textAlign: 'center',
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
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
    marginTop: spacing.xl,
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
    ...typography.h3,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
    textAlign: 'center',
    fontWeight: '700',
  },
  emptySubtitle: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
  },
  loadingText: {
    ...typography.body,
    color: colors.textSecondary,
    marginTop: spacing.md,
  },
  errorTitle: {
    ...typography.h3,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
    textAlign: 'center',
    fontWeight: '700',
  },
  errorText: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.lg,
    lineHeight: 24,
  },
  retryButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
  },
  retryButtonText: {
    ...typography.body,
    color: colors.textPrimary,
    fontWeight: '600',
  },
});
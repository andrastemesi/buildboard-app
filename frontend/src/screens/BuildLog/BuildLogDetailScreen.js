import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity, ActivityIndicator, Modal, Dimensions, Animated, PanResponder, TouchableWithoutFeedback } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useBuildLogs } from '../../context/BuildLogContext';
import { useToast } from '../../context/ToastContext';
import { useAuth } from '../../context/AuthContext';
import { colors, typography, spacing, borderRadius, shadows } from '../../constants/theme';
import CustomModal from '../../components/Shared/CustomModal';
import VoteButton from '../../components/Shared/VoteButton';
import UserChip from '../../components/Shared/UserChip';
import FullScreenComments from '../../components/Comments/FullScreenComments';
import { getUserBadges } from '../../utils/userBadges';

export default function BuildLogDetailScreen({ route, navigation }) {
  const { 
    buildLogs, 
    galleryBuilds, 
    loading, 
    deleteBuildLog, 
    toggleVote, 
    reportBuild, 
    reportUser,
    comments,
    commentsLoading,
    fetchComments,
    addComment,
    deleteComment,
    reportComment,
    reportCommentUser,
    refreshComments,
  } = useBuildLogs();
  const { showToast } = useToast();
  const { user } = useAuth();
  const { buildId } = route.params;
  
  // First check user's own builds, then check gallery builds
  const build = buildLogs.find(b => b.id === buildId) || galleryBuilds.find(b => b.id === buildId);
  const isOwnBuild = build?.userId === user?.id;

  // Modal state
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showReportConfirm, setShowReportConfirm] = useState(false);
  const [showUserModal, setShowUserModal] = useState(false);
  const [showUserReportConfirm, setShowUserReportConfirm] = useState(false);
  const [showImageViewer, setShowImageViewer] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [showFullScreenComments, setShowFullScreenComments] = useState(false);
  
  // Loading states
  const [deletingBuild, setDeletingBuild] = useState(false);
  const [reportingBuild, setReportingBuild] = useState(false);
  const [reportingUser, setReportingUser] = useState(false);

  // Zoom state for image viewer
  const scale = useRef(new Animated.Value(1)).current;
  const baseScaleRef = useRef(1);
  const currentScaleRef = useRef(1);
  const pinchDistanceRef = useRef(null);
  const lastTapRef = useRef(0);
  const [imageViewerScrollEnabled, setImageViewerScrollEnabled] = useState(true);
  const imageScrollRef = useRef(null);
  const currentScrollXRef = useRef(0);
  const lockedScrollXRef = useRef(0);
  
  // Pan state for image viewer
  const translateX = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(0)).current;
  const currentTranslateXRef = useRef(0);
  const currentTranslateYRef = useRef(0);
  const isPanningRef = useRef(false);

  // Helper function to calculate pan boundaries
  const getPanBoundaries = (currentScale) => {
    const screenWidth = Dimensions.get('window').width;
    const screenHeight = Dimensions.get('window').height * 0.7; // Match image height from styles
    const imageWidth = 400; // maxWidth from styles
    const imageHeight = 400; // maxHeight from styles
    
    // Calculate the actual displayed image dimensions when scaled
    const scaledWidth = imageWidth * currentScale;
    const scaledHeight = imageHeight * currentScale;
    
    // Calculate how much extra space the scaled image takes up
    const overflowX = Math.max(0, scaledWidth - imageWidth);
    const overflowY = Math.max(0, scaledHeight - imageHeight);
    
    // Allow panning up to half the overflow, keeping the image centered-ish
    // This ensures we can see edges/corners but can't pan completely off-screen
    const maxPanX = overflowX * 0.4; // Allow panning 40% of overflow
    const maxPanY = overflowY * 0.4;
    
    return { maxPanX, maxPanY };
  };

  // Helper function to constrain translation within boundaries
  const constrainTranslation = (translateX, translateY, currentScale) => {
    const { maxPanX, maxPanY } = getPanBoundaries(currentScale);
    return {
      x: Math.max(-maxPanX, Math.min(maxPanX, translateX)),
      y: Math.max(-maxPanY, Math.min(maxPanY, translateY))
    };
  };

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponderCapture: (evt) => {
        const touches = evt?.nativeEvent?.touches?.length || 0;
        // Only capture immediately for multi-touch
        return touches >= 2;
      },
      onMoveShouldSetPanResponderCapture: (evt, gestureState) => {
        const touches = evt?.nativeEvent?.touches?.length || 0;
        // Capture multi-touch immediately, or single-touch with significant movement when zoomed
        if (touches >= 2) return true;
        if (touches === 1 && currentScaleRef.current > 1) {
          const moveDistance = Math.sqrt(gestureState.dx * gestureState.dx + gestureState.dy * gestureState.dy);
          return moveDistance > 15; // Higher threshold for capture to allow taps through
        }
        return false;
      },
      onStartShouldSetPanResponder: (evt) => {
        const touches = evt?.nativeEvent?.touches?.length || 0;
        // Never immediately capture single touches, let them go to TouchableWithoutFeedback first
        return touches >= 2;
      },
      onMoveShouldSetPanResponder: (evt, gestureState) => {
        const touches = evt?.nativeEvent?.touches?.length || 0;
        // Allow panning when zoomed and we've moved enough (to distinguish from tap)
        if (touches === 1 && currentScaleRef.current > 1) {
          const moveDistance = Math.sqrt(gestureState.dx * gestureState.dx + gestureState.dy * gestureState.dy);
          return moveDistance > 10; // Only start panning after 10px movement
        }
        return touches >= 2;
      },
      onPanResponderGrant: (evt) => {
        if (evt.nativeEvent.touches.length === 2) {
          // Pinch zoom setup
          isPanningRef.current = false;
          const [t1, t2] = evt.nativeEvent.touches;
          pinchDistanceRef.current = Math.hypot(
            t1.pageX - t2.pageX,
            t1.pageY - t2.pageY
          );
          baseScaleRef.current = currentScaleRef.current;
          const width = Dimensions.get('window').width;
          const nearestPageX = Math.round(currentScrollXRef.current / width) * width;
          const expectedX = nearestPageX || (selectedImageIndex * width);
          lockedScrollXRef.current = expectedX;
          currentScrollXRef.current = expectedX;
          imageScrollRef.current?.scrollTo({ x: expectedX, y: 0, animated: false });
        } else if (evt.nativeEvent.touches.length === 1 && currentScaleRef.current > 1) {
          // Single finger pan setup when zoomed
          isPanningRef.current = true;
          currentTranslateXRef.current = translateX._value;
          currentTranslateYRef.current = translateY._value;
        }
      },
      onPanResponderMove: (evt, gestureState) => {
        if (evt.nativeEvent.touches.length === 2) {
          // Switch to pinch mode if we were panning
          if (isPanningRef.current) {
            isPanningRef.current = false;
            currentTranslateXRef.current = translateX._value;
            currentTranslateYRef.current = translateY._value;
          }
          
          // Pinch zoom handling
          if (!pinchDistanceRef.current) {
            const [p1, p2] = evt.nativeEvent.touches;
            pinchDistanceRef.current = Math.hypot(p1.pageX - p2.pageX, p1.pageY - p2.pageY);
            baseScaleRef.current = currentScaleRef.current;
            lockedScrollXRef.current = currentScrollXRef.current;
            imageScrollRef.current?.scrollTo({ x: lockedScrollXRef.current, y: 0, animated: false });
          }
          const [t1, t2] = evt.nativeEvent.touches;
          const newDist = Math.hypot(
            t1.pageX - t2.pageX,
            t1.pageY - t2.pageY
          );
          let nextScale = (newDist / pinchDistanceRef.current) * baseScaleRef.current;
          if (nextScale < 1) nextScale = 1;
          if (nextScale > 2.3) nextScale = 2.3;

          // Disable scrolling only when actually zooming in.
          if (nextScale > 1 && imageViewerScrollEnabled) {
            setImageViewerScrollEnabled(false);
          }
          
          currentScaleRef.current = nextScale;
          scale.setValue(nextScale);
          imageScrollRef.current?.scrollTo({ x: lockedScrollXRef.current, y: 0, animated: false });
        } else if (evt.nativeEvent.touches.length === 1 && isPanningRef.current && currentScaleRef.current > 1) {
          // Single finger pan handling when zoomed
          const newTranslateX = currentTranslateXRef.current + gestureState.dx;
          const newTranslateY = currentTranslateYRef.current + gestureState.dy;
          
          const constrained = constrainTranslation(newTranslateX, newTranslateY, currentScaleRef.current);
          
          translateX.setValue(constrained.x);
          translateY.setValue(constrained.y);
        }
      },
      onPanResponderRelease: () => {
        if (isPanningRef.current) {
          // End pan gesture
          currentTranslateXRef.current = translateX._value;
          currentTranslateYRef.current = translateY._value;
          isPanningRef.current = false;
        } else if (pinchDistanceRef.current !== null) {
          // End pinch gesture
          let finalScale = Math.max(1, Math.min(2.3, currentScaleRef.current || 1));

          if (finalScale <= 1.2) {
            finalScale = 1;
          }
          
          baseScaleRef.current = finalScale;
          currentScaleRef.current = finalScale;

          // Set state immediately, don't wait for animation.
          setImageViewerScrollEnabled(finalScale === 1);

          // Reset translation when zooming out
          if (finalScale === 1) {
            currentTranslateXRef.current = 0;
            currentTranslateYRef.current = 0;
            Animated.timing(translateX, { toValue: 0, duration: 100, useNativeDriver: true }).start();
            Animated.timing(translateY, { toValue: 0, duration: 100, useNativeDriver: true }).start();
          }

          Animated.timing(scale, { toValue: finalScale, duration: 100, useNativeDriver: true }).start();
          
          pinchDistanceRef.current = null;
        }
        
        // Always reset these on release
        isPanningRef.current = false;
        pinchDistanceRef.current = null;
      },
      onPanResponderTerminationRequest: () => true,
      onPanResponderTerminate: () => {
        if (isPanningRef.current) {
          // End pan gesture
          currentTranslateXRef.current = translateX._value;
          currentTranslateYRef.current = translateY._value;
          isPanningRef.current = false;
        } else if (pinchDistanceRef.current !== null) {
          // End pinch gesture
          let finalScale = Math.max(1, Math.min(2.3, currentScaleRef.current || 1));

          if (finalScale <= 1.2) {
            finalScale = 1;
          }
          
          baseScaleRef.current = finalScale;
          currentScaleRef.current = finalScale;
          
          // Set state immediately, don't wait for animation.
          setImageViewerScrollEnabled(finalScale === 1);

          // Reset translation when zooming out
          if (finalScale === 1) {
            currentTranslateXRef.current = 0;
            currentTranslateYRef.current = 0;
            Animated.timing(translateX, { toValue: 0, duration: 100, useNativeDriver: true }).start();
            Animated.timing(translateY, { toValue: 0, duration: 100, useNativeDriver: true }).start();
          }

          Animated.timing(scale, { toValue: finalScale, duration: 100, useNativeDriver: true }).start();

          pinchDistanceRef.current = null;
        }
        
        // Always reset these on terminate
        isPanningRef.current = false;
        pinchDistanceRef.current = null;
      },
    })
  ).current;

  // (Removed onTouch-based pinch handlers; using PanResponder attached to container)

  // Reset zoom and translation whenever the image changes or viewer visibility toggles
  useEffect(() => {
    if (showImageViewer) {
      baseScaleRef.current = 1;
      currentScaleRef.current = 1;
      scale.setValue(1);
      currentTranslateXRef.current = 0;
      currentTranslateYRef.current = 0;
      translateX.setValue(0);
      translateY.setValue(0);
      isPanningRef.current = false;
      setImageViewerScrollEnabled(true);
    }
  }, [selectedImageIndex, showImageViewer]);

  // Ensure the scroll view is positioned exactly on the selected image when opening the viewer
  useEffect(() => {
    if (showImageViewer && imageScrollRef.current) {
      const width = Dimensions.get('window').width;
      setTimeout(() => {
        imageScrollRef.current?.scrollTo({ x: selectedImageIndex * width, y: 0, animated: false });
        currentScrollXRef.current = selectedImageIndex * width;
      }, 50);
    }
  }, [showImageViewer]);

  // Use actual build photos or empty array
  const buildImages = build?.photos ? build.photos.map(url => ({ uri: url })) : [];

  useEffect(() => {
    if (route?.params?.success) {
      showToast(
        route.params.success === 'added'
          ? 'Build added successfully!'
          : 'Build updated successfully!',
        'success'
      );
      navigation.setParams({ ...route.params, success: undefined });
    }
    
    // If coming from edit, clean up the editing steps from navigation stack
    if (route?.params?.fromEdit) {
      navigation.setParams({ ...route.params, fromEdit: undefined });
      // Use a timeout to ensure the navigation completes first
      setTimeout(() => {
        const state = navigation.getState();
        const routes = state.routes;
        const currentIndex = state.index;
        
        // Find the detail screen and editing steps
        const detailIndex = routes.findIndex(route => route.name === 'BuildLogDetail');
        if (detailIndex !== -1 && detailIndex < currentIndex) {
          // Remove the editing steps (Step1, Step2, Step3) from the stack
          const cleanRoutes = routes.filter((route, index) => {
            return index <= detailIndex || index === currentIndex;
          });
          
          navigation.reset({
            index: cleanRoutes.length - 1,
            routes: cleanRoutes
          });
        }
      }, 100);
    }
  }, [route?.params?.success, route?.params?.fromEdit]);

  // Set header right button for non-owner builds
  useEffect(() => {
    if (build && !isOwnBuild) {
      navigation.setOptions({
        headerRight: () => (
          <TouchableOpacity
            style={styles.headerButton}
            onPress={() => setShowReportConfirm(true)}
            activeOpacity={0.7}
            testID="report-build-button"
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
  }, [navigation, build, isOwnBuild]);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background }}>
        <ActivityIndicator size="large" testID="activity-indicator" />
      </View>
    );
  }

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

  const formatDate = (dateString) => {
    if (!dateString) return 'Recently added';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const formatComponentValue = (customValue, catalogItem, partOfKit) => {
    // Scenario A: Part of kit
    if (partOfKit) {
      return 'Part of the kit';
    }
    
    // Scenario B: Catalog item (show as "[brand] name")
    if (catalogItem?.brand && catalogItem?.name) {
      return `[${catalogItem.brand}] ${catalogItem.name}`;
    }
    
    // Scenario C: Custom string or N/A
    if (customValue && customValue.trim()) {
      return customValue;
    }
    
    return 'N/A';
  };

  const handleDelete = () => {
    setShowDeleteConfirm(true);
  };

  const confirmDelete = async () => {
    setDeletingBuild(true);
    try {
      await deleteBuildLog(buildId);
      setShowDeleteConfirm(false);
      if (navigation.canGoBack()) {
        navigation.popToTop();
      }
    } finally {
      setDeletingBuild(false);
    }
  };

  const confirmReport = async () => {
    setReportingBuild(true);
    try {
      const success = await reportBuild(buildId);
      setShowReportConfirm(false);
      if (success) {
        // Navigate back since the build is now hidden from the user
        if (navigation.canGoBack()) {
          navigation.goBack();
        }
      }
    } finally {
      setReportingBuild(false);
    }
  };

  const confirmUserReport = async () => {
    setReportingUser(true);
    try {
      const success = await reportUser(build.userId);
      setShowUserModal(false);
      setShowUserReportConfirm(false);
      if (success) {
        // Navigate back since all builds from this user are now hidden
        if (navigation.canGoBack()) {
          navigation.goBack();
        }
      }
    } finally {
      setReportingUser(false);
    }
  };

  const openImageViewer = (index) => {
    setSelectedImageIndex(index);
    setShowImageViewer(true);
  };

  const renderImageGallery = () => {
    if (!buildImages || buildImages.length === 0) {
      return (
        <View style={styles.noImagesContainer}>
          <Text style={styles.noImagesText}>No photos available</Text>
        </View>
      );
    }

    return (
      <>
        <View style={styles.galleryHeader}>
          <Text style={styles.sectionTitle}>Photos</Text>
          <View style={styles.imageCounter}>
            <Text style={styles.imageCounterText}>{buildImages.length}/5</Text>
          </View>
        </View>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          style={styles.photoScroll}
          contentContainerStyle={styles.photoScrollContent}
        >
          {buildImages.map((image, index) => (
            <TouchableOpacity
              key={index}
              style={styles.photoContainer}
              onPress={() => openImageViewer(index)}
              activeOpacity={0.8}
              testID="photo-container"
            >
              <Image source={image} style={styles.photo} />
              <View style={styles.photoOverlay}>
                <View style={styles.photoIndexBadge}>
                  <Text style={styles.photoIndexText}>{index + 1}</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </>
    );
  };

  return (
    <LinearGradient
      colors={colors.gradientBackground}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
    >
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header Section */}
        <LinearGradient
          colors={[colors.surface, colors.surfaceSecondary]}
          style={styles.header}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.titleContainer}>
            <View style={styles.titleAccent} />
            <Text style={styles.title}>{build.name}</Text>
          </View>
          
          {/* Date and Vote Count Row */}
          <View style={styles.dateVoteRow}>
            <Text style={styles.date}>{formatDate(build.createdAt)}</Text>
            {!isOwnBuild ? (
              <VoteButton
                voteCount={build.voteCount || 0}
                isVoted={build.isVotedByUser || false}
                onVote={() => toggleVote(buildId)}
                size="medium"
                testID="build-vote-button"
              />
            ) : (
              <Text style={styles.voteCountText}>
                {build.voteCount || 0} upvotes
              </Text>
            )}
          </View>
          
          {/* Owner Info Row */}
          {build.user && !isOwnBuild && (
            <View style={styles.ownerRow}>
              <TouchableOpacity 
                style={styles.ownerInfo}
                onPress={() => setShowUserModal(true)}
                activeOpacity={0.7}
              >
                <Text style={styles.ownerText}>
                  Built by <Text style={styles.ownerName}>{build.user.username}</Text>
                </Text>
                <View style={styles.moreIndicator}>
                  <Text style={styles.moreText}>⋯</Text>
                </View>
              </TouchableOpacity>
            </View>
          )}
        </LinearGradient>

        {/* Photo Gallery */}
        <LinearGradient
          colors={[colors.surface, colors.surfaceSecondary]}
          style={styles.photoSection}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          {renderImageGallery()}
        </LinearGradient>

        {/* Build Specifications */}
        <LinearGradient
          colors={[colors.surface, colors.surfaceSecondary]}
          style={styles.specsSection}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Text style={styles.sectionTitle}>Build Specifications</Text>
          
          <View style={styles.specItem}>
            <Text style={styles.specLabel}>Case</Text>
            <Text style={styles.specValue}>
              {formatComponentValue(build.customCase, build.case, false)}
            </Text>
          </View>
          
          <View style={styles.specItem}>
            <Text style={styles.specLabel}>PCB</Text>
            <Text style={styles.specValue}>
              {formatComponentValue(build.customPcb, build.pcb, build.pcbPartOfKit)}
            </Text>
          </View>
          
          <View style={styles.specItem}>
            <Text style={styles.specLabel}>Plate</Text>
            <Text style={styles.specValue}>
              {formatComponentValue(build.customPlate, build.plate, build.platePartOfKit)}
            </Text>
          </View>
          
          <View style={styles.specItem}>
            <Text style={styles.specLabel}>Switches</Text>
            <Text style={styles.specValue}>
              {formatComponentValue(build.customSwitches, build.switches, build.switchesPartOfKit)}
            </Text>
          </View>
          
          <View style={styles.specItem}>
            <Text style={styles.specLabel}>Keycaps</Text>
            <Text style={styles.specValue}>
              {formatComponentValue(build.customKeycaps, build.keycaps, build.keycapsPartOfKit)}
            </Text>
          </View>

          <View style={styles.specItem}>
            <Text style={styles.specLabel}>Stabilizers</Text>
            <Text style={styles.specValue}>
              {formatComponentValue(build.customStabilizers, build.stabilizers, build.stabilizersPartOfKit)}
            </Text>
          </View>

          {/* Price Section */}
          {build.totalPrice && (
            <View style={styles.specItem}>
              <Text style={styles.specLabel}>Total Price</Text>
              <Text style={styles.specValue}>${build.totalPrice}</Text>
            </View>
          )}
        </LinearGradient>

        {/* Notes Section */}
        {build.description && (
          <LinearGradient
            colors={[colors.surface, colors.surfaceSecondary]}
            style={styles.notesSection}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Text style={styles.sectionTitle}>Notes & Modifications</Text>
            <View style={styles.notesContainer}>
              <Text style={styles.notesText}>{build.description}</Text>
            </View>
          </LinearGradient>
        )}

        {/* Tags Section */}
        {build.tags && build.tags.length > 0 && (
          <LinearGradient
            colors={[colors.surface, colors.surfaceSecondary]}
            style={styles.tagsSection}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Text style={styles.sectionTitle}>Tags</Text>
            <View style={styles.tagsContainer}>
              {build.tags.map((tag, index) => (
                <View key={index} style={styles.tag}>
                  <Text style={styles.tagText}>{tag}</Text>
                </View>
              ))}
            </View>
          </LinearGradient>
        )}

        {/* Comments Section */}
        <LinearGradient
          colors={[colors.surface, colors.surfaceSecondary]}
          style={styles.commentsSection}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.commentsHeader}>
            <Text style={styles.sectionTitle}>Comments</Text>
            <View style={styles.commentCount}>
              <Text style={styles.commentCountText}>
                {build?.commentCount || 0}
              </Text>
            </View>
          </View>
          
          <TouchableOpacity
            style={styles.openCommentsButton}
            onPress={() => setShowFullScreenComments(true)}
            activeOpacity={0.8}
            testID="open-comments-button"
          >
            <Ionicons name="chatbubble-outline" size={18} color={colors.primary} />
            <Text style={styles.openCommentsText}>Join the discussion</Text>
            <Ionicons name="chevron-forward" size={16} color={colors.textSecondary} />
          </TouchableOpacity>
        </LinearGradient>

        {/* Action Buttons - Only show for user's own builds */}
        {isOwnBuild && (
          <View style={styles.actionSection}>
            <View style={styles.buttonRow}>
              <TouchableOpacity 
                style={styles.editButton}
                onPress={() => navigation.navigate('BuildLogStep1', { buildData: build, editMode: true })}
                activeOpacity={0.8}
                testID="edit-build-button"
              >
                <LinearGradient
                  colors={[colors.surfaceTertiary, colors.surfaceSecondary]}
                  style={styles.editButtonGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <Text style={styles.editButtonText}>Edit</Text>
                </LinearGradient>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.shareButton}
                onPress={() => navigation.navigate('ShareToReddit', { buildId })}
                activeOpacity={0.8}
                testID="share-to-reddit-button"
              >
                <LinearGradient
                  colors={colors.gradientPrimary}
                  style={styles.shareButtonGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <Text style={styles.shareButtonText}>Share</Text>
                </LinearGradient>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.deleteButton}
                onPress={handleDelete}
                activeOpacity={0.8}
                testID="delete-build-button"
              >
                <LinearGradient
                  colors={[colors.error, colors.error + '80']}
                  style={styles.deleteButtonGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <Text style={styles.deleteButtonText}>Delete</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </ScrollView>
      {/* Custom Modals */}
      <CustomModal
        visible={showDeleteConfirm}
        title="Delete Build"
        message={`Are you sure you want to delete "${build?.name}"? This action cannot be undone.`}
        confirmText={deletingBuild ? "Deleting..." : "Delete"}
        cancelText="Cancel"
        destructive
        loading={deletingBuild}
        onConfirm={confirmDelete}
        onCancel={() => setShowDeleteConfirm(false)}
      />

      <CustomModal
        visible={showReportConfirm}
        title="Report Build"
        message={`Are you sure you want to report "${build?.name}" as inappropriate? You will not see this build again.`}
        confirmText={reportingBuild ? "Reporting..." : "Report"}
        cancelText="Cancel"
        destructive={true}
        loading={reportingBuild}
        onConfirm={confirmReport}
        onCancel={() => setShowReportConfirm(false)}
      />

      <CustomModal
        visible={showUserReportConfirm}
        title="Report User"
        message={`Are you sure you want to report ${build?.user?.username}? You will not see any builds from this user again.`}
        confirmText={reportingUser ? "Reporting..." : "Report"}
        cancelText="Cancel"
        destructive={true}
        loading={reportingUser}
        animationType="fade"
        onConfirm={confirmUserReport}
        onCancel={() => {
          setShowUserModal(false);
          setShowUserReportConfirm(false);
        }}
      />
      
      {/* User Profile Modal */}
      {showUserModal && build?.user && (
        <Modal
          visible={showUserModal}
          transparent
          animationType="none"
          onRequestClose={() => setShowUserModal(false)}
        >
          <View style={styles.userModalOverlay}>
            <LinearGradient
              colors={[colors.surface, colors.surfaceSecondary]}
              style={styles.userModalContainer}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              {/* Report Button - Top Right - Only show if not own build */}
              {!isOwnBuild && (
                <TouchableOpacity 
                  style={styles.userModalReportButton}
                  onPress={() => {
                    setShowUserReportConfirm(true);
                  }}
                  activeOpacity={0.8}
                >
                  <Text style={styles.userModalReportText}>Report</Text>
                </TouchableOpacity>
              )}

              <View style={styles.userModalContent}>
                {/* 1. Username Section */}
                <View style={styles.userModalUsernameSection}>
                  <Text style={styles.userModalUsernameText}>{build.user.username}</Text>
                </View>
                
                {/* 2. Badges Section */}
                <View style={styles.userModalBadgeRow}>
                  {getUserBadges(build.user, build.user.buildCount).map((badge) => (
                    <View 
                      key={badge.key} 
                      style={styles.userModalBadge}
                    >
                      <Text style={styles.userModalBadgeText}>
                        {badge.text}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>
              
              {/* ESC Button - styled to match SettingsScreen Username button */}
              <TouchableOpacity 
                style={styles.userModalEscButton}
                onPress={() => setShowUserModal(false)}
                activeOpacity={0.8}
              >
                <Text style={styles.userModalEscText}>ESC</Text>
              </TouchableOpacity>
            </LinearGradient>
          </View>
        </Modal>
      )}

      {/* Full-Screen Image Viewer Modal */}
      <Modal
        visible={showImageViewer}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowImageViewer(false)}
      >
        <View style={styles.imageViewerOverlay}>
          <TouchableOpacity
            style={styles.imageViewerClose}
            onPress={() => setShowImageViewer(false)}
            activeOpacity={0.8}
            testID="image-viewer-close"
          >
            <Text style={styles.imageViewerCloseText}>×</Text>
          </TouchableOpacity>
          
          <View style={styles.imageViewerContainer}>
            <ScrollView
              ref={imageScrollRef}
              horizontal
              pagingEnabled
              scrollEnabled={imageViewerScrollEnabled}
              bounces={false}
              overScrollMode="never"
              onScroll={(event) => {
                currentScrollXRef.current = event.nativeEvent.contentOffset.x;
              }}
              scrollEventThrottle={16}
              showsHorizontalScrollIndicator={false}
              onMomentumScrollEnd={(event) => {
                const x = event.nativeEvent.contentOffset.x;
                currentScrollXRef.current = x;
                const index = Math.round(x / Dimensions.get('window').width);
                setSelectedImageIndex(index);
              }}
              testID="image-viewer-scroll"
            >
              {buildImages.map((image, index) => (
                <View key={index} style={styles.fullScreenImageContainer} {...panResponder.panHandlers}>
                  <TouchableWithoutFeedback
                    onPress={() => {
                      const now = Date.now();
                      if (now - lastTapRef.current < 300) {
                        const target = baseScaleRef.current > 1 ? 1 : 2;
                        setImageViewerScrollEnabled(target === 1);
                        
                        // Reset translation when zooming out
                        if (target === 1) {
                          currentTranslateXRef.current = 0;
                          currentTranslateYRef.current = 0;
                          Animated.timing(translateX, { toValue: 0, duration: 180, useNativeDriver: true }).start();
                          Animated.timing(translateY, { toValue: 0, duration: 180, useNativeDriver: true }).start();
                        }
                        
                        Animated.timing(scale, {
                          toValue: target,
                          duration: 180,
                          useNativeDriver: true,
                        }).start(() => {
                          baseScaleRef.current = target;
                          currentScaleRef.current = target;
                        });
                      }
                      lastTapRef.current = now;
                    }}
                  >
                    <Animated.Image source={image} style={[styles.fullScreenImage, { transform: [{ scale: scale }, { translateX: translateX }, { translateY: translateY }] }]} resizeMode="contain" testID="animated-image" />
                  </TouchableWithoutFeedback>
                </View>
              ))}
            </ScrollView>
            
            <View style={styles.imageIndicatorContainer}>
              {buildImages.map((_, index) => (
                <View
                  key={index}
                  style={[
                    styles.imageIndicator,
                    selectedImageIndex === index && styles.activeImageIndicator
                  ]}
                />
              ))}
            </View>
            
            <View style={styles.imageViewerFooter}>
              <Text style={styles.imageViewerCounter}>
                {selectedImageIndex + 1} of {buildImages.length}
              </Text>
            </View>
          </View>
        </View>
      </Modal>

      {/* Full Screen Comments Modal */}
      <FullScreenComments
        visible={showFullScreenComments}
        onClose={() => setShowFullScreenComments(false)}
        buildName={build?.name}
        buildId={buildId}
        comments={comments[buildId] || []}
        commentCount={build?.commentCount || 0}
        loading={commentsLoading}
        onLoadComments={fetchComments}
        onCreateComment={addComment}
        onDeleteComment={(commentId) => deleteComment(buildId, commentId)}
        onReportComment={(commentId) => reportComment(buildId, commentId)}
        onReportUser={reportCommentUser}
        onRefresh={refreshComments}
      />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
  scrollView: {
    flex: 1,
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
  header: {
    margin: spacing.md,
    padding: spacing.lg,
    paddingBottom: spacing.sm,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  title: {
    ...typography.h1,
    color: colors.textPrimary,
    marginBottom: 0,
    flex: 1,
    // Remove the lineHeight override to use the one from typography.h1
    // This ensures proper scaling with accessibility settings
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  titleAccent: {
    width: 4,
    minHeight: 32,
    backgroundColor: colors.primary,
    borderRadius: 2,
    marginRight: spacing.md,
    marginTop: 2,
    flex: 0,
    alignSelf: 'stretch',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  date: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  voteCountText: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  dateVoteRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ownerRow: {
    marginTop: spacing.xs,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.xs,
  },
  voteSection: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
    marginHorizontal: spacing.md,
  },
  photoSection: {
    margin: spacing.md,
    marginTop: 0,
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.textPrimary,
    marginBottom: spacing.md,
    borderBottomWidth: 2,
    borderBottomColor: colors.primary,
    paddingBottom: spacing.xs,
  },
  galleryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: spacing.sm,
  },
  imageCounter: {
    backgroundColor: colors.surfaceTertiary,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  imageCounterText: {
    ...typography.caption,
    color: colors.textSecondary,
    fontFamily: 'monospace',
    fontWeight: '600',
  },
  photoScroll: {
    marginHorizontal: -spacing.lg,
  },
  photoScrollContent: {
    paddingHorizontal: spacing.lg,
  },
  photoContainer: {
    position: 'relative',
    marginRight: spacing.md,
    borderRadius: borderRadius.md,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
    borderWidth: 2,
    borderColor: colors.primary,
  },
  photo: {
    width: 200,
    height: 150,
    borderRadius: borderRadius.md,
  },
  photoOverlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    padding: spacing.xs,
  },
  photoIndexBadge: {
    backgroundColor: colors.primary,
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  photoIndexText: {
    ...typography.caption,
    color: colors.textPrimary,
    fontWeight: '700',
    fontSize: 10,
  },
  noImagesContainer: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
  },
  noImagesText: {
    ...typography.body,
    color: colors.textSecondary,
    fontStyle: 'italic',
  },
  specsSection: {
    margin: spacing.md,
    marginTop: 0,
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  specItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: colors.surfaceTertiary,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  specLabel: {
    ...typography.body,
    fontWeight: '600',
    color: colors.textSecondary,
    flex: 1,
  },
  specValue: {
    ...typography.body,
    color: colors.textPrimary,
    flex: 2,
    textAlign: 'right',
    fontFamily: 'monospace',
    fontWeight: '600',
  },
  notesSection: {
    margin: spacing.md,
    marginTop: 0,
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  notesContainer: {
    backgroundColor: colors.surfaceTertiary,
    padding: spacing.lg,
    borderRadius: borderRadius.md,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
    borderWidth: 1,
    borderColor: colors.border,
  },
  notesText: {
    ...typography.body,
    lineHeight: 24,
    color: colors.textPrimary,
  },
  tagsSection: {
    margin: spacing.md,
    marginTop: 0,
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  tag: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  tagText: {
    ...typography.bodySmall,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  actionSection: {
    margin: spacing.md,
    marginTop: 0,
    marginBottom: spacing.xl,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  editButton: {
    flex: 1,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  editButtonGradient: {
    paddingVertical: spacing.lg,
    alignItems: 'center',
  },
  shareButton: {
    flex: 1,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  shareButtonGradient: {
    paddingVertical: spacing.lg,
    alignItems: 'center',
  },
  deleteButton: {
    flex: 1,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  deleteButtonGradient: {
    paddingVertical: spacing.lg,
    alignItems: 'center',
  },
  editButtonText: {
    ...typography.body,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  shareButtonText: {
    ...typography.body,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  deleteButtonText: {
    ...typography.body,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  toastContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 32,
    alignItems: 'center',
    zIndex: 100,
  },
  toast: {
    width: '90%',
    maxWidth: 400,
    borderRadius: borderRadius.xl,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: colors.success,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.18,
    shadowRadius: 16,
    elevation: 10,
    backgroundColor: 'transparent',
  },
  toastIcon: {
    marginRight: spacing.md,
  },
  toastText: {
    ...typography.body,
    color: colors.textPrimary,
    fontWeight: '600',
    textAlign: 'center',
    flex: 1,
  },
  ownerSection: {
    marginTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.md,
  },
  ownerLabel: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
    fontWeight: '600',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.md,
  },
  ownerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ownerText: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  ownerName: {
    color: colors.textPrimary,
    fontWeight: '700',
  },
  moreIndicator: {
    marginLeft: spacing.xs,
    paddingHorizontal: spacing.xs,
    paddingVertical: 2,
    backgroundColor: colors.surfaceTertiary,
    borderRadius: borderRadius.sm,
  },
  moreText: {
    ...typography.caption,
    color: colors.textSecondary,
    fontSize: 12,
    fontWeight: '700',
  },
  userModalContent: {
    width: '100%',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  userModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 15, 35, 0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.lg,
  },
  userModalContainer: {
    width: '90%',
    maxWidth: 320,
    borderRadius: borderRadius.xl,
    paddingTop: spacing.md,
    paddingBottom: 0,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.primaryLight,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.28,
    shadowRadius: 32,
    elevation: 18,
    overflow: 'hidden',
  },
  userModalUsernameSection: {
    marginBottom: spacing.md,
    width: '100%',
    alignItems: 'center',
    paddingBottom: spacing.sm,
    borderBottomWidth: 2,
    borderBottomColor: colors.surfaceTertiary,
  },
  userModalUsernameText: {
    ...typography.h3,
    color: colors.textPrimary,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  userModalBadgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
    marginBottom: spacing.md,
    justifyContent: 'center',
  },
  userModalBadge: {
    backgroundColor: colors.surfaceTertiary,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 1,
    elevation: 1,
  },
  userModalBadgeText: {
    ...typography.caption,
    color: colors.textSecondary,
    fontFamily: 'monospace',
    fontWeight: '600',
    textAlign: 'center',
  },
  userModalEscButton: {
    width: '100%',
    backgroundColor: colors.surfaceTertiary,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1,
    elevation: 2,
  },
  userModalEscText: {
    ...typography.bodySmall,
    color: colors.textPrimary,
    fontWeight: '600',
    fontFamily: 'monospace',
  },
  userModalReportButton: {
    position: 'absolute',
    top: spacing.xs,
    right: spacing.xs,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.error + '20',
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  userModalReportText: {
    ...typography.bodySmall,
    color: colors.error,
    fontWeight: '600',
    marginLeft: spacing.xs,
  },
  userModalSeparator: {
    height: 1,
    backgroundColor: colors.border,
    marginBottom: 0,
    opacity: 0.9,
  },
  userModalStatsRow: {
    flexDirection: 'row',
  },
  userModalActionKeycap: {
    flex: 1,
    backgroundColor: colors.surfaceTertiary,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1,
    elevation: 2,
  },
  userModalActionKeycapLeft: {
    borderRightWidth: 0.5,
    borderRightColor: colors.border,
  },
  userModalActionKeycapRight: {
    borderLeftWidth: 0.5,
    borderLeftColor: colors.border,
  },
  userModalActionLabel: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    fontWeight: '600',
    fontFamily: 'monospace',
    fontSize: 11,
  },
  userModalActionValue: {
    ...typography.body,
    color: colors.textPrimary,
    fontWeight: '700',
    fontFamily: 'monospace',
    fontSize: 16,
  },
  // Full-screen image viewer styles
  imageViewerOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.95)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageViewerClose: {
    position: 'absolute',
    top: 50,
    right: 20,
    zIndex: 100,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surfaceTertiary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  imageViewerCloseText: {
    fontSize: 24,
    color: colors.textPrimary,
    fontWeight: '300',
    lineHeight: 24,
  },
  imageViewerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  fullScreenImageContainer: {
    width: Dimensions.get('window').width,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  fullScreenImage: {
    width: '100%',
    height: '70%',
    maxWidth: 400,
    maxHeight: 400,
  },
  imageIndicatorContainer: {
    position: 'absolute',
    bottom: 100,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.xs,
  },
  imageIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.surfaceTertiary,
    opacity: 0.5,
  },
  activeImageIndicator: {
    backgroundColor: colors.primary,
    opacity: 1,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 4,
    elevation: 4,
  },
  imageViewerFooter: {
    position: 'absolute',
    bottom: 50,
    backgroundColor: colors.surfaceTertiary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  imageViewerCounter: {
    ...typography.body,
    color: colors.textPrimary,
    fontFamily: 'monospace',
    fontWeight: '600',
  },
  // Comments section styles
  commentsSection: {
    margin: spacing.md,
    marginTop: 0,
    padding: spacing.lg,
    paddingBottom: spacing.md,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  commentsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  commentCount: {
    backgroundColor: colors.surfaceTertiary,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    marginTop: spacing.xs,
  },
  commentCountText: {
    ...typography.caption,
    color: colors.textSecondary,
    fontFamily: 'monospace',
    fontWeight: '600',
  },
  openCommentsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceTertiary,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.primary,
    justifyContent: 'space-between',
  },
  openCommentsText: {
    ...typography.body,
    color: colors.primary,
    fontWeight: '600',
    flex: 1,
    marginLeft: spacing.sm,
  },
});

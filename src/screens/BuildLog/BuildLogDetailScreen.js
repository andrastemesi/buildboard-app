import React, { useContext, useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { BuildLogContext } from '../../context/BuildLogContext';
import { colors, typography, spacing, borderRadius, shadows } from '../../constants/theme';
import CustomModal from '../../components/Shared/CustomModal';

export default function BuildLogDetailScreen({ route, navigation }) {
  const { buildLogs, setBuildLogs } = useContext(BuildLogContext);
  const { buildId } = route.params;
  const build = buildLogs.find(b => b.id === buildId);

  // Modal state
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  // Success toast state
  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const toastAnim = useRef(new Animated.Value(60)).current;
  const toastOpacity = useRef(new Animated.Value(0)).current;
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    if (route?.params?.success) {
      setSuccessMessage(
        route.params.success === 'added'
          ? 'Build added successfully!'
          : 'Build updated successfully!'
      );
      setShowSuccessToast(true);
      navigation.setParams({ ...route.params, success: undefined });
    }
  }, [route?.params?.success]);

  useEffect(() => {
    if (showSuccessToast) {
      Animated.parallel([
        Animated.timing(toastAnim, {
          toValue: 0,
          duration: 350,
          useNativeDriver: true,
        }),
        Animated.timing(toastOpacity, {
          toValue: 1,
          duration: 350,
          useNativeDriver: true,
        }),
      ]).start();
      setTimeout(() => {
        Animated.parallel([
          Animated.timing(toastAnim, {
            toValue: 60,
            duration: 350,
            useNativeDriver: true,
          }),
          Animated.timing(toastOpacity, {
            toValue: 0,
            duration: 350,
            useNativeDriver: true,
          }),
        ]).start(() => setShowSuccessToast(false));
      }, 2200);
    }
  }, [showSuccessToast]);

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

  const handleDelete = () => {
    console.log('Delete button pressed, showing confirmation modal');
    setShowDeleteConfirm(true);
  };

  const confirmDelete = () => {
    console.log('User confirmed deletion, removing build and navigating to build log list overview');
    setBuildLogs(buildLogs.filter(b => b.id !== buildId));
    setShowDeleteConfirm(false);
    // Immediately navigate to the build log list overview and pass a param for toast
    if (navigation.canGoBack()) {
      console.log('Using navigation.popToTop() with params');
      navigation.popToTop();
      setTimeout(() => {
        navigation.navigate('BuildLogList', { deleted: true });
      }, 10);
    } else {
      console.log('Using navigation.navigate("BuildLogList") with params');
      navigation.navigate('BuildLogList', { deleted: true });
    }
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
          <Text style={styles.title}>{build.title}</Text>
          <Text style={styles.date}>{formatDate(build.createdAt)}</Text>
        </LinearGradient>

        {/* Photo Gallery */}
        <LinearGradient
          colors={[colors.surface, colors.surfaceSecondary]}
          style={styles.photoSection}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Text style={styles.sectionTitle}>Photos</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.photoScroll}>
            {build.photos.map((photo, idx) => (
              <View key={idx} style={styles.photoContainer}>
                <Image source={photo} style={styles.photo} />
              </View>
            ))}
          </ScrollView>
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
            <Text style={styles.specValue}>{build.case}</Text>
          </View>
          
          <View style={styles.specItem}>
            <Text style={styles.specLabel}>PCB</Text>
            <Text style={styles.specValue}>{build.pcb}</Text>
          </View>
          
          <View style={styles.specItem}>
            <Text style={styles.specLabel}>Plate</Text>
            <Text style={styles.specValue}>{build.plate}</Text>
          </View>
          
          <View style={styles.specItem}>
            <Text style={styles.specLabel}>Switches</Text>
            <Text style={styles.specValue}>{build.switches}</Text>
          </View>
          
          <View style={styles.specItem}>
            <Text style={styles.specLabel}>Keycaps</Text>
            <Text style={styles.specValue}>{build.keycaps}</Text>
          </View>
        </LinearGradient>

        {/* Notes Section */}
        {build.notes && (
          <LinearGradient
            colors={[colors.surface, colors.surfaceSecondary]}
            style={styles.notesSection}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Text style={styles.sectionTitle}>Notes & Modifications</Text>
            <View style={styles.notesContainer}>
              <Text style={styles.notesText}>{build.notes}</Text>
            </View>
          </LinearGradient>
        )}

        {/* Action Buttons */}
        <View style={styles.actionSection}>
          <View style={styles.buttonRow}>
            <TouchableOpacity 
              style={styles.editButton}
              onPress={() => navigation.navigate('BuildLogEdit', { buildId })}
              activeOpacity={0.8}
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
      </ScrollView>
      {/* Custom Modals */}
      <CustomModal
        visible={showDeleteConfirm}
        title="Delete Build"
        message={`Are you sure you want to delete "${build?.title}"? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        destructive
        onConfirm={confirmDelete}
        onCancel={() => setShowDeleteConfirm(false)}
      />
      {/* Success Toast */}
      {showSuccessToast && (
        <Animated.View
          style={[
            styles.toastContainer,
            {
              transform: [{ translateY: toastAnim }],
              opacity: toastOpacity,
            },
          ]}
          pointerEvents="none"
        >
          <LinearGradient
            colors={[colors.success, colors.success + 'CC']}
            style={styles.toast}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Ionicons name="checkmark-circle" size={20} color={colors.textPrimary} style={styles.toastIcon} />
            <Text style={styles.toastText}>{successMessage}</Text>
          </LinearGradient>
        </Animated.View>
      )}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
    borderRadius: borderRadius.lg,
  },
  title: {
    ...typography.h1,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  date: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  photoSection: {
    margin: spacing.md,
    marginTop: 0,
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  photoScroll: {
    marginHorizontal: -spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  photoContainer: {
    marginRight: spacing.md,
  },
  photo: {
    width: 200,
    height: 150,
    borderRadius: borderRadius.md,
  },
  specsSection: {
    margin: spacing.md,
    marginTop: 0,
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
  },
  specItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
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
  },
  notesSection: {
    margin: spacing.md,
    marginTop: 0,
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
  },
  notesContainer: {
    backgroundColor: colors.surfaceTertiary,
    padding: spacing.lg,
    borderRadius: borderRadius.md,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
  },
  notesText: {
    ...typography.body,
    lineHeight: 24,
    color: colors.textPrimary,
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
}); 